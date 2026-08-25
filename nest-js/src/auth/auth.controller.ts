import { Body, Controller, Post,Get,Query,Req,UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { RefreshTokenDto } from './dto/refresh-token.dto';
import { ForgotPasswordDto } from './dto/forgot-password.dto';
import { ResetPasswordDto } from './dto/reset-password.dto';
import { VerifyEmailDto } from './dto/verify-email.dto';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
@Controller('auth')
export class AuthController {
  @Get("profile")
  @UseGuards(JwtAuthGuard)
  getProfile(@Req()req){
    return {
      message:"JWT Veified Success",
      user:req.user
    }
  }

  constructor(private readonly authService: AuthService) {}

  @Post('register')
  register(@Body() registerDto: RegisterDto) {
    return this.authService.register(registerDto);
  }

  @Post('login')
  login(@Body() loginDto: LoginDto) {
    return this.authService.login(loginDto);
  }
  @Post('refresh-token')
  refreshToken(
    @Body()dto:RefreshTokenDto,

  ) {
    return this.authService.refreshToken(dto)
  }
   @Post('logout')
  logout() {
    return this.authService.logout();
  }
@Post('forgot-password')
forgotPassword(@Body() dto: ForgotPasswordDto) {
  return this.authService.forgotPassword(dto);
}
@Post('reset-password')
resetPassword(@Body() dto: ResetPasswordDto) {
  return this.authService.resetPassword(dto);
}
@Post('verify-email')
verifyEmail(
  @Body() dto: VerifyEmailDto,
) {
  return this.authService.verifyEmail(dto);
}

}