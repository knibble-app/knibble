# Authentication Module

This module handles JWT token validation for the API. It works with Supabase Auth.

## How it works

1. **Authentication happens in Supabase** - Users sign up, log in, reset passwords, etc. directly with Supabase
2. **Supabase returns a JWT token** to the client (mobile app)
3. **Client sends token** in `Authorization: Bearer <token>` header
4. **Server validates token** with Supabase and fetches/creates user in local database

## Files

- **`supabase.service.ts`** - Supabase client for token verification
- **`auth.service.ts`** - Core auth logic (token validation, user sync)
- **`jwt-auth.guard.ts`** - NestJS guard to protect routes
- **`auth.controller.ts`** - Auth endpoints (currently just `/auth/me`)
- **`current-user.decorator.ts`** - Decorator to get current user in controllers

## Usage

### Protect a route
```typescript
@UseGuards(JwtAuthGuard)
@Get('protected')
async protectedRoute(@CurrentUser() user: User) {
  // user is available here
}
```

### Protect entire controller
```typescript
@UseGuards(JwtAuthGuard)
@Controller('courses')
export class CoursesController {
  // all routes protected
}
```

## Environment Variables

Required in `.env`:
- `SUPABASE_URL` - Your Supabase project URL
- `SUPABASE_SERVICE_ROLE_KEY` or `SUPABASE_ANON_KEY` - Supabase API key