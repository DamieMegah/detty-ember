-- Enable Authentication > Providers > Anonymous sign-ins first.
create table rooms(code text primary key,relation text not null,mode text default 'in',level int default 2,seed int not null,draw int default 0,
 kind text,performer int default 0,stopped bool default false,created_at timestamptz default now());
create table players(id uuid primary key default gen_random_uuid(),room text references rooms(code) on delete cascade,
 user_id uuid not null default auth.uid(),seat int not null check(seat in(0,1)),name text not null,gender text not null,
 max_level int default 2,unique(room,seat),unique(room,user_id));
create table push_subs(user_id uuid primary key default auth.uid(),sub jsonb not null);
alter table rooms enable row level security;alter table players enable row level security;alter table push_subs enable row level security;
create policy r_sel on rooms for select to authenticated using(true);
create policy r_ins on rooms for insert to authenticated with check(true);
create policy r_upd on rooms for update to authenticated using(exists(select 1 from players p where p.room=code and p.user_id=auth.uid()));
create policy p_sel on players for select to authenticated using(true);
create policy p_ins on players for insert to authenticated with check(user_id=auth.uid());
create policy p_upd on players for update to authenticated using(user_id=auth.uid());
create policy s_all on push_subs for all to authenticated using(user_id=auth.uid()) with check(user_id=auth.uid());
alter publication supabase_realtime add table rooms,players;
-- Already created the tables? Run: alter table rooms add column mode text default 'in';
