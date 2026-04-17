import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { AppConfigService } from "./config/app-config.service";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";

async function bootstrap() {
    const app = await NestFactory.create(AppModule);

    app.setGlobalPrefix('api/v1.0');
    app.enableCors({
        origin: "http://localhost:8081", // hoặc domain cụ thể
        methods: "GET,POST,PUT,DELETE",
        credentials: true,
    });

    const config = app.get(AppConfigService);
    if (config.ENABLE_SWAGGER) {
        const swaggerConfig = new DocumentBuilder()
            .setTitle("Todo API")
            .setDescription("API Documentation for Todo App")
            .setVersion("1.0")
            .build();
        const document = SwaggerModule.createDocument(app, swaggerConfig);
        SwaggerModule.setup('api/v1.0/docs', app, document, {
            swaggerOptions: {
                persistAuthorization: true
            }
        })
    }

    app.listen(config.APP_PORT ?? 3000, "0.0.0.0");
}
bootstrap();