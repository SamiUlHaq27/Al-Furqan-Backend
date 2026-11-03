import { AlFurqanLogger } from '@common/classes';
import { Injectable, OnModuleInit } from '@nestjs/common';
import nodemailer, {
  Mail,
  SendMailOptions,
  SMTPSentMessageInfo,
  SMTPTransportOptions,
  NodemailerError,
} from 'nodemailer';
import { getSecretValue } from '@common/utilities/helpers';
import { NodeMailerExceptionException } from '../../utilities/exceptions';

@Injectable()
export class EmailOperations implements OnModuleInit {
  private readonly logger = new AlFurqanLogger(this.constructor.name);
  private transport: Mail<SMTPSentMessageInfo, SMTPTransportOptions>;

  async onModuleInit() {
    this.transport = nodemailer.createTransport({
      host: await getSecretValue('EMAIL_HOST'),
      port: await getSecretValue('EMAIL_PORT'),
      secure: true,
      requireTLS: true,
      auth: {
        user: await getSecretValue('EMAIL_USER'),
        pass: await getSecretValue('EMAIL_PASSWORD'),
      },
      tls: {
        rejectUnauthorized: await getSecretValue('EMAIL_REJECT_UNAUTHORIZED'),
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
