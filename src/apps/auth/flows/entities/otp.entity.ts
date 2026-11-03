import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { OTP_STATUSES } from '../../utilities';

@Entity('tbl_otp')
export class OTPEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  target: string;

  @Column()
  code: string;

  @Column({ type: 'character varying' })
  status: (typeof OTP_STATUSES)[keyof typeof OTP_STATUSES];

  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;

  @Column({ type: 'timestamptz' })
  expires_at: Date;
}
