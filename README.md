# Leads Manager CRM

A multi-organization CRM scaffold built with Next.js App Router and Supabase SSR authentication.

## Current scope

- Supabase SSR authentication
- One selected organization membership per signed-in user
- Organization-scoped contacts with create, read, update, archive, and RLS isolation
- Organization and membership provisioning performed manually by an administrator through Supabase SQL or the editor
- Roles: `owner`, `admin`, `manager`, `employee`, and `viewer`
- No public registration and no self-service organization creation

Cases, tasks, communications, documents, and client portals are planned; they are not implemented.

## Requirements

- Node.js 24 and npm
- An external Supabase project
- Supabase project URL and publishable key

No Supabase service-role key is used by this application.

## Quick start

macOS and other setup details are in [docs/development/setup.md](docs/development/setup.md).

```bash
cp .env.example .env.local
npm install
npm run dev
```

Fill in `.env.local` with credentials for an existing Supabase project before running the application. Provision organizations and memberships manually; the app does not provide self-service setup.

## Documentation

- [Architecture overview](docs/architecture/overview.md)
- [Database schema](docs/database/schema.md)
- [Security](docs/security/security.md)
- [Development setup](docs/development/setup.md)
- [Roadmap](docs/development/roadmap.md)

## Commands

```bash
npm run dev
npm run lint
npx tsc --noEmit
npm test
npm run build
npm run start
```

The tests cover validation and role helpers. Database isolation and end-to-end flows require a configured Supabase project. The shadcn/ui registry was unavailable during setup; the current interface uses Tailwind components and shadcn/ui remains to be initialized.

For Vercel deployment, configure the same environment variables and Auth redirect URL, apply migrations separately, and verify that the intended use complies with Vercel Hobby terms. Supabase and Vercel free tiers have usage limits. Neither service alone establishes GDPR compliance.
