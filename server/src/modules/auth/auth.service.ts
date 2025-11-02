import {
  BadRequestException,
  Injectable,
  Inject,
  Logger,
} from '@nestjs/common';
import { User, UserDocument } from './user.schema';
import { Model } from 'mongoose';
import { SignupDto } from './dto/signup.dto';
import { InjectModel } from '@nestjs/mongoose';
import { BcryptService } from '../utils/bcrypt.service';
import { JwtAuthService } from '../utils/jwt.service';
import { ConfigService } from '@nestjs/config';
import { LoginDto } from './dto/login.dto';
import { WINSTON_MODULE_NEST_PROVIDER } from 'nest-winston';

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(User.name) private userModel: Model<UserDocument>,
    private readonly bcryptService: BcryptService,
    private readonly jwtService: JwtAuthService,
    private readonly configService: ConfigService,
    @Inject(WINSTON_MODULE_NEST_PROVIDER) private readonly logger: Logger,
  ) {}

  async signup(signupDto: SignupDto) {
    const emailExists = await this.userModel.findOne({
      email: signupDto.email,
    });
    if (emailExists) {
      this.logger.warn(
        `Signup failed: Email already exists - ${signupDto.email}`,
        'AuthService',
      );
      throw new BadRequestException('Email already exists');
    }
    const hashedPassword = await this.bcryptService.hashPassword(
      signupDto.password,
    );
    const newUser = await this.userModel.create({
      name: signupDto.name,
      email: signupDto.email,
      password: hashedPassword,
    });
    this.logger.log(`New user created: ${newUser.email}`, 'AuthService');
    const token = this.jwtService.generateTokens({
      payload: newUser,
      expiresIn: this.configService.get<string>('JWT_EXPIRES_IN'),
      secret: this.configService.get<string>('JWT_SECRET'),
    });
    const userResponse = newUser.toObject();
    delete userResponse.password;
    return {
      token,
      user: userResponse,
    };
  }

  async login(loginDto: LoginDto) {
    const existingUser = await this.userModel.findOne({
      email: loginDto.email,
    });
    if (!existingUser) {
      this.logger.warn(
        `Login failed: User not found - ${loginDto.email}`,
        'AuthService',
      );
      throw new BadRequestException('Invalid email or password');
    }
    const isPasswordValid = await this.bcryptService.comparePassword(
      loginDto.password,
      existingUser.password,
    );
    if (!isPasswordValid) {
      this.logger.warn(
        `Login failed: Invalid password - ${loginDto.email}`,
        'AuthService',
      );
      throw new BadRequestException('Invalid email or password');
    }
    this.logger.log(`User authenticated: ${existingUser.email}`, 'AuthService');
    const token = this.jwtService.generateTokens({
      payload: existingUser,
      expiresIn: this.configService.get<string>('JWT_EXPIRES_IN'),
      secret: this.configService.get<string>('JWT_SECRET'),
    });
    const userResponse = existingUser.toObject();
    delete userResponse.password;
    return {
      token,
      user: userResponse,
    };
  }
}
