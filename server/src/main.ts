import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { OnlyDownloadGuard } from './utils/guard.service';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors();
  app.useGlobalPipes(new ValidationPipe());
  // app.useGlobalGuards(new OnlyDownloadGuard());
  await app.listen(process.env.PORT ?? 3000, '0.0.0.0');
}
bootstrap();
