import { NestFactory } from '@nestjs/core';
import { DialectUserModule } from './dialect-user.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { join } from 'path';

async function bootstrap() {
  const app = await NestFactory.create(DialectUserModule);
  app.connectMicroservice<MicroserviceOptions>({
      transport: Transport.GRPC,
      options: {
        package: 'user',
        protoPath: join(process.cwd(), '/libs/packages/src/proto/user.proto'),
        url: '0.0.0.0:50051',
      },
    });
  
    await app.startAllMicroservices();
    await app.listen(3500);
}
bootstrap();
