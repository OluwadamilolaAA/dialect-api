import {
  CreateUserRequest,
  CreateUserResponse,
  GetUserRequest,
  GetUserResponse,
  User as GrpcUser,
  ValidateUserRequest,
  ValidateUserResponse,
} from '@app/packages';

import {
  BadRequestException,
  ConflictException,
  Inject,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';

import * as bcrypt from 'bcrypt';
import { Repository } from 'typeorm';
import { User as UserEntity } from './user.entity';
import { ObjectId } from 'mongodb';

@Injectable()
export class DialectUserService {
  constructor(
    @Inject('USER_REPOSITORY')
    private userRepository: Repository<UserEntity>,
  ) {}

  async createUser(data: CreateUserRequest): Promise<CreateUserResponse> {
    const existingUser = await this.userRepository.findOne({
      where: { email: data.email },
    });

    if (existingUser) {
      throw new ConflictException('User already exists');
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);

    const user = this.userRepository.create({
      email: data.email,
      name: data.name,
      password: hashedPassword,
      phone: '',
    });

    const savedUser = await this.userRepository.save(user);

    return {
      success: true,
      message: 'User created successfully',
      user: savedUser,
    };
  }

  async getUserById(
    request: GetUserRequest,
  ): Promise<GetUserResponse> {
    const { userId } = request;

    if (!ObjectId.isValid(userId)) {
      throw new BadRequestException('Invalid user ID');
    }

    const user = await this.userRepository.findOne({
      where: { _id: new ObjectId(userId) },
    });

    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    return {
      success: true,
      message: 'User fetched successfully',
      user,
    };
  }

  async validateUser(
    request: ValidateUserRequest,
  ): Promise<ValidateUserResponse> {
    const { email, password } = request;

    const user = await this.userRepository.findOne({
      where: { email },
      select: [
        '_id',
        'email',
        'name',
        'password',
        'phone',
        'role',
        'isActive',
        'isEmailVerified',
      ],
    });

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      throw new UnauthorizedException('Invalid credentials');
    }

    return {
      success: true,
      message: 'User validated successfully',
      user,
    };
  }
}