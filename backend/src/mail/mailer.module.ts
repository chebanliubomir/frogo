import { Module } from '@nestjs/common';
import {
    FileMailTransport,
    MailModule,
} from '@nestjs/mail';

@Module({
    imports: [
        MailModule.forRoot({
            transport: new FileMailTransport({ directory: 'var/mail' }),
        })
    ],
})
export class MailerModule { }
