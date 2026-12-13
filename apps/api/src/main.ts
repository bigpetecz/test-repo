import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import {
  FastifyAdapter,
  type NestFastifyApplication,
} from '@nestjs/platform-fastify';
import { AppModule } from './app/app.module';
import { configureApp } from './app/configure-app';
import { getListenOptions } from './listen-options';

async function bootstrap() {
  const { host, port } = getListenOptions(process.env);
  const app = await NestFactory.create<NestFastifyApplication>(
    AppModule,
    new FastifyAdapter(),
  );
  configureApp(app);

  await app.listen(port, host);
  Logger.log(`API listening at ${await app.getUrl()}`, 'Bootstrap');
}

void bootstrap();
