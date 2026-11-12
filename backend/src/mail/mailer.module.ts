import { Module } from '@nestjs/common';
import { MailModule, SmtpTransport } from '@nestjs/mail';

@Module({
    imports: [
        MailModule.forRootAsync({
            useFactory: () => ({
                transport: new SmtpTransport({
                    url: process.env.SMTP_URL,
                }),
                from: 'Frogo <noreplay@example.com>',
            })
        })
    ],
})
export class MailerModule { }
