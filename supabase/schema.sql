-- Além da Página: execute uma vez em um NOVO projeto Supabase.
begin;
create schema club_private;
revoke all on schema club_private from public, anon, authenticated;
grant usage on schema club_private to authenticated;
create table public.profiles (
 id uuid primary key references auth.users(id) on delete cascade,
 name text not null check (char_length(name) between 1 and 100),
 bio text not null default '', genres text not null default '', favorites text not null default '',
 birthday_month smallint check (birthday_month between 1 and 12),
 birthday_day smallint check (birthday_day between 1 and 31),
 avatar_path text, joined_at timestamptz not null default now(),
 access text not null default 'pending' check (access in ('pending','active','inactive')),
 role text not null default 'member' check (role in ('member','admin')),
 check ((birthday_month is null) = (birthday_day is null)),
 check (birthday_day is null or birthday_day <= extract(day from (make_date(2000,birthday_month,1) + interval '1 month - 1 day')))
);
create function club_private.is_admin() returns boolean language sql stable security definer set search_path = '' as $$
 select exists(select 1 from public.profiles where id=auth.uid() and role='admin' and access='active')
$$;
create function club_private.is_member() returns boolean language sql stable security definer set search_path = '' as $$
 select exists(select 1 from public.profiles where id=auth.uid() and access='active')
$$;
create function club_private.new_profile() returns trigger language plpgsql security definer set search_path='' as $$
begin
 insert into public.profiles(id,name) values(new.id,coalesce(nullif(left(trim(new.raw_user_meta_data->>'name'),100),''),'Nova integrante'));
 return new;
end $$;
create trigger new_club_profile after insert on auth.users for each row execute function club_private.new_profile();
create table public.wishlist (
 id uuid primary key default gen_random_uuid(), member_id uuid not null references public.profiles on delete cascade default auth.uid(),
 title text not null, author text not null default '', url text not null default '', cover_url text not null default ''
);
create table public.personal_books (
 id uuid primary key default gen_random_uuid(), member_id uuid not null references public.profiles on delete cascade default auth.uid(),
 title text not null, author text not null default '', status text not null default 'reading' check(status in ('reading','finished','want')),
 rating smallint check(rating between 1 and 5), opinion text not null default ''
);
create table public.categories (
 id uuid primary key default gen_random_uuid(), title text not null unique, description text not null default ''
);
create table public.readings (
 id uuid primary key default gen_random_uuid(), title text not null, author text not null default '', publisher text not null default '',
 category_id uuid references public.categories on delete set null, synopsis text not null default '', cover_url text not null default '', start_date date not null, end_date date, meeting_at timestamptz,
 check(end_date is null or end_date >= start_date)
);
create table public.completions (
 member_id uuid not null references public.profiles on delete cascade default auth.uid(), reading_id uuid not null references public.readings on delete cascade,
 liked text not null check(length(trim(liked))>0), opinion text not null check(length(trim(opinion))>0),
 rating smallint not null check(rating between 1 and 5), completed_at timestamptz not null default now(),
 primary key(member_id,reading_id)
);
create table public.events (
 id uuid primary key default gen_random_uuid(), title text not null, description text not null default '', starts_at timestamptz not null,
 ends_at timestamptz, category_id uuid references public.categories on delete set null, location text not null default '', check(ends_at is null or ends_at >= starts_at)
);
create table public.notices (
 id uuid primary key default gen_random_uuid(), title text not null, body text not null, created_at timestamptz not null default now()
);
create table public.badges (
 id uuid primary key default gen_random_uuid(), title text not null, description text not null default '', symbol text not null default '🏅'
);
create table public.member_badges (
 id uuid primary key default gen_random_uuid(), member_id uuid not null references public.profiles on delete cascade,
 badge_id uuid not null references public.badges on delete cascade, awarded_on date not null default current_date,
 reason text not null default '', unique(member_id,badge_id,awarded_on)
);
create table public.memories (
 id uuid primary key default gen_random_uuid(), title text not null, body text not null default '', happened_on date not null, image_url text not null default ''
);
create table public.birthday_members (
 member_id uuid primary key references public.profiles on delete cascade default auth.uid(),
 joined_month date not null default date_trunc('month',now() at time zone 'America/Sao_Paulo')::date,
 active boolean not null default true, ended_month date, check(extract(day from joined_month)=1), check(ended_month is null or extract(day from ended_month)=1)
);
create table public.club_holidays (day date primary key, label text not null);
create table public.birthday_payments (
 member_id uuid not null references public.birthday_members(member_id) on delete cascade,
 month date not null check(extract(day from month)=1), amount numeric(8,2) not null default 10 check(amount=10),
 status text not null default 'submitted' check(status in ('submitted','confirmed','rejected')),
 receipt_path text not null, submitted_at timestamptz not null default now(),
 reviewed_at timestamptz, admin_note text not null default '', primary key(member_id,month)
);
create table public.birthday_gifts (
 id uuid primary key default gen_random_uuid(), member_id uuid not null references public.birthday_members(member_id),
 month date not null check(extract(day from month)=1), book text not null, amount numeric(8,2) not null check(amount between 0 and 50),
 status text not null default 'pending' check(status in ('pending','sent','delivered')), note text not null default ''
);
-- Privileges plus RLS. No member can write role/access/payment approval.
do $$ declare t text; begin
 foreach t in array array['profiles','wishlist','personal_books','categories','readings','completions','events','notices','badges','member_badges','memories','birthday_members','club_holidays','birthday_payments','birthday_gifts'] loop
 execute format('alter table public.%I enable row level security',t);
 execute format('revoke all on table public.%I from anon, authenticated',t);
 execute format('grant select on table public.%I to authenticated',t);
 end loop;
