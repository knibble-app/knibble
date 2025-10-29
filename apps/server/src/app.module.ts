import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { join } from 'path';
import { CoursesModule } from './courses/courses.module';
import { AuthModule } from './auth/auth.module';
import { DatabaseModule } from './database/database.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      // Load .env from project root
      envFilePath: join(__dirname, '../../../.env'),
    }),
    DatabaseModule,
    AuthModule,
    CoursesModule,
  ],
})
export class AppModule {}
