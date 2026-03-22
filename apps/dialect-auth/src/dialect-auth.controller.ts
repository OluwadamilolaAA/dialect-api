import { Controller, Get } from '@nestjs/common';
import { DialectAuthService } from './dialect-auth.service';
import { AuthController, AuthControllerMethods, LoginRequest, LoginResponse, RegisterRequest, RegisterResponse, ValidateTokenRequest, ValidateTokenResponse } from '@app/packages';
import { Metadata } from '@grpc/grpc-js';
import { Observable } from 'rxjs';

@Controller()
@AuthControllerMethods()
export class DialectAuthController implements AuthController {
  constructor(private readonly dialectAuthService: DialectAuthService) {}

 login(request: LoginRequest, metadata?: Metadata): Promise<LoginResponse> | Observable<LoginResponse> | LoginResponse {
    return this.dialectAuthService.login(request);
 }

 register(request: RegisterRequest, metadata?: Metadata): Promise<RegisterResponse> | Observable<RegisterResponse> | RegisterResponse {
    return this.dialectAuthService.register(request);
 }

 validateToken(request: ValidateTokenRequest, metadata?: Metadata): Promise<ValidateTokenResponse> | Observable<ValidateTokenResponse> | ValidateTokenResponse {
    return this.dialectAuthService.validateToken(request);
 }
}
