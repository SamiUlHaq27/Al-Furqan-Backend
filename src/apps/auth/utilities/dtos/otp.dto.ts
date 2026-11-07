import { IsEmail, IsIn, IsJWT, IsNotEmpty, IsString } from 'class-validator';
import { OTP_PURPOSE } from '../constants';

export class VerifyOTPBodyDto {
  @IsString()
  @IsNotEmpty()
  code: string;

  @IsIn(Object.values(OTP_PURPOSE))
  purpose: (typeof OTP_PURPOSE)[keyof typeof OTP_PURPOSE];

  @IsEmail()
  email: string;
}

export class VerifyRegistrationTokenBodyDto {
  @IsJWT()
  jwt: string;
}
