import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { OTP_PURPOSE, OTP_STATUSES } from '../../utilities';

@Entity('tbl_otp')
export class OTPEntity {
  @PrimaryGeneratedColumn()
  id: number;

  /** The email or phone number or reference to any source where this otp will be sent. */
  @Column()
  target: string;

  @Column()
  code: string;

  @Column({ type: 'character varying' })
  status: (typeof OTP_STATUSES)[keyof typeof OTP_STATUSES];

  @Column({ type: 'character varying' })
  purpose: (typeof OTP_PURPOSE)[keyof typeof OTP_PURPOSE];

  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;

  @Column({ type: 'timestamptz' })
  expires_at: Date;
}
