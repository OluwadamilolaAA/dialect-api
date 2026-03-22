import { Controller, Get } from '@nestjs/common';
import { DialectUserService } from './dialect-user.service';
import { CreateUserRequest, CreateUserResponse, GetUserRequest, GetUserResponse, UserServiceController, ValidateUserRequest, ValidateUserResponse } from '@app/packages';
import { Metadata } from '@grpc/grpc-js';
import { Observable } from 'rxjs';

@Controller()
export class DialectUserController implements UserServiceController {
  constructor(private readonly dialectUserService: DialectUserService) {}

  createUser(request: CreateUserRequest, metadata?: Metadata): Promise<CreateUserResponse> | Observable<CreateUserResponse> | CreateUserResponse {
    return this.dialectUserService.createUser(request);
  }

  getUser(request: GetUserRequest, metadata?: Metadata): Promise<GetUserResponse> | Observable<GetUserResponse> | GetUserResponse {
    return this.dialectUserService.getUserById(request);
  }

  validateUser(request: ValidateUserRequest, metadata?: Metadata): Promise<ValidateUserResponse> | Observable<ValidateUserResponse> | ValidateUserResponse {
    return this.dialectUserService.validateUser(request);
  }
}
