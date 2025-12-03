import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Activer la validation DTO globalement
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,       // supprime les champs inconnus
    forbidNonWhitelisted: true, // rejette les champs interdits
    transform: true,       // transforme les payloads en instances de classes DTO
  }));

  await app.listen(3000);
}
bootstrap();
