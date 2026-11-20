import { AuthTokenPayload } from '@auth';
import { Request } from 'express';

export type JsonValue =
  string | number | boolean | null | JsonValue[] | { [key: string]: JsonValue };

export type AlFurqanRequest = Request & { user: AuthTokenPayload };
