import {
  Column,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { AuthType } from '../utilities/types';
import { UserEntity } from './user.entity';

@Entity({ name: 'tbl_auth' })
export class AuthEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  email: string;

  @Column({ nullable: true })
  password?: string;

  @Column({ type: 'character varying', array: true, default: '{}' })
  enabled_auth_types: AuthType[];

  @OneToOne(() => UserEntity, (user) => user?.auth)
  @JoinColumn({ name: 'user_id' })
  user: UserEntity;
}
