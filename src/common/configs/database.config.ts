import { AuthEntities } from '@auth';
import { getSecretValue } from '@common/utilities/helpers';
import { MediaEntities } from '@media';
import { DataSourceOptions } from 'typeorm';
import { SwaggerModule } from '@nestjs/swagger';

export async function getDatabaseConfig(): Promise<DataSourceOptions> {
  return {
    type: 'postgres',
    host: await getSecretValue('DATABASE_HOST'),
    port: await getSecretValue('DATABASE_PORT'),
    database: await getSecretValue('DATABASE_NAME'),
    username: await getSecretValue('DATABASE_USER'),
    password: await getSecretValue('DATABASE_PASSWORD'),
    entities: [...Object.values(AuthEntities), ...Object.values(MediaEntities)],
    logging: false,
    synchronize: false,

    migrations: ['dist/common/database/migrations/*-migration.js'],
    migrationsRun: false,
    migrationsTableName: 'migrations',
    migrationsTransactionMode: 'all',
  };
}
