-- Keep elevated implementations out of API-exposed schema.
alter function public.set_member_access(uuid,text) set schema club_private;
alter function public.set_birthday_access(uuid,boolean) set schema club_private;
alter function public.join_birthdays() set schema club_private;
alter function public.birthday_due(date) set schema club_private;
alter function public.birthday_calendar() set schema club_private;
alter function public.submit_payment(date,text) set schema club_private;
alter function public.review_payment(uuid,date,text,text) set schema club_private;
create function public.set_member_access(target uuid,new_access text) returns void language sql security invoker set search_path='' as $$ select club_private.set_member_access(target,new_access) $$;
create function public.set_birthday_access(target uuid,enabled boolean) returns void language sql security invoker set search_path='' as $$ select club_private.set_birthday_access(target,enabled) $$;
create function public.join_birthdays() returns void language sql security invoker set search_path='' as $$ select club_private.join_birthdays() $$;
create function public.birthday_due(month_start date) returns date language sql stable security invoker set search_path='' as $$ select club_private.birthday_due(month_start) $$;
create function public.birthday_calendar() returns table(member_id uuid,name text,birthday_month smallint,birthday_day smallint) language sql stable security invoker set search_path='' as $$ select * from club_private.birthday_calendar() $$;
create function public.submit_payment(pay_month date,proof text) returns void language sql security invoker set search_path='' as $$ select club_private.submit_payment(pay_month,proof) $$;
create function public.review_payment(target uuid,pay_month date,decision text,note text default '') returns void language sql security invoker set search_path='' as $$ select club_private.review_payment(target,pay_month,decision,note) $$;
do $$ declare f text; begin
 foreach f in array array['set_member_access(uuid,text)','set_birthday_access(uuid,boolean)','join_birthdays()','birthday_due(date)','birthday_calendar()','submit_payment(date,text)','review_payment(uuid,date,text,text)'] loop
 execute 'revoke all on function public.'||f||' from public, anon, authenticated';
 execute 'grant execute on function public.'||f||' to authenticated';
 end loop;
end $$;
