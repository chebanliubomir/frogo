import { Module } from "@nestjs/common";
import { UserConfirmationMail } from "./user-confirmation.mail";
import { ResetPasswordMail } from "./reset-password.mail";

@Module({
  providers: [UserConfirmationMail, ResetPasswordMail],
})
export class NotificationsModule {}
