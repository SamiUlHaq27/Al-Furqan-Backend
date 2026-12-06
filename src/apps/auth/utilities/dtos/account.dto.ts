import { IsEmail, IsIn, IsJWT, IsNotEmpty, IsString } from 'class-validator';
import { OTP_PURPOSE } from '../constants';

export class RegisterPasswordAccountBodyDto {
  @IsEmail()
  email: string;

  @IsString()
  password: string;
}

export class SetAccountPasswordBodyDto {
  @IsString()
  @IsNotEmpty()
  new_password: string;

  @IsString()
  @IsNotEmpty()
  old_password: string;
}

/** Passport.js requires strict naming */
export class PasswordLoginReqBodyDto {
  @IsEmail()
  username: string;

  @IsString()
  password: string;
}

export class LoginResBodyDto {
  data: {
    access_token: string;
    refresh_token: string;
    user?: { name: string; profile_picture: string };
  };

  constructor(data: {
    access_token: string;
    refresh_token: string;
    user?: { name: string; profile_picture: string };
  }) {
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

export class VerifySignupEmailOTPBodyDto {
  @IsString()
  @IsNotEmpty()
  code: string;

  @IsIn(Object.values(OTP_PURPOSE))
  purpose: (typeof OTP_PURPOSE)[keyof typeof OTP_PURPOSE];

  @IsEmail()
  email: string;
}

export class VerifySignupEmailTokenBodyDto {
  @IsJWT()
  jwt: string;
}

export class VerifyResetPasswordOTPBodyDto {
  @IsString()
  @IsNotEmpty()
  code: string;

  @IsIn(Object.values(OTP_PURPOSE))
  purpose: (typeof OTP_PURPOSE)[keyof typeof OTP_PURPOSE];

  @IsEmail()
  email: string;

  @IsString()
  @IsNotEmpty()
  password: string;
}

export class VerifyResetPasswordTokenBodyDto {
  @IsJWT()
  code: string;

  @IsString()
  @IsNotEmpty()
  password: string;
}

export class SendResetPasswordEmailBodyDto {
  @IsEmail()
  email: string;
}
