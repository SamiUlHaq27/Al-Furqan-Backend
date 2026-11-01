import { Module } from '@nestjs/common';
import { TypeOrmModule, TypeOrmModuleOptions } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { DATA_SOURCE_OPTIONS } from '@common/configs';

@Module({
  imports: [
    ConfigModule.forRoot(),
    TypeOrmModule.forRootAsync({
      useFactory: async (): Promise<TypeOrmModuleOptions> =>
        DATA_SOURCE_OPTIONS,
    }),
  ],
})
export class DatabaseModule {}
