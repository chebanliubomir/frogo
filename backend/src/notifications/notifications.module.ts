import { Module } from '@nestjs/common';
import { UserConfirmationMail } from './user-confirmation.mail';

@Module({
    providers: [UserConfirmationMail]
})
export class NotificationsModule { }
