import { DataSource, DataSourceOptions } from 'typeorm';
import { AuthEntities } from '@auth';
import { MediaEntities } from '@media';
import { getSecretValue } from '../utilities/helpers';

export const DATA_SOURCE_OPTIONS: DataSourceOptions = {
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

const dataSource = new DataSource(DATA_SOURCE_OPTIONS);

export default dataSource;
