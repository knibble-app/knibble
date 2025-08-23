# Daily Dose of Learning – Agent Build Spec  
**Revision 0.1 – 2025‑08‑03**

---

## 1  Mission Statement
Build a cross‑platform mobile application that delivers AI‑generated, bite‑sized learning courses on any topic. The backend generates, stores and serves structured lessons; the mobile frontend renders them with polished UI/UX and animations.

---

## 2  Non‑Negotiable Tech Stack

| Layer              | Tech & Version Hint                                               |
| ------------------ | ----------------------------------------------------------------- |
| Mobile             | **React Native (Expo SDK ≥ 50)** + React Navigation 7             |
| Backend            | **NestJS (10.x)** + **TypeORM (0.3.x)**                           |
| Database           | **PostgreSQL 15** (managed by Supabase)                           |
| Auth               | **Supabase Auth** (email + Google OAuth)                          |
| Agents / LLM       | OpenAI GPT‑4o (function‑calling) via official SDK                 |
| Infrastructure     | Terraform ≥ 1.8, Supabase Hosted, GitHub Actions CI               |
| Languages          | TypeScript ≥ 5.4 everywhere                                       |
| Lint / Format      | ESLint + Prettier (shared config in `packages/eslint-config`)     |
| Tests              | Vitest (unit) · Jest + Supertest (e2e) · Detox (mobile e2e)       |

**The agent may propose alternatives only if it clearly documents trade‑offs and asks for approval first.**

---

## 3  Repository Layout (Monorepo / pnpm workspaces)

```
/
├── apps/
│   ├── server/         # NestJS backend (services, modules, DTOs)
│   ├── mobile/         # Expo app
│   ├── evaluator/      # Prompt evaluation web UI (Next.js 14 / App Router)
│   └── agents-api/     # Thin HTTP wrapper for the agent runner
│
├── packages/
│   ├── core/           # Pure domain models & value‑objects (no IO)
│   ├── prompts/        # Prompt templates + Zod schemas
│   ├── agents/         # Stateless agent logic (LLM calls only)
│   ├── ui/             # Shared RN & Web components (design‑system)
│   ├── auth/           # JWT helpers, React hooks, Nest guards
│   └── utils/          # date, i18n, logging, etc.
│
├── infra/             # IaC (Terraform) + k8s Helm if needed
├── scripts/           # CLIs: migrations, seed, etc.
├── docs/              # ADRs, run‑books, diagrams
└── test/              # Top‑level e2e, contract tests
```

> ⚠ **Invariant:** Code in `packages/*` must have **zero side‑effects** and may depend only on other `packages/*`.

---

## 4  Database Schema (DBML excerpt)

```dbml
Project DailyDoseOfLearning { database_type: "PostgreSQL" }

/* USERS */
Table users {
  id uuid [pk]
  email varchar [unique, not null]
  name varchar
  created_at timestamp [default: `now()`]
}

/* COURSES */
Table courses {
  id uuid [pk]
  user_id uuid [ref: > users.id]
  prompt text [not null]
  title varchar
  description text
  num_bites int
  progress int [default: 0]
  created_at timestamp [default: `now()`]
}

/* LESSONS */
Enum bite_status { pending; generated; completed }

Table lessons {
  id uuid [pk]
  course_id uuid [ref: > courses.id]
  idx int
  title varchar
  description text
  prompt text
  content jsonb
  status bite_status [default: 'pending']
  generated_at timestamp
  completed_at timestamp
}

/* LESSON COMPONENTS */
Enum component_type { title; text; code; tip; definition; important; question }

Table lesson_components {
  id uuid [pk]
  lesson_id uuid [ref: > lessons.id]
  idx int
  type component_type
  data jsonb
  completed boolean
}
```

Migrations are handled with TypeORM DataSource + typeorm migration:generate and executed automatically on server boot.

---

## 5  Functional Roadmap (Incremental Milestones)

