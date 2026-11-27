import { EMAIL_TYPE } from '../constants';

export type EmailEventData = {
  to: string[];
  subject?: string;
  data: {
    event:
      | typeof EMAIL_TYPE.USER_SIGNUP_EMAIL_CONFIRMATION
      | typeof EMAIL_TYPE.USER_RESET_PASSWORD;
    otp: string;
    verification_url: string;
    expires_in: string;
    user_email: string;
  };
};
