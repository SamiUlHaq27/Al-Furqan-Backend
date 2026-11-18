import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class RegisterPasswordAccountBodyDto {
  @IsEmail()
  email: string;

  @IsString()
  password: string;
}

/** Passport.js requires strict naming */
export class PasswordLoginReqBodyDto {
  @IsEmail()
  username: string;

  @IsString()
  password: string;
}

export class LoginResBodyDto {
  data: { access_token: string; refresh_token: string };

  constructor(data: { access_token: string; refresh_token: string }) {
    this.data = data;
  }
}

/** Passport.js requires strict naming */
export class GoogleAuthenticateReqQueryDto {
  @IsString()
  @IsNotEmpty()
  iss: string;

  @IsString()
  @IsNotEmpty()
  code: string;

  @IsString()
  @IsNotEmpty()
  scope: string;

  @IsString()
  @IsNotEmpty()
  prompt: string;
}