| Phase | Goal              | Key Deliverables                                            | Acceptance Criteria                                  |
|-------|-------------------|-------------------------------------------------------------|------------------------------------------------------|
| 0     | Scaffolding       | pnpm workspace, lint + format config, Husky pre‑commit, CI | `pnpm lint` & `pnpm test` pass                       |
| 1     | Backend Core      | NestJS app, TypeORM entities, Supabase connection, auth    | CRUD on `/courses` with Swagger docs                |
| 2     | Mobile On‑boarding| Expo app, Sign‑Up / Sign‑In / Forgot PW + Backend Integration | Works on iOS & Android simulators, can create/view courses |
| 3     | Mobile UI         | Main screen, Remove bottom nav, app global styling         | Matches designs as closely as possible and user approves|
| 4     | Agent & Prompts   | prompts (Zod schemas), agents (course generator)           | `POST /generate-course` stores course & lessons     |
| 5     | Lesson Viewer     | RN components for `lesson_components`, animations          | ≥ 90 Lighthouse perf on Expo web                     |
| 6     | Evaluator UI      | Next.js app, metrics dashboard                             | Batch eval + export CSV                              |
|7     | Polish & QA       | Edge-cases, offline cache, Detox tests                     | All TODOs resolved, 80 % code-coverage               |

---

## 6  Agent Interaction Protocol

- **Patch Format:**
  ```patch
  @@ apps/server/src/main.ts:1,3 @@
  +// new code
  ```
- **Large files:** gist-style summary + PR
- **Autonomy:** Small decisions = auto; big = ask
- **Secrets:** Prompt user manually
- **Need Info Prompt:**
  ```php
  [NEED‑INFO] <concise question>  
  <why it is needed>  
  <exact format the answer should follow>
  ```
- **TODOs:**
  ```ts
  // TODO[human]: set SUPABASE_URL & SUPABASE_ANON_KEY in .env
  ```

---

## 7  Coding & Style Guidelines

- Strict TypeScript (`"strict": true`)
- Hooks over classes
- Pure services in Nest
- Conventional Commits
- Tests: arrange → act → assert
- No default exports in shared packages

---

## 8  Supabase Setup Checklist

1. Create project at https://supabase.com
2. Add URL & anon key to `.env` in `apps/server` & `apps/mobile`
3. Run TypeORM SQL in SQL Editor
4. Enable Google OAuth & add redirects:
   - `exp://*/--/auth/callback`
   - `com.dailydose:/auth/callback`
5. Disable email confirm (Auth Settings)
6. Restart Supabase instance

---

## 9  Prompt & Evaluation Strategy

- Source of truth: `packages/prompts`
- Template exports:
  ```ts
  export const template = `You are ...`;
  export const schema = z.object({ /* expected JSON shape */ });
  ```
- Parsing:
  ```ts
  const parsed = schema.parse(JSON.parse(llmOutput));
  ```
- Metrics: validity %, token cost, diversity
- Supports batch eval

---

## 10  Open Questions

- Design system / component library?
- v1 multi-language support?
- Animation lib: Reanimated 3 or Moti?
- Minimum OS versions?

---

## 11  Definition of Done

- All phases merged into `main`
- Green CI & e2e pass
- 5-min `README` setup
- TestFlight & Play-Store builds
- ADRs written

---

## 12  Changelog

| Date       | Editor | Notes                       |
|------------|--------|-----------------------------|
| 2025‑08‑03 | GPT    | Initial GPT‑generated draft |
| 2025‑08‑03 | Claude | Phase 0 - Scaffolding complete: pnpm workspace, CI, Husky, TypeScript config |
| 2025‑08‑03 | Claude | Phase 1 - Backend Core complete: NestJS app, TypeORM entities, Supabase auth, CRUD /courses with Swagger |
| 2025‑08‑21 | Claude | Phase 2 - Mobile On-boarding complete: Expo app with Sign-Up/Sign-In/Forgot Password, Google OAuth, works on iOS & Android simulators. Backend-mobile integration verified with course CRUD functionality. |