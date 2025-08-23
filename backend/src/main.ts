import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { join } from 'path';
import { NestExpressApplication } from '@nestjs/platform-express';
import { TypesenseService } from './typesense/typesense.service';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
 // AJOUTE CETTE LIGNE :
  app.enableCors({
    origin: 'http://localhost:3001', // autorise ton frontend
    credentials: true,               // si tu utilises les cookies/sessions
  });


  const config = new DocumentBuilder()
  .setTitle('LMS API')
  .setDescription('API pour la plateforme d\'apprentissage')
  .setVersion('1.0')
  .addBearerAuth()
  .build();
const document = SwaggerModule.createDocument(app, config);
SwaggerModule.setup('api', app, document);
  app.useGlobalPipes(new ValidationPipe());
  // Pour servir les fichiers uploadés
  app.useStaticAssets(join(__dirname, '..', 'uploads'), { prefix: '/uploads/' });
  await app.listen(3000);
  await app.get(TypesenseService).createCollections();
}
bootstrap();

