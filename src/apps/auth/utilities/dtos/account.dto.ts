import { IsEmail, IsString } from 'class-validator';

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

export class PasswordLoginResDto {
  data: { access_token: string; refresh_token: string };

  constructor(data: { access_token: string; refresh_token: string }) {
    Object.assign(this.data, data);
  }
}
