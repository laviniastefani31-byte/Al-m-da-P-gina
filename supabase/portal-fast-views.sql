-- Login and home arrive together. Never accept another user's ID for preferences.
create function public.portal_start() returns jsonb language sql stable security invoker set search_path='' as $$
 select jsonb_build_object('profile',to_jsonb(p),
 'preferences',(select to_jsonb(s) from public.preferences s where s.member_id=auth.uid()),
 'home',case when p.access='active' then public.portal_home() end)
 from public.profiles p where p.id=auth.uid()
$$;
create index if not exists registrations_event_idx on public.registrations(event_id);
create function public.portal_event(event_key uuid) returns jsonb language sql stable security invoker set search_path='' as $$
 select jsonb_build_object('event',to_jsonb(e),
 'mine',exists(select from public.registrations r where r.event_id=e.id and r.member_id=auth.uid()),
 'names',case when club_private.is_admin() then
 coalesce((select jsonb_agg(p.name order by lower(p.name),p.id)
 from public.registrations r join public.profiles p on p.id=r.member_id where r.event_id=e.id),'[]'::jsonb) end)
 from public.events e where e.id=event_key and club_private.is_member()
$$;
revoke all on function public.portal_start(),public.portal_event(uuid) from public,anon;
grant execute on function public.portal_start(),public.portal_event(uuid) to authenticated;
-- A single member's reading lists, with no payment, phone or registration fields.
create function public.portal_profile(person_key uuid) returns jsonb language sql stable security invoker set search_path='' as $$
 select jsonb_build_object('profile',to_jsonb(p),
 'wishes',coalesce((select jsonb_agg(w) from public.wishlist w where w.member_id=p.id),'[]'::jsonb),
 'shelf',coalesce((select jsonb_agg(b) from public.personal_books b where b.member_id=p.id),'[]'::jsonb),
 'badges',coalesce((select jsonb_agg(a) from public.member_badges b join public.badges a on a.id=b.badge_id where b.member_id=p.id),'[]'::jsonb),
 'books',coalesce((select jsonb_agg(jsonb_build_object('id',r.id,'title',r.title,'author',r.author))
 from public.club_activity() c join public.readings r on r.id=c.reading_id where c.reader=p.id),'[]'::jsonb))
 from public.profiles p where p.id=person_key and p.access='active' and club_private.is_member()
$$;
revoke all on function public.portal_profile(uuid) from public,anon;
grant execute on function public.portal_profile(uuid) to authenticated;
