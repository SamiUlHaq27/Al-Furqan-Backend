import { ASYNC_LOCAL_STORAGE } from '@common/utilities/constants';
import { LogData, LogEvents } from '@common/utilities/types';
import { createLogger, transports, format } from 'winston';

export class AlFurqanLogger {
  private static readonly logger = createLogger({
    level: 'silly',
    transports: [new transports.Console({ format: format.json() })],
  });
  private context: string;

  constructor(context: string) {
    this.context = context;
  }

  private prepareLogData(data: {
    event_id: string;
    message: string;
    tags?: string[];
    data?: object;
  }): LogData {
    return {
      created_at: new Date(),
      event_id: data?.event_id,
      request_id: ASYNC_LOCAL_STORAGE?.getStore()?.request_id,
      tags: [this.context].concat(data?.tags ?? []),
      message: data?.message,
      data: JSON.parse(JSON.stringify(data?.data)),
    };
  }

  log(event_id: LogEvents, message: string, data?: object, tags?: string[]) {
    const log_data = this.prepareLogData({ event_id, message, data, tags });
    AlFurqanLogger.logger.info(log_data);
  }

  error(event_id: LogEvents, message: string, data?: object, tags?: string[]) {
    const log_data = this.prepareLogData({ event_id, message, data, tags });
    AlFurqanLogger.logger.error(log_data);
  }

  warn(event_id: LogEvents, message: string, data?: object, tags?: string[]) {
    const log_data = this.prepareLogData({ event_id, message, data, tags });
    AlFurqanLogger.logger.warn(log_data);
  }

  debug(event_id: LogEvents, message: string, data?: object, tags?: string[]) {
    const log_data = this.prepareLogData({ event_id, message, data, tags });
    AlFurqanLogger.logger.debug(log_data);
  }
}
