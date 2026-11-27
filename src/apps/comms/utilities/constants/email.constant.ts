export const EMAIL_TYPE = {
  USER_SIGNUP_EMAIL_CONFIRMATION: 'user.signup_email_confirmation',
  USER_RESET_PASSWORD: 'user.reset_password',
} as const;

export const EMAIL_TEMPLATES = {
  [EMAIL_TYPE.USER_SIGNUP_EMAIL_CONFIRMATION]:
    'user-signup-email-verification-email',
  [EMAIL_TYPE.USER_RESET_PASSWORD]: 'user-reset-password-email',
} as const;

export const EMAIL_DEFAULTS = {
  [EMAIL_TYPE.USER_SIGNUP_EMAIL_CONFIRMATION]: {
    subject: 'Welcome to Al-Furqan',
  },
  [EMAIL_TYPE.USER_RESET_PASSWORD]: {
    subject: 'Rest Password',
  },
} as const;
