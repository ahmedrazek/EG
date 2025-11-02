import { Injectable } from '@nestjs/common';
import { UserDocument } from '../auth/user.schema';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class JwtAuthService {
  constructor(private readonly jwtService: JwtService) {}
  generateTokens(token: {
    payload: UserDocument;
    expiresIn: string;
    secret: string;
  }) {
    return this.jwtService.sign(
      {
        payload: {
          id: token.payload._id,
          email: token.payload.email,
        },
      },
      {
        expiresIn: token.expiresIn,
        secret: token.secret,
      },
    );
  }
  verifyAuthToken({ token, secret }: { token: string; secret: string }) {
    const decoaded = this.jwtService.verify(token, {
      secret,
    });
    return decoaded;
  }
}
