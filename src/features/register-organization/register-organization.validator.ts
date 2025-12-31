import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUrl,
  Length,
} from 'class-validator';

export class RegisterOrganizationValidator {
  @IsNotEmpty()
  @IsString()
  @Length(1, 50)
  name: string;

  @IsNotEmpty()
  @IsEmail()
  @IsString()
  @Length(1, 50)
  companyEmail: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsUrl()
  @IsNotEmpty()
  @Length(1, 255)
  website: string;
}
