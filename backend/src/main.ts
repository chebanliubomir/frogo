import "dotenv/config";
import { NestFactory, Reflector, HttpAdapterHost } from "@nestjs/core";
import { AppModule } from "./app.module";
import { Environment } from "./enum/environment.enum";
import { configureSwagger } from "./config/swagger.config";
import cookieParser from "cookie-parser";
import { ClassSerializerInterceptor, ValidationPipe } from "@nestjs/common";
import { PrismaClientExceptionFilter } from "./prisma/prisma-client-exeption.filter";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const { httpAdapter } = app.get(HttpAdapterHost);

  app.setGlobalPrefix("api");
  app.useGlobalFilters(new PrismaClientExceptionFilter(httpAdapter));
  app.useGlobalPipes(new ValidationPipe({ transform: true, whitelist: true }));
  app.useGlobalInterceptors(new ClassSerializerInterceptor(app.get(Reflector)));

  app.enableCors({
    origin: "*",
    credentials: true,
    methods: ["GET", "PUT", "PATCH", "POST", "DELETE"],
  });

  app.use(cookieParser());

  configureSwagger(app, process.env.NODE_ENV as Environment);

  await app.listen(process.env.PORT ?? process.env.PORT ?? 3000);
  console.log(
    `Application is running on: http://localhost:${process.env.PORT ?? 3000}/api`,
  );
}

void bootstrap();
