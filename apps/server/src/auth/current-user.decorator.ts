import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { User } from '../database/entities';

/**
 * Decorator to extract the current authenticated user from the request
 * Must be used on routes protected by JwtAuthGuard
 *
 * @example
 * ```typescript
 * @UseGuards(JwtAuthGuard)
 * @Get('profile')
 * getProfile(@CurrentUser() user: User) {
 *   return user;
 * }
 * ```
 */
export const CurrentUser = createParamDecorator((data: unknown, ctx: ExecutionContext): User => {
  const request = ctx.switchToHttp().getRequest();
  return request.user;
});
