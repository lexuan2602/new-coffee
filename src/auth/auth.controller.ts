import {
  Body,
  Controller,
  Get,
  Post,
  Request,
  Res,
  UnauthorizedException,
  UseGuards,
} from '@nestjs/common';
import type { Response } from 'express';
import { AuthService } from './auth.service';
import { JwtAuthGuard } from './jwt-auth.guard';
import { GetUser } from './decorators/get-user.decorator';
import { RefreshTokenDto } from './dto/refresh-token.dto';
import { LoginDto } from './dto/login.dto';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('login')
  async login(@Body() loginDto: LoginDto) {
    const user = await this.authService.validateUser(
      loginDto.email,
      loginDto.password,
    );
    if (!user) {
      throw new UnauthorizedException('Wrong email or password');
    }
    return this.authService.login(user);
  }

  @Post('refresh')
  async refresh(@Body() refreshTokenDto: RefreshTokenDto) {
    return await this.authService.refreshToken(refreshTokenDto.refresh_token);
  }

  @Get('profile')
  @UseGuards(JwtAuthGuard)
  getProfile(@Request() req: any) {
    return req.user;
  }

  @Get('profile-new')
  @UseGuards(JwtAuthGuard)
  getMe(@GetUser() user: any) {
    return user; // more clean and reusable with custom decorator
  }

  @Post('login_browser')
  async login_browser(
    @Body() loginDto: LoginDto,
    @Res({ passthrough: true }) response: Response,
  ) {
    const user = await this.authService.validateUser(
      loginDto.email,
      loginDto.password,
    );
    if (!user) {
      throw new UnauthorizedException('Wrong email or password');
    }

    const loginData = await this.authService.login(user);

    const isProduction = process.env.NODE_ENV === 'production';

    response.cookie('access_token', loginData.access_token, {
      httpOnly: true, // not accessible via JavaScript
      secure: isProduction, // only allow HTTPS in production
      sameSite: isProduction ? 'strict' : 'lax', // Strict in production
      maxAge: 3600000, // 1 hour
      path: '/',
    });

    return { message: 'Login successfully' };
  }
}
