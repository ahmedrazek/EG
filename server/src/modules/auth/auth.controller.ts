import {
  Controller,
  Post,
  Body,
  Res,
  UseGuards,
  Get,
  Req,
  Inject,
  Logger,
  HttpStatus,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { SignupDto } from './dto/signup.dto';
import { Response } from 'express';
import { JwtAuthGuard } from 'src/guards/auth.guard';
import { LoginDto } from './dto/login.dto';
import { WINSTON_MODULE_NEST_PROVIDER } from 'nest-winston';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiCookieAuth,
  ApiBadRequestResponse,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    @Inject(WINSTON_MODULE_NEST_PROVIDER) private readonly logger: Logger,
  ) {}

  @Post('signup')
  @ApiOperation({ summary: 'Register a new user' })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'User successfully registered',
    schema: {
      example: { message: 'Signup successful' },
    },
  })
  @ApiBadRequestResponse({
    description: 'Email already exists or validation failed',
  })
  async signup(
    @Body() signupDto: SignupDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    this.logger.log(
      `Signup attempt for email: ${signupDto.email}`,
      'AuthController',
    );
    const { token } = await this.authService.signup(signupDto);
    res.cookie('token', token, {
      httpOnly: true,
      secure: true,
      sameSite: 'strict',
      maxAge: 24 * 60 * 60 * 1000,
    });
    this.logger.log(
      `User successfully signed up: ${signupDto.email}`,
      'AuthController',
    );
    return { message: 'Signup successful' };
  }
  @Post('login')
  @ApiOperation({ summary: 'Authenticate user and get cookie' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'User successfully authenticated',
    schema: {
      example: { message: 'Login successful' },
    },
  })
  @ApiBadRequestResponse({
    description: 'Invalid email or password',
  })
  async login(
    @Body() loginDto: LoginDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    this.logger.log(
      `Login attempt for email: ${loginDto.email}`,
      'AuthController',
    );
    const { token } = await this.authService.login(loginDto);
    res.cookie('token', token, {
      httpOnly: true,
      secure: true,
      sameSite: 'strict',
      maxAge: 24 * 60 * 60 * 1000,
    });
    this.logger.log(
      `User successfully logged in: ${loginDto.email}`,
      'AuthController',
    );
    return { message: 'Login successful' };
  }
  @Post('logout')
  @ApiOperation({ summary: 'Logout user and clear cookie' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'User successfully logged out',
    schema: {
      example: { message: 'Logged out successfully' },
    },
  })
  async logout(@Res({ passthrough: true }) res: Response) {
    this.logger.log('User logged out', 'AuthController');
    res.cookie('token', '', {
      httpOnly: true,
      secure: true,
      sameSite: 'strict',
      maxAge: 0,
    });
    return { message: 'Logged out successfully' };
  }

  @Get('profile')
  @UseGuards(JwtAuthGuard)
  @ApiCookieAuth('token')
  @ApiOperation({ summary: 'Get authenticated user profile' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'User profile retrieved successfully',
    schema: {
      example: {
        user: {
          _id: '507f1f77bcf86cd799439011',
          name: 'John Doe',
          email: 'user@example.com',
          createdAt: '2025-11-02T10:30:00.000Z',
          updatedAt: '2025-11-02T10:30:00.000Z',
        },
      },
    },
  })
  @ApiUnauthorizedResponse({
    description: 'Unauthorized - Invalid or missing token',
  })
  async getProfile(@Req() req: any) {
    this.logger.log(
      `Profile accessed by user: ${req.user.email}`,
      'AuthController',
    );
    return { user: req.user };
  }
}
