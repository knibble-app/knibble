import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { createDatabaseConfig } from './database.config';

/**
 * Database module that configures TypeORM with Supabase PostgreSQL
 * Features automatic failover between primary and fallback connections
 */
@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => {
        const primaryUrl = configService.get('SUPABASE_DB_URL');
        const fallbackUrl = configService.get('SUPABASE_DB_URL_FALLBACK');
        
        if (!primaryUrl) {
          throw new Error('SUPABASE_DB_URL is required in environment variables');
        }

        return await createDatabaseConfig(primaryUrl, fallbackUrl);
      },
    }),
  ],
  exports: [], // Add any database services here if needed
})
export class DatabaseModule {}
