import {
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  RegisterResponse,
  ValidateTokenRequest,
  ValidateTokenResponse,
  User,
} from '@app/packages';

import type { ClientGrpc } from '@nestjs/microservices';
import type { UserServiceClient } from '@app/packages';

import {
  Inject,
  Injectable,
  OnModuleInit,
  UnauthorizedException,
  BadRequestException,
} from '@nestjs/common';

import { JwtService } from '@nestjs/jwt';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class DialectAuthService implements OnModuleInit {
  private userService: UserServiceClient;

  constructor(
    @Inject('USER_SERVICE') private readonly client: ClientGrpc,
    private readonly jwtService: JwtService,
  ) {}

  onModuleInit() {
    this.userService =
      this.client.getService<UserServiceClient>('UserService');
  }

  async login(request: LoginRequest): Promise<LoginResponse> {
    const response = await firstValueFrom(
      this.userService.validateUser({
        email: request.email,
        password: request.password,
      }),
    );

    if (!response?.user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const token = this.generateToken(response.user);

    return { token };
  }
  
  async register(request: RegisterRequest): Promise<RegisterResponse> {
    const response = await firstValueFrom(
      this.userService.createUser(request),
    );

    if (!response?.user) {
      throw new BadRequestException('User registration failed');
    }

    return {
      message: 'User registered successfully',
      status: 'success',
    };
  }

  async validateToken(
    request: ValidateTokenRequest,
  ): Promise<ValidateTokenResponse> {
    try {
      const payload = this.jwtService.verify(request.token);

      return {
        isValid: true,
        userId: payload.sub,
        email: payload.email,
      };
    } catch {
      return {
        isValid: false,
        userId: '',
        email: '',
      };
    }
  }

  private generateToken(user: User): string {
    const payload = {
      sub: user.id,
      email: user.email,
      role: user.role,
    };

    return this.jwtService.sign(payload);
  }
}