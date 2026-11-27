import { RequestMethod } from '@nestjs/common';
import { RouteInfo } from '@nestjs/common/internal';

export * from './auth.controller';
export * from './account.controller';
export * from './user.controller';

export const AUTH_PUBLIC_ROUTES: RouteInfo[] = [
  { path: 'auth/account/password-based', method: RequestMethod.POST },
  { path: 'auth/login', method: RequestMethod.POST },
  { path: 'auth/google', method: RequestMethod.GET },
  { path: 'auth/google/callback', method: RequestMethod.GET },
  {
    path: 'auth/account/reset-password/send-email',
    method: RequestMethod.POST,
  },
];
