import { Module } from '@nestjs/common';
import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import { ConfigService } from '@nestjs/config';

const DrizzleProvider = {
  provide: 'DRIZZLE_DB',
  inject: [ConfigService],
  useFactory: (configService: ConfigService) => {
    const pool = new Pool({
      host: configService.get('DATABASE_HOST') || 'localhost',
      port: parseInt(configService.get('DATABASE_PORT')) || 5432,
      user: configService.get('DATABASE_USER') || 'postgres',
      password: configService.get('DATABASE_PASSWORD') || 'postgres',
      database: configService.get('DATABASE_NAME') || 'auth_db',
    });
    return drizzle(pool);
  },
};

@Module({
  providers: [DrizzleProvider],
  exports: [DrizzleProvider],
})
export class DatabaseModule { }
