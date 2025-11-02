import { Module, Global } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { BcryptService } from './bcrypt.service';
import { JwtAuthService } from './jwt.service';

@Global()
@Module({
  imports: [JwtModule.register({})],
  providers: [BcryptService, JwtAuthService],
  exports: [BcryptService, JwtAuthService],
})
export class UtilsModule {}
