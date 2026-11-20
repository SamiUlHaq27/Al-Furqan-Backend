import { AUTH_METHODS } from '../constants';

export type AuthType = (typeof AUTH_METHODS)[keyof typeof AUTH_METHODS];

export interface AuthJwtTokenPayloadInt {
  auth_id: number;
  user_id?: number;
}
