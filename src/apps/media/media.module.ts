import { Module } from '@nestjs/common';
import { MediaController } from './endpoints';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FileEntity } from './entities';
import { SupabaseOperations } from './operations';
import { MediaFeature } from './features';

@Module({
  imports: [TypeOrmModule.forFeature([FileEntity])],
  controllers: [MediaController],
  providers: [MediaFeature, SupabaseOperations],
})
export class MediaModule {}
