import { TOKEN_PURPOSE } from '../constants';

export interface VerificationLinkJwtPayloadInt {
  email: string;
  purpose: (typeof TOKEN_PURPOSE)[keyof typeof TOKEN_PURPOSE];
}
