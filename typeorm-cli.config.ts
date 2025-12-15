
import { DataSource } from 'typeorm';

import { config } from 'dotenv';


config(); // Load .env

export default new DataSource({
    type: 'postgres',
    host: process.env.DB_HOST,
    port: parseInt(process.env.DB_PORT || '5432', 10),
    username: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
    entities: ['src/domain/entities/*.entity.ts'],
    migrations: ['src/database/migrations/*.ts'],
    synchronize: false, // Migrations enabled
});
