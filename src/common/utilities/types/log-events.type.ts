import { AUTH_LOG_EVENTS } from '@auth';
import { GLOBAL_LOG_EVENTS } from '@common/utilities/constants';
import { COMMS_LOG_EVENTS } from '@comms';
import { MEDIA_LOG_EVENTS } from '@media';

export type LogEvents =
  | (typeof GLOBAL_LOG_EVENTS)[keyof typeof GLOBAL_LOG_EVENTS]
  | (typeof AUTH_LOG_EVENTS)[keyof typeof AUTH_LOG_EVENTS]
  | (typeof MEDIA_LOG_EVENTS)[keyof typeof MEDIA_LOG_EVENTS]
  | (typeof COMMS_LOG_EVENTS)[keyof typeof COMMS_LOG_EVENTS];
