import { Module } from '@nestjs/common';
import { EmailController } from './endpoints';
import { EmailFeature } from './features/email.feature';
import { EmailOperations } from './operations';

@Module({
  controllers: [EmailController],
  providers: [EmailFeature, EmailOperations],
})
export class CommsModule {}
