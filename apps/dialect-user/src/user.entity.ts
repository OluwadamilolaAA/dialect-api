import {
  Entity,
  Column,
  ObjectIdColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { ObjectId } from 'mongodb';
import { User as UserInterface } from '@app/packages';

export enum UserRole {
  USER_ROLE_UNSPECIFIED = 0,
  OWNER = 1,
  ADMIN = 2,
  MEMBER = 3,
}

@Entity()
export class User implements UserInterface {
  @ObjectIdColumn()
  _id: ObjectId;

  get id(): string {
    return this._id.toString();
  }

  @Column()
  name: string;

  @Column({ unique: true })
  email: string;

  @Column({ select: false })
  password: string;

  @Column({ default: '' })
  phone: string;

  @Column({
    type: 'enum',
    enum: UserRole,
    default: UserRole.MEMBER,
  })
  role: UserRole;

  @Column({ default: true })
  isActive: boolean;

  @Column({ default: false })
  isEmailVerified: boolean;

  @CreateDateColumn()
  private _createdAt: Date;

  @UpdateDateColumn()
  private _updatedAt: Date;

  get createdAt(): string {
    return this._createdAt?.toISOString();
  }

  get updatedAt(): string {
    return this._updatedAt?.toISOString();
  }
}