import { Injectable } from '@nestjs/common';
import type { Mailable } from '@nestjs/mail';

export interface ResetPassword {
  link: string;
  email: string;
}

@Injectable()
export class ResetPasswordMail implements Mailable<ResetPassword> {
  render({ link, email }: ResetPassword) {
    return {
      subject: `Your link for reset password user account for Frogo`,
      template: 'reset-password',
      context: {
        email,
        resetUrl: `${process.env.SERVER_URL}/api/auth/reset-password/${link}`,
      }, 
    };
  }
}