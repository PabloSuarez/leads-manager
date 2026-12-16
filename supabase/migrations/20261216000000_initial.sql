create extension if not exists pgcrypto;

create table public.organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(trim(name)) between 1 and 200),
  created_at timestamptz not null default now()
);

create table public.memberships (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('owner', 'admin', 'manager', 'employee', 'viewer')),
  created_at timestamptz not null default now(),
  unique (organization_id, user_id)
);
create index memberships_user_idx on public.memberships(user_id);

create function public.is_member(org_id uuid) returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (select 1 from public.memberships m
    where m.organization_id = org_id and m.user_id = (select auth.uid()));
$$;

create function public.can_write(org_id uuid) returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (select 1 from public.memberships m
    where m.organization_id = org_id and m.user_id = (select auth.uid())
      and m.role in ('owner', 'admin', 'manager', 'employee'));
$$;

revoke all on function public.is_member(uuid) from public, anon;
revoke all on function public.can_write(uuid) from public, anon;
grant execute on function public.is_member(uuid), public.can_write(uuid) to authenticated;

create table public.contacts (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  kind text not null default 'person' check (kind in ('person', 'company')),
  first_name text not null default '',
  last_name text not null default '',
  company_name text not null default '',
  email text not null default '',
  phone text not null default '',
  address text not null default '',
  country text not null default '',
  notes text not null default '',
  tags text[] not null default '{}',
  status text not null default 'contact' check (status in ('contact', 'lead', 'client')),
  assigned_user_id uuid,
  archived_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (organization_id, id),
  foreign key (organization_id, assigned_user_id) references public.memberships(organization_id, user_id),
  check ((kind = 'person' and length(trim(first_name)) > 0) or
         (kind = 'company' and length(trim(company_name)) > 0))
);
create index contacts_org_created_idx on public.contacts(organization_id, created_at desc);
create index contacts_org_status_idx on public.contacts(organization_id, status) where archived_at is null;

create function public.set_updated_at() returns trigger
language plpgsql set search_path = ''
as $$ begin
  if new.organization_id <> old.organization_id then
    raise exception 'Organization cannot be changed';
  end if;
  new.updated_at = now();
  return new;
end $$;
create trigger contacts_updated_at before update on public.contacts
for each row execute function public.set_updated_at();

create table public.contact_relationships (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  contact_id uuid not null,
  related_contact_id uuid not null,
  relationship text not null check (length(trim(relationship)) between 1 and 100),
  created_at timestamptz not null default now(),
  foreign key (organization_id, contact_id) references public.contacts(organization_id, id) on delete cascade,
  foreign key (organization_id, related_contact_id) references public.contacts(organization_id, id) on delete cascade,
  check (contact_id <> related_contact_id),
  unique (organization_id, contact_id, related_contact_id, relationship)
);

alter table public.organizations enable row level security;
alter table public.memberships enable row level security;
alter table public.contacts enable row level security;
alter table public.contact_relationships enable row level security;

revoke all on public.organizations, public.memberships, public.contacts, public.contact_relationships from anon, authenticated;
grant select on public.organizations, public.memberships to authenticated;
grant select, insert, update on public.contacts to authenticated;
grant select, insert, update, delete on public.contact_relationships to authenticated;

create policy "members read organizations" on public.organizations for select to authenticated
using (public.is_member(id));
create policy "members read own memberships" on public.memberships for select to authenticated
using (user_id = (select auth.uid()));
create policy "members read contacts" on public.contacts for select to authenticated
using (public.is_member(organization_id));
create policy "writers create contacts" on public.contacts for insert to authenticated
with check (public.can_write(organization_id));
create policy "writers update contacts" on public.contacts for update to authenticated
using (public.can_write(organization_id)) with check (public.can_write(organization_id));
create policy "members read relationships" on public.contact_relationships for select to authenticated
using (public.is_member(organization_id));
create policy "writers create relationships" on public.contact_relationships for insert to authenticated
with check (public.can_write(organization_id));
create policy "writers update relationships" on public.contact_relationships for update to authenticated
using (public.can_write(organization_id)) with check (public.can_write(organization_id));
create policy "writers delete relationships" on public.contact_relationships for delete to authenticated
using (public.can_write(organization_id));
