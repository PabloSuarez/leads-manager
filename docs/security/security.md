# Security

## Authentication and keys

- Supabase SSR authentication is used for browser and server sessions.
- Browser configuration uses `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`.
- The Supabase publishable key is not a secret and must be separate from privileged credentials.
- The application must not use or expose a Supabase service-role key.
- Disable public sign-ups in the Supabase Auth dashboard before deployment; this repository cannot configure the hosted project.

## Tenant isolation

The migration enables RLS and checks the authenticated user's membership and role in the database, in addition to checks in Next.js. Test the policies against a real Supabase project before deployment.

The initially selected membership determines the active organization. Application routes should also verify membership and role before returning or changing organization data.

## Contact permissions

| Role | Read | Create/Update/Archive |
|---|---:|---:|
| `owner` | Yes | Yes |
| `admin` | Yes | Yes |
| `manager` | Yes | Yes |
| `employee` | Yes | Yes |
| `viewer` | Yes | No |

## Organization provisioning

Organization creation and membership changes are manual administrator operations through the Supabase SQL editor or SQL migrations. There is no public or in-app self-service provisioning flow.

## GDPR and data governance limitations

This project is not a complete GDPR compliance system. Confirmed gaps and operational requirements include:

- No documented data retention or deletion schedule
- No implemented data subject export or erasure workflow
- No consent management or processing-purpose records
- No audit log for CRM data changes
- No documented breach-response process
- No documented jurisdiction, hosting-region, processor, or data-transfer assessment
- No verified backup, restore, or archival policy

Operators are responsible for legal advice, Supabase region and backup settings, retention and deletion processes, access reviews, and documented agreements with processors. These controls must be configured separately for the external Supabase project and application deployment.
