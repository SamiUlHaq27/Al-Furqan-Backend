import { AUTH_LOG_EVENTS } from '@auth';
import { COMMS_LOG_EVENTS } from '@comms';
import { MEDIA_LOG_EVENTS } from '@media';

export type LogEvents =
  | (typeof AUTH_LOG_EVENTS)[keyof typeof AUTH_LOG_EVENTS]
  | (typeof MEDIA_LOG_EVENTS)[keyof typeof MEDIA_LOG_EVENTS]
  | (typeof COMMS_LOG_EVENTS)[keyof typeof COMMS_LOG_EVENTS];
