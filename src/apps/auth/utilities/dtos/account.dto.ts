import { IsEmail, IsString } from 'class-validator';

export class RegisterPasswordAccountBodyDto {
  @IsEmail()
  email: string;

  @IsString()
  password: string;
}

export class LoginWithPasswordBodyDto extends RegisterPasswordAccountBodyDto {}
