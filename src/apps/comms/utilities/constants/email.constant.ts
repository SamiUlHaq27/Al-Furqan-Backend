export const EMAIL_EVENTS = {
  USER_SIGNUP_EMAIL_CONFIRMATION: 'user.signup_email_confirmation',
} as const;

export const EMAIL_TEMPLATES = {
  [EMAIL_EVENTS.USER_SIGNUP_EMAIL_CONFIRMATION]:
    'user-signup-email-verification-email',
} as const;

export const EMAIL_DEFAULTS = {
  [EMAIL_EVENTS.USER_SIGNUP_EMAIL_CONFIRMATION]: {
    subject: 'Welcome to Al-Furqan',
  },
} as const;
