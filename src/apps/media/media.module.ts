import { Module } from '@nestjs/common';
import { MediaController } from './flows/endpoints';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FileEntity } from './flows/entities';
import { SupabaseOperations } from './flows/operations';
import { MediaFeature } from './flows/features';

@Module({
  imports: [TypeOrmModule.forFeature([FileEntity])],
  controllers: [MediaController],
  providers: [MediaFeature, SupabaseOperations],
})
export class MediaModule {}
