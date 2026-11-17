import 'dotenv/config';
import { Module } from '@nestjs/common';
import { FileTemplateEngine, MailModule, SmtpTransport } from '@nestjs/mail';
import { join } from 'path';

@Module({
    imports: [
        MailModule.forRootAsync({
            useFactory: () => ({
                transport: new SmtpTransport({
                    url: process.env.SMTP_URL,
                }),
                templates: new FileTemplateEngine({
                    dir: join(__dirname, 'templates'),
                    layout: 'layout',
                }),
                from: 'Frogo <noreplay@example.com>',
            })
        })
    ],
})
export class MailerModule { }
