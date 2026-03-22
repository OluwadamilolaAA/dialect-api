import { Module } from '@nestjs/common';
import { DialectUserController } from './dialect-user.controller';
import { DialectUserService } from './dialect-user.service';

@Module({
  imports: [],
  controllers: [DialectUserController],
  providers: [DialectUserService],
})
export class DialectUserModule {}
