import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { OTPEntity } from '../entities';
import { MoreThan, Repository } from 'typeorm';
import { getRandomValue, getSecretValue } from '@common/utilities/helpers';
import { OTPTooManyAttemptsException } from '../../utilities';
import { sign } from 'jsonwebtoken';

@Injectable()
export class OTPOperation {
  constructor(
    @InjectRepository(OTPEntity)
    private readonly otp_repository: Repository<OTPEntity>,
  ) {}
  async createOTP(target: string) {
    let code = getRandomValue(6, { numbers: true });

    let count = 0;
    while (true) {
      {
        if (count > 9) {
          return new OTPTooManyAttemptsException();
        }
        count++;
      }

      const existing = await this.otp_repository.findOne({
        where: {
          code: code,
          expires_at: MoreThan(new Date()),
          status: 'pending',
          target: target,
        },
      });
      if (!existing) break;
    }

    const expires_at = new Date();
    expires_at.setMinutes(expires_at?.getMinutes() + 3);
    const otp = await this.otp_repository.save({
      code: code,
      target: target,
      status: 'pending',
      expires_at: expires_at,
    });

    return otp;
  }

  async createEmailVerificationLink(otp: OTPEntity, resolving_path: string) {
    const token = sign(
      { target: otp?.target, code: otp?.code },
      await getSecretValue('JWT_VERIFICATION_URL_SECRET'),
    );

    return `${await getSecretValue('BASE_URL')}/${resolving_path}?token=${token}`;
  }
}
