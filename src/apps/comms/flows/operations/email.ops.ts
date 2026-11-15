import { AlFurqanLogger } from '@common/classes';
import { Injectable, OnModuleInit } from '@nestjs/common';
import nodemailer, {
  Mail,
  SendMailOptions,
  SMTPSentMessageInfo,
  SMTPTransportOptions,
  NodemailerError,
} from 'nodemailer';
import { NodeMailerExceptionException } from '../../utilities/exceptions';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class EmailOperations implements OnModuleInit {
  private readonly logger = new AlFurqanLogger(this.constructor.name);
  private transport: Mail<SMTPSentMessageInfo, SMTPTransportOptions>;

  constructor(private readonly config_service: ConfigService) {}

  async onModuleInit() {
    this.transport = nodemailer.createTransport({
      host: this.config_service.get('EMAIL_HOST'),
      port: this.config_service.get('EMAIL_PORT'),
      secure: true,
      auth: {
        user: this.config_service.get('EMAIL_USER'),
        pass: this.config_service.get('EMAIL_PASSWORD'),
      },
      tls: {
        rejectUnauthorized: this.config_service.get(
          'EMAIL_REJECT_UNAUTHORIZED',
        ),
      },
    });
  }

  async sendEmail(options: SendMailOptions) {
    try {
      const res = await this.transport.sendMail(options);
      return res;
    } catch (e: any) {
      return new NodeMailerExceptionException<NodemailerError>({
        message: e?.message || 'Failed to send email',
        data: e,
      });
    }
  }
}
