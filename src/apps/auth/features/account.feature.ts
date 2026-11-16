import {
  ConflictException,
  HttpException,
  HttpStatus,
  Injectable,
} from '@nestjs/common';
import {
  OTPTooManyAttemptsException,
  RegisterPasswordAccountBodyDto,
  UserAlreadyExistException,
} from '../utilities';
import { AccountOperation } from '../operations';
import { MFAOperation } from '../operations/mfa.ops';
import { AlFurqanLogger } from '@common/classes';

@Injectable()
export class AccountFeature {
  private readonly logger = new AlFurqanLogger(this.constructor.name);

  constructor(
    private readonly mfa_operation: MFAOperation,
    private readonly account_operation: AccountOperation,
  ) {}

  async registerPasswordUser(user_data: RegisterPasswordAccountBodyDto) {
    const is_valid = await this.account_operation.validateUserRegistration({
      email: user_data?.email,
    });
    if (is_valid instanceof UserAlreadyExistException) {
      throw new ConflictException('User already exists.');
    }
    const auth = await this.account_operation.saveUserAuth(user_data);

    const otp = this.mfa_operation.sendUserRegistrationOTP(auth?.email);
    if (otp instanceof OTPTooManyAttemptsException) {
      this.logger.error(
        'AUT001',
        'Failed to find new otp code after many tries',
        { user: { email: user_data?.email } },
      );
      throw new HttpException(
        'Too many requests',
        HttpStatus.TOO_MANY_REQUESTS,
      );
    }

    return auth;
  }
}
