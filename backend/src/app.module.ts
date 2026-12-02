import { Module } from "@nestjs/common";
import { UserModule } from "./user/user.module";
import { PrismaModule } from "./prisma/prisma.module";
import { ConfigModule } from "@nestjs/config";
import { AuthModule } from "./auth/auth.module";
import { MailerModule } from "./mail/mailer.module";
import { PostModule } from './post/post.module';
import { CommentModule } from './comment/comment.module';
import { BasketModule } from './basket/basket.module';

@Module({
  imports: [
    PrismaModule,
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    UserModule,
    AuthModule,
    MailerModule,
    PostModule,
    CommentModule,
    BasketModule,
  ],
  providers: [],
})
export class AppModule {}
