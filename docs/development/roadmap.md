# Roadmap

## Current

- Next.js App Router scaffold
- Supabase SSR authentication
- One selected organization membership per user
- Organization-scoped contacts CRUD and archive
- RLS enforcement
- Manual organization and membership provisioning
- Owner, admin, manager, employee, and viewer roles

## Planned

- Cases
- Tasks
- Communications
- Documents
- Client portal
- Additional organization-selection behavior beyond the initial one-membership model
- Expanded RLS and role administration
- SQL migration history for future database objects
- Database integration tests and CI validation
- Initialize shadcn/ui when its registry is reachable; the current UI uses Tailwind components
- Audit logs and data governance controls
- GDPR export, erasure, retention, and consent workflows

The items in this roadmap are not functional until implemented and documented in the corresponding code and database migrations.

Document storage must use a private Supabase Storage bucket with tenant- and client-specific policies and short-lived authorized downloads; no upload or storage policy is included yet. A future client portal must use explicit user-to-client grants, never a known email or contact ID. External communications adapters are planned only; no provider integration is active.
