import { EMAIL_EVENTS } from '../constants';

export type EmailEventData = {
  to: string[];
  data: {
    event: typeof EMAIL_EVENTS.USER_SIGNUP_EMAIL_CONFIRMATION;
    otp: string;
    verification_url: string;
    expires_in: string;
    user_email: string;
  };
};
