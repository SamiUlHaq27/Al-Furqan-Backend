import { Module } from '@nestjs/common';
import { EmailController } from './flows/endpoints';
import { EmailFeature } from './flows/features/email.feature';
import { EmailOperations } from './flows/operations';

@Module({
  controllers: [EmailController],
  providers: [EmailFeature, EmailOperations],
})
export class CommsModule {}
