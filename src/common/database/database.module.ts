import { Module } from '@nestjs/common';
import { TypeOrmModule, TypeOrmModuleOptions } from '@nestjs/typeorm';
import { AuthEntities } from '@auth';
import { getSecretValue } from '@common/helpers';
import { MediaEntities } from '@media';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot(),
    TypeOrmModule.forRootAsync({
      useFactory: async (): Promise<TypeOrmModuleOptions> => ({
        type: 'postgres',
        host: await getSecretValue('DATABASE_HOST'),
        port: await getSecretValue('DATABASE_PORT'),
        database: await getSecretValue('DATABASE_NAME'),
        username: await getSecretValue('DATABASE_USER'),
        password: await getSecretValue('DATABASE_PASSWORD'),
        entities: [
          ...Object.values(AuthEntities),
          ...Object.values(MediaEntities),
        ],
        logging: true,
        synchronize: true,
      }),
    }),
  ],
})
export class DatabaseModule {}
