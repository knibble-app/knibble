# Knibble

A cross-platform mobile application that delivers AI-generated, bite-sized learning courses on any topic.

## Project Structure

This is a monorepo containing three applications:

- **`apps/server`** - NestJS backend API
- **`apps/mobile`** - React Native/Expo mobile app
- **`apps/course-generation`** - AI-powered course generation service

## Getting Started

### Prerequisites

- Node.js >= 20.0.0
- npm >= 10.0.0

### Installation

From the root directory, install all dependencies:

```bash
npm install
```

This will install dependencies for all apps in the monorepo.

### Environment Setup

1. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```

2. Fill in your environment variables in `.env`:
   - Database credentials
   - Supabase configuration
   - JWT secrets
   - API keys (including ANTHROPIC_API_KEY for course generation)

**Important:** All apps are configured to load environment variables from the root `.env` file. You don't need to create separate `.env` files in each app directory.

### Running the Apps

#### Run All Apps Together

Start all applications concurrently:

```bash
npm run dev
```

This will start:
- Backend server (default: http://localhost:3000)
- Mobile app (Expo dev server)
- Course generation service

#### Run Individual Apps

**Backend Server:**
```bash
npm run dev:server
```

**Mobile App:**
```bash
npm run dev:mobile
```

**Course Generation:**
```bash
npm run dev:course-gen
```

#### Mobile-Specific Commands

**Run on Android:**
```bash
npm run mobile:android
```

**Run on iOS:**
```bash
npm run mobile:ios
```

**Run on Web:**
```bash
npm run mobile:web
```

### Building for Production

**Build all apps:**
```bash
npm run build
```

**Build individual apps:**
```bash
npm run build:server
npm run build:mobile
npm run build:course-gen
```

### Other Commands

**Type checking:**
```bash
npm run typecheck
```

**Linting:**
```bash
npm run lint
npm run lint:fix  # Auto-fix issues
```

**Testing:**
```bash
npm run test
```

**Clean:**
```bash
npm run clean         # Clean all build artifacts and node_modules
npm run clean:modules # Clean all node_modules only
```

## Development Notes

- All dependencies are managed from the root `package.json` using npm workspaces
- Each app maintains its own configuration files (tsconfig.json, etc.)
- **Environment variables are loaded from the root `.env` file** - all apps are configured to load from `../../.env` relative to their directory
- You can still `cd` into individual app directories and run scripts directly if needed

### How Environment Loading Works

Each app is configured to load environment variables from the root `.env` file:

- **Server (NestJS)**: Uses `ConfigModule.forRoot()` with `envFilePath` pointing to root
- **Course Generation**: Uses `dotenv.config({ path })` to load root `.env`
- **Mobile (Expo)**: Uses `app.config.js` to load and inject root `.env` variables

This means you only need to maintain one `.env` file at the project root.

## Architecture

### Backend (NestJS)
- RESTful API with Swagger documentation
- PostgreSQL database with TypeORM
- JWT authentication via Supabase
- Modular architecture with courses, auth, and database modules

### Mobile (React Native/Expo)
- Cross-platform iOS/Android/Web support
- Expo Router for navigation
- Supabase authentication
- Modern UI with custom components

### Course Generation
- AI-powered course generation using Anthropic Claude
- Express-based API
- Mastra framework for agent orchestration
- Schema validation with Zod

## License

Private
