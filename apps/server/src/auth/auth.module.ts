import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { SupabaseService } from './supabase.service';
import { JwtAuthGuard } from './jwt-auth.guard';
import { User } from '../database/entities';

@Module({
  imports: [ConfigModule, TypeOrmModule.forFeature([User])],
  providers: [AuthService, SupabaseService, JwtAuthGuard],
  controllers: [AuthController],
  exports: [AuthService, SupabaseService, JwtAuthGuard],
})
export class AuthModule {}