end $$;
grant update(name,bio,genres,favorites,birthday_month,birthday_day,avatar_path) on public.profiles to authenticated;
create policy profile_read on public.profiles for select to authenticated using(id=auth.uid() or club_private.is_admin() or (club_private.is_member() and access='active'));
create policy profile_edit on public.profiles for update to authenticated using(id=auth.uid() or club_private.is_admin()) with check(id=auth.uid() or club_private.is_admin());
create function public.set_member_access(target uuid, new_access text) returns void language plpgsql security definer set search_path='' as $$
begin
 if not club_private.is_admin() or target=auth.uid() or new_access not in ('pending','active','inactive') then raise exception 'Operação não autorizada'; end if;
 update public.profiles set access=new_access where id=target and role='member';
end $$;
revoke all on function public.set_member_access(uuid,text) from public, anon, authenticated;
grant execute on function public.set_member_access(uuid,text) to authenticated;
grant insert,update,delete on public.wishlist,public.completions to authenticated;
create policy wishlist_read on public.wishlist for select to authenticated using(club_private.is_member() and (exists(select 1 from public.profiles p where p.id=member_id and p.access='active') or club_private.is_admin()));
create policy wishlist_insert on public.wishlist for insert to authenticated with check(club_private.is_member() and member_id=auth.uid());
create policy wishlist_update on public.wishlist for update to authenticated using(club_private.is_member() and member_id=auth.uid()) with check(club_private.is_member() and member_id=auth.uid());
create policy wishlist_delete on public.wishlist for delete to authenticated using(club_private.is_member() and member_id=auth.uid());
grant insert,update,delete on public.personal_books to authenticated;
create policy bookshelf_read on public.personal_books for select to authenticated using(club_private.is_member() and (member_id=auth.uid() or club_private.is_admin() or exists(select 1 from public.profiles p where p.id=member_id and p.access='active')));
create policy bookshelf_insert on public.personal_books for insert to authenticated with check(club_private.is_member() and member_id=auth.uid());
create policy bookshelf_update on public.personal_books for update to authenticated using(club_private.is_member() and member_id=auth.uid()) with check(club_private.is_member() and member_id=auth.uid());
create policy bookshelf_delete on public.personal_books for delete to authenticated using(club_private.is_member() and member_id=auth.uid());
create policy completion_read on public.completions for select to authenticated using(club_private.is_admin() or (club_private.is_member() and member_id=auth.uid()));
create policy completion_insert on public.completions for insert to authenticated with check(club_private.is_member() and member_id=auth.uid());
create policy completion_update on public.completions for update to authenticated using(club_private.is_member() and member_id=auth.uid()) with check(club_private.is_member() and member_id=auth.uid());
create policy completion_delete on public.completions for delete to authenticated using(club_private.is_member() and member_id=auth.uid());
do $$ declare t text; begin
 foreach t in array array['categories','readings','events','notices','badges','member_badges','memories','club_holidays'] loop
 execute format('grant insert,update,delete on table public.%I to authenticated',t);
 execute format('create policy member_read on public.%I for select to authenticated using(club_private.is_member())',t);
 execute format('create policy admin_insert on public.%I for insert to authenticated with check(club_private.is_admin())',t);
 execute format('create policy admin_update on public.%I for update to authenticated using(club_private.is_admin()) with check(club_private.is_admin())',t);
 execute format('create policy admin_delete on public.%I for delete to authenticated using(club_private.is_admin())',t);
 end loop;
end $$;
create policy birthday_read on public.birthday_members for select to authenticated using(club_private.is_admin() or (club_private.is_member() and member_id=auth.uid()));
create function public.join_birthdays() returns void language plpgsql security definer set search_path='' as $$
begin
 if not club_private.is_member() then raise exception 'Acesso não autorizado'; end if;
 insert into public.birthday_members(member_id) values(auth.uid()) on conflict(member_id) do nothing;
end $$;
create function public.set_birthday_access(target uuid, enabled boolean) returns void language plpgsql security definer set search_path='' as $$
begin
 if not club_private.is_admin() then raise exception 'Operação não autorizada'; end if;
 update public.birthday_members set active=enabled, ended_month=case when enabled then null else date_trunc('month',now() at time zone 'America/Sao_Paulo')::date end where member_id=target;
