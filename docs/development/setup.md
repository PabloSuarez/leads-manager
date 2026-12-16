# Development setup

## macOS

1. Install Node.js 24 LTS and npm. For example, using Homebrew:

   ```bash
   brew install node
   ```

   Alternatively, use a Node version manager.

2. Clone the repository and enter it:

   ```bash
   git clone <repository-url>
   cd leads-manager
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Create the local environment file:

   ```bash
   cp .env.example .env.local
   ```

5. Obtain credentials from an existing external Supabase project. Set:

   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
   - `NEXT_PUBLIC_SITE_URL` (normally `http://localhost:3000`)

   Do not add a service-role key.

6. In Supabase Auth, disable public sign-ups. Configure the site URL and add `http://localhost:3000/auth/callback` (and the equivalent deployed URL) to the allowed redirect URLs. Set `NEXT_PUBLIC_SITE_URL` to the corresponding origin. Configure an appropriate email provider and rate limits for the intended usage; free-tier limits apply.

7. Apply `supabase/migrations/20261216000000_initial.sql` in the SQL editor or using the Supabase CLI. Create a user using the Supabase dashboard, then provision their organization and membership as a trusted administrator. Substitute the actual UUID from Auth; never use real personal data in tests:

   ```sql
   insert into public.organizations (name) values ('Example organization') returning id;
   insert into public.memberships (organization_id, user_id, role)
   values ('<organization-uuid>', '<auth-user-uuid>', 'owner');
   ```

   Repeat for other users and organizations. There is no self-service organization creation or membership management. The application currently chooses the oldest membership automatically.

8. Start Next.js:

   ```bash
   npm run dev
   ```

Open `http://localhost:3000`.

## Environment

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Public URL of the external Supabase project |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Public publishable key used with Supabase SSR |
| `NEXT_PUBLIC_SITE_URL` | Public local or deployed site URL |

Restart the development server after changing environment variables.

## SQL migrations

Database changes should be reviewed and applied with the Supabase SQL editor or versioned SQL migration tooling, in filename order.

Before applying an organization-scoped migration:

- Enable RLS on affected tables.
- Add organization and role policies.
- Provision organizations and memberships manually.
- Verify policies with each role.

## Validation commands

```bash
npm run lint
npx tsc --noEmit
npm test
npm run build
```

Run the production server after a successful build:

```bash
npm run start
```

The tests cover validation and role helpers only. With a disposable Supabase project, separately verify login and recovery, each role, contact CRUD and lead-to-client updates, and direct API/SQL access between two organizations (including manipulated UUIDs). RLS and full CRUD integration tests have not been run without external credentials.
