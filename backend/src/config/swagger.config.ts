import { INestApplication } from "@nestjs/common";
import { Environment } from "../enum/environment.enum";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";

export function configureSwagger(
    app: INestApplication,
    environment: Environment,
) {
    if (environment !== Environment.DEVELOPMENT) {
        return
    }

    const config = new DocumentBuilder()
        .setTitle('Frogo API')
        .setDescription('The Frogo API description')
        .setVersion('1.0.0')
        .addTag('frogo')
        .build();

    const documentFactory = () => SwaggerModule.createDocument(app, config)

    SwaggerModule.setup('api', app, documentFactory);
}