end $$;
revoke all on function public.set_birthday_access(uuid,boolean) from public, anon, authenticated;
grant execute on function public.set_birthday_access(uuid,boolean) to authenticated;
create function public.birthday_due(month_start date) returns date language sql stable security definer set search_path='' as $$
 select d::date from generate_series(date_trunc('month',month_start::timestamp),date_trunc('month',month_start::timestamp)+interval '1 month - 1 day',interval '1 day') as g(d)
 where extract(isodow from d) <=5 and not exists(select 1 from public.club_holidays h where h.day=d::date)
 order by d offset 9 limit 1
$$;
create function public.birthday_calendar() returns table(member_id uuid, name text, birthday_month smallint, birthday_day smallint) language sql stable security definer set search_path='' as $$
 select p.id,p.name,p.birthday_month,p.birthday_day from public.profiles p join public.birthday_members b on b.member_id=p.id
 where club_private.is_member() and b.active and p.access='active' and p.birthday_day is not null
$$;
create policy pay_read on public.birthday_payments for select to authenticated using(club_private.is_admin() or (club_private.is_member() and member_id=auth.uid()));
create function public.submit_payment(pay_month date, proof text) returns void language plpgsql security definer set search_path='' as $$
declare current_month date := date_trunc('month',now() at time zone 'America/Sao_Paulo')::date;
begin
 if not club_private.is_member() or pay_month > current_month or extract(day from pay_month)<>1 or proof is null
 or split_part(proof,'/',1)<>auth.uid()::text
 or not exists(select 1 from public.birthday_members where member_id=auth.uid() and active and joined_month<=pay_month)
 or not exists(select 1 from storage.objects where bucket_id='club-receipts' and name=proof) then raise exception 'Comprovante ou mês inválido'; end if;
 insert into public.birthday_payments(member_id,month,receipt_path) values(auth.uid(),pay_month,proof)
 on conflict(member_id,month) do update set receipt_path=excluded.receipt_path,status='submitted',submitted_at=now(),reviewed_at=null,admin_note=''
 where birthday_payments.status='rejected';
 if not found then raise exception 'Pagamento já enviado ou confirmado'; end if;
end $$;
create function public.review_payment(target uuid, pay_month date, decision text, note text default '') returns void language plpgsql security definer set search_path='' as $$
begin
 if not club_private.is_admin() or decision not in ('confirmed','rejected') then raise exception 'Operação não autorizada'; end if;
 update public.birthday_payments set status=decision,reviewed_at=now(),admin_note=coalesce(note,'') where member_id=target and month=pay_month and status='submitted';
 if not found then raise exception 'Pagamento não está pendente'; end if;
end $$;
grant insert,update,delete on public.birthday_gifts to authenticated;
create policy gifts_read on public.birthday_gifts for select to authenticated using(club_private.is_admin() or (club_private.is_member() and member_id=auth.uid()));
create policy gifts_insert on public.birthday_gifts for insert to authenticated with check(club_private.is_admin());
create policy gifts_update on public.birthday_gifts for update to authenticated using(club_private.is_admin()) with check(club_private.is_admin());
create policy gifts_delete on public.birthday_gifts for delete to authenticated using(club_private.is_admin());
-- Private media: owner and admin only for receipts; approved members can see avatars.
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values
 ('club-receipts','club-receipts',false,10485760,array['image/jpeg','image/png','image/webp','application/pdf']),
 ('club-avatars','club-avatars',false,5242880,array['image/jpeg','image/png','image/webp']);
create policy receipt_read on storage.objects for select to authenticated using(bucket_id='club-receipts' and (club_private.is_admin() or (club_private.is_member() and (storage.foldername(name))[1]=auth.uid()::text)));
create policy receipt_insert on storage.objects for insert to authenticated with check(bucket_id='club-receipts' and club_private.is_member() and (storage.foldername(name))[1]=auth.uid()::text and exists(select 1 from public.birthday_members where member_id=auth.uid() and active));
create policy avatar_read on storage.objects for select to authenticated using(bucket_id='club-avatars' and club_private.is_member() and (club_private.is_admin() or exists(select 1 from public.profiles p where p.id::text=(storage.foldername(name))[1] and p.access='active')));
create policy avatar_insert on storage.objects for insert to authenticated with check(bucket_id='club-avatars' and club_private.is_member() and (storage.foldername(name))[1]=auth.uid()::text);
-- Only authenticated users may invoke the narrowly scoped entry points.
do $$ declare f text; begin
 foreach f in array array['join_birthdays()','birthday_due(date)','birthday_calendar()','submit_payment(date,text)','review_payment(uuid,date,text,text)'] loop
 execute 'revoke all on function public.'||f||' from public, anon, authenticated';
 execute 'grant execute on function public.'||f||' to authenticated';
 end loop;
end $$;
revoke all on all functions in schema club_private from public, anon, authenticated;
grant execute on function club_private.is_admin(), club_private.is_member() to authenticated;
commit;
-- First admin: after confirming YOUR account, execute manually in SQL editor,
-- using the exact verified UUID from Authentication > Users:
-- update public.profiles set role='admin', access='active' where id='YOUR_VERIFIED_UUID';
