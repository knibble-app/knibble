import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createClient, SupabaseClient } from '@supabase/supabase-js';

/**
 * Service for interacting with Supabase Auth
 * Handles token verification and user management
 */
@Injectable()
export class SupabaseService {
  private supabase: SupabaseClient;

  constructor(private configService: ConfigService) {
    const supabaseUrl = this.configService.get('SUPABASE_URL');
    // Prefer service role key for server-side operations, fallback to anon key
    const supabaseKey =
      this.configService.get('SUPABASE_SERVICE_ROLE_KEY') ||
      this.configService.get('SUPABASE_ANON_KEY');

    if (!supabaseUrl || !supabaseKey) {
      throw new Error('Supabase configuration is missing. Please check your .env file.');
    }

    this.supabase = createClient(supabaseUrl, supabaseKey);
  }

  /**
   * Get the Supabase client instance
   */
  getClient(): SupabaseClient {
    return this.supabase;
  }

  /**
   * Verify a JWT token with Supabase and get the user
   * @param token - JWT token from the client
   * @returns The Supabase user object if valid
   * @throws Error if token is invalid
   */
  async verifyToken(token: string) {
    const {
      data: { user },
      error,
    } = await this.supabase.auth.getUser(token);
    if (error) throw error;
    return user;
  }
}
