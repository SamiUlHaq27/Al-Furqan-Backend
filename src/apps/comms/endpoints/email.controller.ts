import { Controller } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import type { EmailEventData } from '../utilities/types';
import { EmailFeature } from '../features/email.feature';
import { APP_EVENTS } from '@common/utilities';

@Controller('email')
export class EmailController {
  constructor(private readonly email_feature: EmailFeature) {}

  @OnEvent(APP_EVENTS.SEND_EMAIL)
  async handleOrderCreatedEvent(payload: EmailEventData) {
    console.log(JSON.stringify(payload));
    await this.email_feature.sendEmail(payload);
  }
}
