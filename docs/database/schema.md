# Database schema

Apply `supabase/migrations/20261216000000_initial.sql` to a Supabase project. It creates organizations, memberships, contacts and contact relationships. UUID keys, timestamps, indexes and foreign keys enforce tenant ownership. A contact has a single commercial status; changing a lead to a client updates the existing record. Relationships use composite foreign keys to prevent linking contacts from different organizations.

RLS permits members to read their organization's contacts and relationships. Owner, admin, manager and employee can create and update contacts; viewer is read-only. Contact deletion and organization or membership administration are not exposed to application users. Memberships are visible only to the member, and organization selection currently uses the oldest membership; there is no organization switcher.

Cases, tasks, communications, documents, portal access and audit logs have no database implementation yet. Do not deploy for sensitive production data until these gaps and the security checks in the setup guide have been addressed.
