# Database Module

This module handles database configuration and entity management using TypeORM with PostgreSQL (Supabase).

## Structure

```
database/
├── entities/           # Database entities (tables)
│   ├── user.entity.ts
│   ├── course.entity.ts
│   ├── lesson.entity.ts
│   └── lesson-component.entity.ts
├── enums/             # Shared enums
│   ├── bite-status.enum.ts
│   └── component-type.enum.ts
├── database.config.ts  # Database configuration with failover
└── database.module.ts  # NestJS module definition
```

## Entities

### User
- Synced with Supabase Auth
- Auto-created on first API call
- Links to user's courses

### Course
- Main learning course entity
- Contains multiple lessons (bites)
- Tracks progress and metadata

### Lesson
- Individual learning bite within a course
- Has status: pending, generated, completed
- Contains multiple components

### LessonComponent
- Building blocks of lessons
- Types: title, text, code, tip, definition, important, question
- Stores content as JSONB

## Configuration

The database module supports automatic failover:
1. Tries primary connection (direct connection)
2. Falls back to secondary (session pooler) if primary fails

### Environment Variables

Required:
- `SUPABASE_DB_URL` - Primary database URL

Optional:
- `SUPABASE_DB_URL_FALLBACK` - Fallback database URL

## Usage

The module is imported in `app.module.ts` and automatically configures TypeORM.

### Access Entities

```typescript
import { User, Course, Lesson, LessonComponent } from './database/entities';
import { BiteStatus, ComponentType } from './database/enums';
```

### In Services

```typescript
@Injectable()
export class MyService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}
}
```

## Notes

- `synchronize: true` is enabled (auto-creates tables) - disable in production
- SSL is configured for Supabase compatibility
- Logging is enabled in development mode only
- All JSONB fields use `Record<string, any>` type for better TypeScript support