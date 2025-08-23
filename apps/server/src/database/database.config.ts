import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { DataSource, DataSourceOptions } from 'typeorm';
import { User, Course, Lesson, LessonComponent } from './entities';

/**
 * Creates database configuration with automatic fallback support
 * Tries primary connection first, falls back to secondary if it fails
 * This is useful for Supabase which provides both IPv6 and IPv4 endpoints
 * 
 * @param primaryUrl - Primary database URL (usually direct connection)
 * @param fallbackUrl - Fallback database URL (usually session pooler)
 * @returns TypeORM configuration
 */
export async function createDatabaseConfig(
  primaryUrl: string,
  fallbackUrl?: string,
): Promise<TypeOrmModuleOptions> {
  const baseConfig: TypeOrmModuleOptions = {
    type: 'postgres',
    entities: [User, Course, Lesson, LessonComponent],
    synchronize: true, // TODO: Disable in production, use migrations instead
    migrations: ['dist/database/migrations/*.js'],
    migrationsRun: false,
    ssl: {
      rejectUnauthorized: false, // Required for Supabase
    },
    logging: process.env.NODE_ENV === 'development' ? ['query', 'error'] : ['error'],
  };

  // If no fallback URL provided, use primary only
  if (!fallbackUrl) {
    return {
      ...baseConfig,
      url: primaryUrl,
    };
  }

  // Try primary connection first
  console.log('Attempting to connect with primary database URL...');

  try {
    const testDataSource = new DataSource({
      ...baseConfig,
      url: primaryUrl,
    } as DataSourceOptions);

    await testDataSource.initialize();
    await testDataSource.destroy();

    console.log('✅ Successfully connected using primary connection');
    return {
      ...baseConfig,
      url: primaryUrl,
    };
  } catch (error) {
    console.log('⚠️ Primary connection failed, trying fallback...');
    console.log('Error was:', (error as Error).message);

    return {
      ...baseConfig,
      url: fallbackUrl,
    };
  }
}