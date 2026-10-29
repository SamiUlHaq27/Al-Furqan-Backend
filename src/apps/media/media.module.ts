import { Module } from '@nestjs/common';
import { MediaController } from './flows/endpoints';

@Module({
  controllers: [MediaController],
})
export class MediaModule {}
