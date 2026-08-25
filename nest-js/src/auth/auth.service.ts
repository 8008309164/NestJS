import {
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';

import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { RefreshTokenDto } from './dto/refresh-token.dto';
import { AuthRepository } from '../auth/auth.repository';
import { ForgotPasswordDto } from './dto/forgot-password.dto';
import { ResetPasswordDto } from './dto/reset-password.dto';
import { VerifyEmailDto } from './dto/verify-email.dto';
import { EmailService } from '../email/email.service';
@Injectable()
export class AuthService {

  constructor(
    private readonly jwtService: JwtService,
    private readonly authRepository: AuthRepository,
    private readonly emailService:EmailService
  ) {}

  // Register User
  async register(registerDto: RegisterDto) {

    // Check whether email already exists
    const existingUser = await this.authRepository.getUserByEmail(
      registerDto.email,
    );

    if (existingUser) {
      throw new UnauthorizedException('Email already exists');
    }
    
    // Hash Password
    const hashedPassword = await bcrypt.hash(
      registerDto.password,
      10,
    );

    // Save user
    await this.authRepository.registerUser({
  name: registerDto.name,
  email: registerDto.email,
  password: hashedPassword,
  role: registerDto.role,
});

// Generate Email Verification Token
const verificationToken = this.jwtService.sign(
  {
    email: registerDto.email,
  },
  {
    expiresIn: '1d',
  },
);
await this.emailService.sendVerificationEmail(
  registerDto.email,verificationToken,
)

return {
  message: 'User Registered Successfully. please check your mail',
  verificationToken,
};
  }
  

  // Login User
  async login(loginDto: LoginDto) {

    // Find user by email
    const user = await this.authRepository.getUserByEmail(
      loginDto.email,
    );

    if (!user) {
      throw new UnauthorizedException(
        'Invalid email or password',
      );
    }
    // Check if email is verified
if (!user.IsVerified) {
  throw new UnauthorizedException(
    'Please verify your email first',
  );
}

    // Compare Password
    const isPasswordMatched = await bcrypt.compare(
      loginDto.password,
      user.Password,
    );

    if (!isPasswordMatched) {
      throw new UnauthorizedException(
        'Invalid email or password',
      );
    }

    // JWT Payload
    const payload = {
      id: user.Id,
      email: user.Email,
      role: user.Role,
    };
console.log(payload);
    // Generate Access Token
    const accessToken = this.jwtService.sign(payload, {
      expiresIn: '15m',
    });

    // Generate Refresh Token
    const refreshToken = this.jwtService.sign(
      {
        id: user.Id, // ✅ Fixed (was user.id)
      },
      {
        expiresIn: '7d',
      },
    );

    return {
      message: 'Login Successful',
      accessToken,
      refreshToken,
      
    };
  }

  // Refresh Token API
  async refreshToken(dto: RefreshTokenDto) {

  // Verify Refresh Token
  const payload = this.jwtService.verify(dto.refresh_token);

  // Get latest user from DB
  const user = await this.authRepository.getUserById(payload.id);

  if (!user) {
    throw new UnauthorizedException('User not found');
  }

  // Create full payload
  const newPayload = {
    id: user.Id,
    email: user.Email,
    role: user.Role,
  };

  // Generate new Access Token
  const accessToken = this.jwtService.sign(newPayload, {
    expiresIn: '15m',
  });

  return {
    message: 'New Access Token Generated',
    accessToken,
  };
}
async logout() {
  return {
    message: 'Logout Successful',
  };
}
async forgotPassword(dto: ForgotPasswordDto) {

  const user = await this.authRepository.getUserByEmail(dto.email);

  if (!user) {
    throw new UnauthorizedException('Email not found');
  }

  const resetToken = this.jwtService.sign(
    {
      id: user.Id,
      email:user.Email,
    },
    {
      expiresIn: '15m',
    },
  );
  await this.emailService.sendVerificationEmail(
    dto.email,
    resetToken,
  )

  return {
    message: 'Password Reset link send to mail',
    resetToken,
  };
}
async resetPassword(dto: ResetPasswordDto) {

  // Verify Reset Token
  const payload = this.jwtService.verify(dto.token);

  // Find user by email (since you don't have getUserById)
  const user = await this.authRepository.getUserByEmail(payload.email);

  if (!user) {
    throw new UnauthorizedException('User not found');
  }

  // Hash new password
  const hashedPassword = await bcrypt.hash(
    dto.newPassword,
    10,
  );

  // Update password in database
  await this.authRepository.updatePassword(
    user.Id,
    hashedPassword,
  );

  return {
    message: 'Password Updated Successfully',
  };
}
async verifyEmail(dto: VerifyEmailDto) {

  // Verify JWT Token
  const payload = this.jwtService.verify(dto.token);

  // Find User
  const user = await this.authRepository.getUserByEmail(
    payload.email,
  );

  if (!user) {
    throw new UnauthorizedException(
      'User not found',
    );
  }

  // Update Verification Status
  await this.authRepository.verifyUser(
    user.Id,
  );

  return {
    message: 'Email Verified Successfully',
  };
}
}