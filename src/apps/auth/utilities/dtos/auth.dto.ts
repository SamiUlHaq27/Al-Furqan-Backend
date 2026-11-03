import { IsEmail } from 'class-validator';

export class SendOTPEmailBodyDto {
  @IsEmail()
  email: true;
}
