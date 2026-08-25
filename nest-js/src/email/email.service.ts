import { Injectable } from '@nestjs/common';
import { MailerService } from '@nestjs-modules/mailer';

@Injectable()
export class EmailService {

  constructor(
    private readonly mailService: MailerService,
  ) {}

  async sendVerificationEmail(
    email: string,
    token: string,
  ) {

    const verifyLink =
      `http://localhost:3000/auth/verify-email?token=${token}`;

    await this.mailService.sendMail({
      to: email,
      subject: 'Verify Your Email',
      html: `
        <h2>Welcome to NestJS Application</h2>

        <p>Please click below link to verify your account.</p>

        <a href="${verifyLink}">
          Verify Email
        </a>

        <br><br>

        <p>This link expires in 24 hours.</p>
      `,
    });

  }

  async sendForgotPasswordEmail(
    email: string,
    token: string,
  ) {

    const resetLink =
      `http://localhost:3000/auth/reset-password?token=${token}`;

    await this.mailService.sendMail({
      to: email,
      subject: 'Reset Password',
      html: `
        <h2>Password Reset</h2>

        <p>Click below link to reset your password.</p>

        <a href="${resetLink}">
          Reset Password
        </a>

        <br><br>

        <p>This link expires in 15 minutes.</p>
      `,
    });

  }

}