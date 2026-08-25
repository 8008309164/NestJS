import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { connectDB } from './config/db';
import { ValidationPipe } from '@nestjs/common';
import { FastifyAdapter } from '@nestjs/platform-fastify';
async function bootstrap() {
  await connectDB();

  const app = await NestFactory.create(
  AppModule,
  new FastifyAdapter(),
);
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  )
 
  

  await app.listen(3000);
console.log("Running with Fastify")
  console.log('Server Started on http://localhost:3000');
}

bootstrap();