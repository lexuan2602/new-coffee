import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  //turn on CORS for frontend
  app.enableCors({
    origin: 'http://localhost:3000', // URL of frontend
    credentials: true, // allow cookies to be sent
  });

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
