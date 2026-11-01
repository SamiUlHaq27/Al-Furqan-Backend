import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { STORAGE_SERVICE } from '../../utilities/constants';
import type { FileMetaData } from '../../utilities/types';

@Entity()
export class FileEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  reference: string;

  @Column({ type: 'character varying' })
  storage_service: (typeof STORAGE_SERVICE)[keyof typeof STORAGE_SERVICE];

  @Column({ type: 'jsonb', nullable: true })
  metadata?: FileMetaData;

  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;
}
