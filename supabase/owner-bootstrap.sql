-- Configure an exact verified owner email privately, never in Git.
create table club_private.owner_bootstrap (
 singleton boolean primary key default true check(singleton),
 email text not null check(email=lower(trim(email))),
 claimed_by uuid unique,
 claimed_at timestamptz
);
alter table club_private.owner_bootstrap enable row level security;
revoke all on club_private.owner_bootstrap from public,anon,authenticated;
create function club_private.activate_verified_owner() returns trigger language plpgsql security definer set search_path='' as $$
begin
 if new.email_confirmed_at is not null and new.email is not null then
   update club_private.owner_bootstrap set claimed_by=new.id,claimed_at=now()
   where singleton and claimed_by is null and email=lower(trim(new.email));
   if found then
     update public.profiles set role='admin',access='active' where id=new.id;
     if not found then raise exception 'Perfil inicial não encontrado'; end if;
   end if;
 end if;
 return new;
end $$;
revoke all on function club_private.activate_verified_owner() from public,anon,authenticated;
-- Trigger name sorts after new_club_profile on insert.
create trigger zz_activate_verified_owner after insert or update of email_confirmed_at,email on auth.users for each row execute function club_private.activate_verified_owner();
