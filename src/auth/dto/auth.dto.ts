import { IsEmail, IsString, MinLength } from 'class-validator';

export class AuthDto {
  @IsEmail()                        // validates it's a proper email
  email!: string;

  @IsString()
  @MinLength(6, { message: 'Password must be at least 6 characters' })
  password!: string;
}