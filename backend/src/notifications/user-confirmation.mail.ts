import { Injectable } from '@nestjs/common';
import type { Mailable } from '@nestjs/mail';

export interface UserConfirmation {
  link: string;
  email: string;
}

@Injectable()
export class UserConfirmationMail implements Mailable<UserConfirmation> {
  render({ link, email }: UserConfirmation) {
    return {
      subject: `Your link for confirmation user account for Frogo`,
      template: 'user-confirmation',
      context: {
        email,
        confirmationUrl: `${process.env.SERVER_URL}/api/auth/activate/${link}`,
      }, 
    };
  }
}