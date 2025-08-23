import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SupabaseService } from './supabase.service';
import { User } from '../database/entities';

@Injectable()
export class AuthService {
  constructor(
    private supabaseService: SupabaseService,
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  /**
   * Validates a JWT token with Supabase and returns/creates the corresponding user
   * @param token - The JWT token from the Authorization header
   * @returns The user from our database
   */
  async validateToken(token: string): Promise<User> {
    try {
      // Step 1: Verify the token with Supabase
      const supabaseUser = await this.supabaseService.verifyToken(token);

      if (!supabaseUser) {
        throw new UnauthorizedException('Invalid token');
      }

      // Step 2: Find or create the user in our database
      let user = await this.userRepository.findOne({
        where: { email: supabaseUser.email },
      });

      if (!user) {
        // Auto-create user on first login
        // This syncs Supabase users with our database
        user = this.userRepository.create({
          email: supabaseUser.email,
          name: supabaseUser.user_metadata?.name || null,
        });
        await this.userRepository.save(user);
      }

      return user;
    } catch (error) {
      // Log the actual error for debugging (in production, use a proper logger)
      console.error('Token validation error:', error.message);
      throw new UnauthorizedException('Token validation failed');
    }
  }

  /**
   * Helper method to extract and validate token from Authorization header
   * @param authHeader - The full Authorization header value
   * @returns The validated user
   */
  async getCurrentUser(authHeader: string): Promise<User> {
    const token = authHeader?.replace('Bearer ', '');
    if (!token) {
      throw new UnauthorizedException('No token provided');
    }

    return this.validateToken(token);
  }
}
