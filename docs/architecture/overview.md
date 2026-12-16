# Architecture overview

## Stack

- Next.js with the App Router
- React and TypeScript
- Supabase for authentication and PostgreSQL data
- Supabase SSR helpers for session handling

## Request model

The browser and Next.js server access the Supabase project using the public publishable key and the signed-in user's session. Authorization-sensitive operations rely on Supabase Row Level Security (RLS). The application must not use a Supabase service-role key.

## Organizations and membership

The CRM is organization-scoped. A user has memberships that associate an authenticated user with an organization and assign a CRM role. Initially, the oldest membership is selected automatically; an organization switcher is not implemented.

Organizations and memberships are provisioned manually through the Supabase SQL editor or SQL migration files. There is no public registration or self-service organization creation flow.

## Contacts

Contacts belong to an organization. CRUD operations and archive behavior are scoped to the selected organization and protected by RLS. Archived contacts remain in the database rather than being presented as active records.

## Planned modules

Cases, tasks, communications, documents, and portal access are roadmap items. They are not implemented and have no documented runtime behavior yet.
