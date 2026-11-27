export const AUTH_METHODS = {
  PASSWORD: 'password',
  GOOGLE_OAUTH_2: 'google-oauth2',
} as const;

export const OTP_STATUSES = {
  PENDING: 'pending',
  CLAIMED: 'claimed',
} as const;

export const OTP_PURPOSE = {
  USER_REGISTRATION: 'user_registration',
  RESET_PASSWORD: 'reset_password',
} as const;

export const TOKEN_PURPOSE = {
  USER_REGISTRATION: 'user_registration',
  RESET_PASSWORD: 'reset_password',
} as const;

export const AUTH_LOG_EVENTS = {
  TOO_MANY_OTP_TRIES: 'AUT001',
  USER_NOT_FOUND_WITH_OTP_EMAIL: 'AUT002',
  FAILED_TO_SAVE_USER: 'AUT003',
} as const;
