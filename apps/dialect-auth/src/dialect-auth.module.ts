import { Module } from '@nestjs/common';
import { DialectAuthController } from './dialect-auth.controller';
import { DialectAuthService } from './dialect-auth.service';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { join } from 'path';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'USER_SERVICE',
        transport: Transport.GRPC,
        options: {
          package: 'user',
          protoPath: join(process.cwd(), '/libs/packages/src/proto/user.proto'),
          url: process.env.USER_GRPC_URL || 'user:3500',
        },
      },
    ]),
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'supersecret',
      signOptions: { expiresIn: '1d' },
    }),
  ],
  controllers: [DialectAuthController],
  providers: [DialectAuthService],
})
export class DialectAuthModule {}
