import { JsonValue } from '@common/utilities/types/others.type';

export interface LogData {
  created_at: Date;
  event_id: string;
  request_id?: string;
  message: string;
  tags: string[];
  data?: JsonValue;
}
