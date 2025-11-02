import {
  Injectable,
  ExecutionContext,
  UnauthorizedException,
  Inject,
  Logger,
} from '@nestjs/common';
import { CanActivate } from '@nestjs/common';
import { JwtAuthService } from '../modules/utils/jwt.service';
import { ConfigService } from '@nestjs/config';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from '../modules/auth/user.schema';
import { WINSTON_MODULE_NEST_PROVIDER } from 'nest-winston';

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(
    private jwtAuthService: JwtAuthService,
    private configService: ConfigService,
    @InjectModel(User.name) private userModel: Model<UserDocument>,
    @Inject(WINSTON_MODULE_NEST_PROVIDER) private readonly logger: Logger,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const token = request.cookies?.token;

    if (!token) {
      this.logger.warn(
        'Unauthorized access attempt: No token provided',
        'JwtAuthGuard',
      );
      throw new UnauthorizedException('Login first to access home page');
    }

    try {
      const decoded = this.jwtAuthService.verifyAuthToken({
        token,
        secret: this.configService.get<string>('JWT_SECRET'),
      });

      const user = await this.userModel
        .findById(decoded.payload.id)
        .select('-password');

      if (!user) {
        this.logger.warn(
          `Unauthorized access: User not found for token ID: ${decoded.payload.id}`,
          'JwtAuthGuard',
        );
        throw new UnauthorizedException('User not found');
      }

      this.logger.log(
        `Access granted to protected route: ${user.email}`,
        'JwtAuthGuard',
      );
      request.user = user.toObject();
      return true;
    } catch (error) {
      this.logger.error(
        `Unauthorized access: Invalid token - ${error.message}`,
        error.stack,
        'JwtAuthGuard',
      );
      throw new UnauthorizedException('Invalid token');
    }
  }
}
