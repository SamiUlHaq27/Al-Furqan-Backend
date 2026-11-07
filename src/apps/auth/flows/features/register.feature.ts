import { ConflictException, Injectable } from '@nestjs/common';
import {
  RegisterPasswordAccountBodyDto,
  UserAlreadyExistException,
} from '../../utilities';
import { OTPFeature } from './otp.feature';
import { RegisterOperation } from '../operations';

@Injectable()
export class RegisterFeature {
  constructor(
    private readonly otp_feature: OTPFeature,
    private readonly register_operation: RegisterOperation,
  ) {}

  async registerPasswordUser(user_data: RegisterPasswordAccountBodyDto) {
    const is_valid = await this.register_operation.validateUserRegistration({
      email: user_data?.email,
    });
    if (is_valid instanceof UserAlreadyExistException) {
      throw new ConflictException('User already exists.');
    }
    const auth = await this.register_operation.saveUserAuth(user_data);
    this.otp_feature.sendUserRegistrationOTP(auth?.email);

    return auth;
  }
}
