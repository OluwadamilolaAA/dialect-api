import { Test, TestingModule } from '@nestjs/testing';
import { DialectAuthController } from './dialect-auth.controller';
import { DialectAuthService } from './dialect-auth.service';

describe('DialectAuthController', () => {
  let dialectAuthController: DialectAuthController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [DialectAuthController],
      providers: [DialectAuthService],
    }).compile();

    dialectAuthController = app.get<DialectAuthController>(DialectAuthController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(dialectAuthController.getHello()).toBe('Hello World!');
    });
  });
});
