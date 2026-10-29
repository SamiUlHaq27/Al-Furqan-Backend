import { getSecretValue } from '@common/helpers';
import { registerAs } from '@nestjs/config';

export default registerAs('database', async () => ({
  host: await getSecretValue('DATABASE_HOST'),
  port: await getSecretValue('DATABASE_PORT'),
  name: await getSecretValue('DATABASE_NAME'),
  user: await getSecretValue('DATABASE_USER'),
  password: await getSecretValue('DATABASE_PASSWORD'),
}));
