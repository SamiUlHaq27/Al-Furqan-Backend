import { AuthTokenPayload } from '@auth';
import { AlFurqanLogger } from '@common/classes';
import {
  AlFurqanRequest,
  getSecretValue,
  GLOBAL_LOG_EVENTS,
} from '@common/utilities';
import {
  Injectable,
  NestMiddleware,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

@Injectable()
export class JwtMiddleware implements NestMiddleware {
  private readonly logger = new AlFurqanLogger(this.constructor.name);

  constructor(private readonly config_service: ConfigService) {}

  async use(req: AlFurqanRequest, res: Response, next: NextFunction) {
    const token = req?.headers?.authorization;

    if (!token) {
      this.logger.debug(
        GLOBAL_LOG_EVENTS.UNAUTHORIZED_USER,
        'Unauthorized user blocked',
        { ip: req?.ip, ips: req?.ips },
      );
      throw new UnauthorizedException();
    }

    const actual_token = token?.replace('Bearer ', '');
    const token_data = jwt.decode(actual_token, { complete: true });
    if (!token_data) {
      this.logger.debug(
        GLOBAL_LOG_EVENTS.UNAUTHORIZED_USER,
        'Invalid token user blocked',
        { ip: req?.ip, ips: req?.ips },
      );
      throw new UnauthorizedException('Invalid token');
    } else if (typeof token_data?.payload !== 'object') {
      this.logger.debug(
        GLOBAL_LOG_EVENTS.UNAUTHORIZED_USER,
        'Invalid token payload type user blocked',
        { ip: req?.ip, ips: req?.ips },
      );
      throw new UnauthorizedException('Invalid token');
    } else if (
      !token_data?.payload?.exp ||
      token_data?.payload?.exp > Date.now() / 1000
    ) {
      this.logger.debug(
        GLOBAL_LOG_EVENTS.UNAUTHORIZED_USER,
        'Expired token user blocked',
        { ip: req?.ip, ips: req?.ips },
      );
      throw new UnauthorizedException('Invalid token');
    }

    try {
      const payload = jwt.verify(
        actual_token,
        await getSecretValue('JWT_ACCESS_TOKEN_SECRET'),
      ) as AuthTokenPayload;
      req.user = payload;
    } catch (e) {
      this.logger.debug(
        GLOBAL_LOG_EVENTS.UNAUTHORIZED_USER,
        'Invalid token signature user blocked',
        { ip: req?.ip, ips: req?.ips, error: JSON.parse(JSON.stringify(e)) },
      );
      throw new UnauthorizedException('Invalid token');
    }

    next();
  }
}
