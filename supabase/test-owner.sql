begin;
insert into club_private.owner_bootstrap(email) values('owner-test@example.invalid');
insert into auth.users(id,email,raw_user_meta_data) values('00000000-0000-4000-8000-000000000009','owner-test@example.invalid','{"name":"Proprietária teste"}');
do $$ begin
 if exists(select 1 from public.profiles where id='00000000-0000-4000-8000-000000000009' and role='admin') then raise exception 'Conta sem confirmação promovida'; end if;
 if exists(select 1 from pg_proc p join pg_namespace n on p.pronamespace=n.oid where n.nspname='public' and p.prosecdef and has_function_privilege('anon',p.oid,'execute')) then raise exception 'RPC privilegiada acessível a anônimo'; end if;
end $$;
update auth.users set email_confirmed_at=now() where id='00000000-0000-4000-8000-000000000009';
do $$ begin
 if not exists(select 1 from public.profiles where id='00000000-0000-4000-8000-000000000009' and role='admin' and access='active') then raise exception 'Proprietária verificada não ativada'; end if;
 if not exists(select 1 from club_private.owner_bootstrap where claimed_by='00000000-0000-4000-8000-000000000009') then raise exception 'Reserva não consumida'; end if;
 if has_table_privilege('authenticated','club_private.owner_bootstrap','select') or has_table_privilege('anon','club_private.owner_bootstrap','select') then raise exception 'Reserva exposta'; end if;
end $$;
rollback;
