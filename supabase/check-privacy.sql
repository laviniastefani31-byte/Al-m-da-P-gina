begin;
do $$ declare u uuid; begin select id into u from public.profiles where role='member' and access='active' limit 1;
if u is null then raise exception 'sem integrante'; end if;
perform set_config('request.jwt.claim.sub',u::text,true);
insert into public.preferences select id,'11900000000','no' from public.profiles where role='admin';end $$;
set local role authenticated;
select club_private.is_member() as active,not club_private.is_admin() as ordinary,not exists(select from public.preferences) as phone_private,not exists(select from public.birthday_payments where member_id<>auth.uid()) as payments_private,not has_column_privilege('public.profiles','role','UPDATE') as protected_role;
rollback;
