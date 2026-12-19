begin;
alter table public.profiles add column club_since date, add column amazon_url text default '', add column display_title text default 'Integrante', add column card_no int unique;
grant update(club_since,amazon_url) on public.profiles to authenticated;
alter table public.personal_books add column pages int check(pages>0);
create sequence club_private.cards start 3;
do $$ begin
 if (select count(*) from public.profiles where role='admin')<>1 then raise exception 'Verificar proprietária'; end if;
 update public.profiles set card_no=1,display_title='Criadora do clube' where role='admin';
end $$;
create function club_private.assign_card() returns trigger language plpgsql security definer set search_path='' as $$
begin
 if new.access='active' and new.card_no is null then new.card_no=nextval('club_private.cards'); end if;
 return new;
end $$;
create trigger assign_card before insert or update of access on public.profiles for each row execute function club_private.assign_card();
update public.profiles set access=access where access='active' and card_no is null;
create function club_private.title_for(person uuid,label text,num int) returns void language plpgsql security definer set search_path='' as $$
begin
 if not club_private.is_admin() or label not in ('Integrante','ADM') or num not between 2 and 999999 then raise exception 'Dados inválidos'; end if;
 update public.profiles set display_title=label,card_no=num where id=person and role='member' and (num=2 or num=card_no);
 if not found then raise exception 'Número reservado'; end if;
end $$;
create function public.title_for(person uuid,label text,num int) returns void language sql set search_path='' as $$ select club_private.title_for(person,label,num) $$;
create table public.preferences(member_id uuid primary key references public.profiles on delete cascade,phone text not null check(phone ~ '^[0-9]{10,13}$'),choice text not null check(choice in ('yes','no')));
create table public.registrations(member_id uuid references public.profiles on delete cascade,event_id uuid references public.events on delete cascade,primary key(member_id,event_id));
create table public.reactions(id uuid unique default gen_random_uuid(),member_id uuid references public.profiles on delete cascade, reader uuid,reading_id uuid,body text not null check(length(body)<=500),primary key(member_id,reader,reading_id,body),foreign key(reader,reading_id) references public.completions on delete cascade);
do $$ declare t text; begin foreach t in array array['preferences','registrations','reactions'] loop
 execute format('alter table public.%I enable row level security',t);
 execute format('revoke all on public.%I from anon,authenticated',t);
 execute format('grant select,insert,update,delete on public.%I to authenticated',t);
 execute format('create policy own on public.%I for all to authenticated using(club_private.is_member() and member_id=auth.uid()) with check(club_private.is_member() and member_id=auth.uid())',t);
 execute format('create policy management on public.%I for select to authenticated using(club_private.is_admin())',t);
end loop; end $$;
create policy reactions_read on public.reactions for select to authenticated using(club_private.is_member());
create policy moderation on public.reactions for delete to authenticated using(club_private.is_admin());
create function club_private.club_activity() returns table(reader uuid,reading_id uuid) language sql stable security definer set search_path='' as $$
select c.member_id,c.reading_id from public.completions c join public.profiles p on p.id=c.member_id where p.access='active' and club_private.is_member() $$;
create function public.club_activity() returns table(reader uuid,reading_id uuid) language sql stable set search_path='' as $$ select * from club_private.club_activity() $$;
create function club_private.shipments() returns table(person uuid,period date,state text) language sql stable security definer set search_path='' as $$
select member_id,month,status from public.birthday_gifts where month>='2027-01-01' and club_private.is_member() and exists(select from public.birthday_members where member_id=auth.uid() and active and joined_month>='2027-01-01') $$;
create function public.shipments() returns table(person uuid,period date,state text) language sql stable set search_path='' as $$ select * from club_private.shipments() $$;
do $$ declare f text; s text; begin foreach s in array array['public','club_private'] loop foreach f in array array['club_activity()','shipments()','title_for(uuid,text,int)'] loop
 execute 'revoke execute on function '||s||'.'||f||' from public,anon';
 execute 'grant execute on function '||s||'.'||f||' to authenticated';
end loop; end loop; end $$;
create or replace function club_private.join_birthdays() returns void language plpgsql security definer set search_path='' as $$
declare d date=(now() at time zone 'America/Sao_Paulo')::date;
begin
 if not club_private.is_member() or d>date '2027-01-15' or d<date '2026-12-01' then raise exception 'Inscrições encerradas'; end if;
 insert into public.birthday_members(member_id,joined_month) values(auth.uid(),'2027-01-01') on conflict(member_id) do update set joined_month='2027-01-01',active=true,ended_month=null where birthday_members.joined_month<'2027-01-01';
end $$;
create unique index unique_new_proof on public.birthday_payments(receipt_path) where month>='2027-01-01';
create or replace function club_private.submit_payment(pay_month date, proof text) returns void language plpgsql security definer set search_path='' as $$
declare current_month date := date_trunc('month',now() at time zone 'America/Sao_Paulo')::date;
begin
 if not club_private.is_member() or pay_month < date '2027-01-01' or extract(day from pay_month)<>1 or proof is null
 or split_part(proof,'/',1)<>auth.uid()::text
 or not exists(select 1 from public.birthday_members where member_id=auth.uid() and active and joined_month>=date '2027-01-01' and joined_month<=pay_month)
 or not exists(select 1 from storage.objects where bucket_id='club-receipts' and name=proof) then raise exception 'Comprovante ou mês inválido'; end if;
 insert into public.birthday_payments(member_id,month,receipt_path) values(auth.uid(),pay_month,proof)
 on conflict(member_id,month) do update set receipt_path=excluded.receipt_path,status='submitted',submitted_at=now(),reviewed_at=null,admin_note=''
 where birthday_payments.status='rejected';
 if not found then raise exception 'Pagamento já enviado ou confirmado'; end if;
end $$;

create table public.applications(id uuid primary key default gen_random_uuid(),kind text not null check(kind in ('Clube','Parceria')),name text not null check(length(name) between 1 and 100),email text not null check(length(email) between 4 and 254),message text not null check(length(message) between 1 and 2000),created_at timestamptz default now());
alter table public.applications enable row level security;
revoke all on public.applications from anon,authenticated;
grant insert(kind,name,email,message) on public.applications to anon,authenticated;
grant select on public.applications to authenticated;
create policy apply on public.applications for insert to anon,authenticated with check(true);
create policy review on public.applications for select to authenticated using(club_private.is_admin());

commit;
