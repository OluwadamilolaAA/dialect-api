import { Test, TestingModule } from '@nestjs/testing';
import { DialectUserController } from './dialect-user.controller';
import { DialectUserService } from './dialect-user.service';

describe('DialectUserController', () => {
  let dialectUserController: DialectUserController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [DialectUserController],
      providers: [DialectUserService],
    }).compile();

    dialectUserController = app.get<DialectUserController>(DialectUserController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(dialectUserController.getHello()).toBe('Hello World!');
    });
  });
});
