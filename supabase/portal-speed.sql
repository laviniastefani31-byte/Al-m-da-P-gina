-- Apply after portal-upgrade.sql. Retain existing media and reactions.
alter policy avatar_read on storage.objects using (bucket_id='club-avatars' and club_private.is_member() and exists(select 1 from public.profiles p where p.id::text=(storage.foldername(objects.name))[1] and p.avatar_path=objects.name and p.access='active'));
alter table public.events add column cover_url text not null default '', add column prize text not null default '';
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
 values ('club-covers','club-covers',false,2097152,array['image/jpeg','image/webp','image/png']);
create policy cover_insert on storage.objects for insert to authenticated
 with check(bucket_id='club-covers' and club_private.is_admin() and (storage.foldername(name))[1]=auth.uid()::text);
create policy cover_read on storage.objects for select to authenticated
 using(bucket_id='club-covers' and club_private.is_member());
-- A small response for the entire home view, under the caller's existing policies.
create function public.portal_home() returns jsonb language sql stable security invoker set search_path='' as $$
 with clock as (select (now() at time zone 'America/Sao_Paulo')::date as d)
 select jsonb_build_object(
 'readings',(select count(*) from public.readings),
 'completed',(select count(*) from public.completions where member_id=auth.uid()),
 'badges',(select count(*) from public.member_badges where member_id=auth.uid()),
 'notices',coalesce((select jsonb_agg(jsonb_build_object('title',title,'body',body) order by created_at desc) from public.notices),'[]'::jsonb),
 'events',coalesce((select jsonb_agg(jsonb_build_object('id',id,'title',title,'starts_at',starts_at,'cover_url',cover_url) order by starts_at)
 from public.events where starts_at >= (d::timestamp at time zone 'America/Sao_Paulo')
 and starts_at < ((date_trunc('month',d::timestamp)+interval '1 month') at time zone 'America/Sao_Paulo') and coalesce(ends_at,starts_at)>=now()),'[]'::jsonb),
 'people',coalesce((select jsonb_agg(jsonb_build_object('name',name,'birthday_day',birthday_day,'birthday_month',birthday_month,'club_since',club_since,'avatar_path',avatar_path))
 from public.profiles where access='active' and ((birthday_month=extract(month from d) and birthday_day=extract(day from d)) or (extract(month from club_since)=extract(month from d) and extract(year from club_since)<extract(year from d)))),'[]'::jsonb)
 ) from clock where club_private.is_member()
$$;
revoke all on function public.portal_home() from public,anon;
grant execute on function public.portal_home() to authenticated;
