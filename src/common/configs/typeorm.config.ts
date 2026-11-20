import { getDatabaseConfig } from '@common/configs/database.config';
import { DataSource } from 'typeorm';

const dataSource = new DataSource(await getDatabaseConfig());

export default dataSource;
