import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  Length,
  MinLength,
} from 'class-validator';
import { UserRole } from 'src/domain/users/user.role';

export class UserRegistrationValidator {
  @IsNotEmpty()
  @IsString()
  @Length(1, 50)
  name: string;

  @IsNotEmpty()
  @IsEmail()
  @IsString()
  email: string;

  @IsString()
  @MinLength(4)
  @IsNotEmpty()
  password: string;

  @IsNotEmpty()
  @IsString()
  role: UserRole;

  @IsString()
  @IsOptional()
  resumeUrl?: string | null;

  @IsOptional()
  resumePublicId?:string | null;

}