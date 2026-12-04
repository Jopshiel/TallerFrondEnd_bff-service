import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Todas las rutas quedan bajo /api (ej: GET /api/indicadores)
  app.setGlobalPrefix('api');

  // Permite que el frontend (Vite) consuma el BFF desde otro origen
  app.enableCors();

  const port = Number(process.env.PORT) || 3000;
  await app.listen(port);
  console.log(`BFF escuchando en http://localhost:${port}/api`);
}

bootstrap();
