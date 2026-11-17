import { Controller } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { EMAIL_EVENTS } from '../utilities/constants';
import type { EmailEventData } from '../utilities/types';
import { EmailFeature } from '../features/email.feature';

@Controller('email')
export class EmailController {
  constructor(private readonly email_feature: EmailFeature) {}

  @OnEvent(EMAIL_EVENTS.USER_SIGNUP_EMAIL_CONFIRMATION)
  async handleOrderCreatedEvent(payload: EmailEventData) {
    console.log(JSON.stringify(payload));
    await this.email_feature.sendEmail(payload);
  }
}
