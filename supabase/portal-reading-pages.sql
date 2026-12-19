alter table public.readings add column pages integer check (pages>0);
create or replace function public.portal_profile(person_key uuid) returns jsonb language sql stable security invoker set search_path='' as $$
 select jsonb_build_object('profile',to_jsonb(p),
 'wishes',coalesce((select jsonb_agg(w) from public.wishlist w where w.member_id=p.id),'[]'::jsonb),
 'shelf',coalesce((select jsonb_agg(b) from public.personal_books b where b.member_id=p.id),'[]'::jsonb),
 'badges',coalesce((select jsonb_agg(a) from public.member_badges b join public.badges a on a.id=b.badge_id where b.member_id=p.id),'[]'::jsonb),
 'books',coalesce((select jsonb_agg(jsonb_build_object('id',r.id,'title',r.title,'author',r.author,'pages',r.pages))
 from public.club_activity() c join public.readings r on r.id=c.reading_id where c.reader=p.id),'[]'::jsonb))
 from public.profiles p where p.id=person_key and p.access='active' and club_private.is_member()
$$;
revoke all on function public.portal_profile(uuid) from public,anon;
grant execute on function public.portal_profile(uuid) to authenticated;
