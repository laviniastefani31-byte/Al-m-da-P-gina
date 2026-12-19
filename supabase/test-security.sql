-- Execute somente no projeto de TESTE vazio após schema.sql.
-- Todo o conjunto é revertido. Não usar contas ou comprovantes reais.
begin;
insert into auth.users(id,email,raw_user_meta_data) values
 ('00000000-0000-4000-8000-000000000001','test-admin@example.invalid','{"name":"ADM Teste"}'),
 ('00000000-0000-4000-8000-000000000002','test-one@example.invalid','{"name":"Integrante A"}'),
 ('00000000-0000-4000-8000-000000000003','test-two@example.invalid','{"name":"Integrante B"}');
update public.profiles set role='admin', access='active' where id='00000000-0000-4000-8000-000000000001';
update public.profiles set access='active' where id in ('00000000-0000-4000-8000-000000000002','00000000-0000-4000-8000-000000000003');
insert into public.birthday_members(member_id) values ('00000000-0000-4000-8000-000000000002'),('00000000-0000-4000-8000-000000000003');
insert into public.birthday_payments(member_id,month,receipt_path) values
 ('00000000-0000-4000-8000-000000000002',date_trunc('month',current_date)::date,'00000000-0000-4000-8000-000000000002/test.pdf'),
 ('00000000-0000-4000-8000-000000000003',date_trunc('month',current_date)::date,'00000000-0000-4000-8000-000000000003/test.pdf');
set local role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000002',true);
do $$ begin
 if club_private.is_admin() then raise exception 'ERRO: integrante virou admin'; end if;
 if (select count(*) from public.birthday_payments)<>1 then raise exception 'ERRO: vazamento dos pagamentos'; end if;
 if exists(select 1 from public.birthday_payments where member_id='00000000-0000-4000-8000-000000000003') then raise exception 'ERRO: viu comprovante alheio'; end if;
 begin
  update public.profiles set role='admin' where id=auth.uid();
  raise exception 'ERRO: promoção indevida';
 exception when insufficient_privilege then null; end;
 begin
  insert into public.events(title,starts_at) values('Evento não autorizado',now());
  raise exception 'ERRO: integrante criou evento';
 exception when insufficient_privilege then null; end;
 begin
  perform public.review_payment('00000000-0000-4000-8000-000000000002',date_trunc('month',current_date)::date,'confirmed','');
  raise exception 'ERRO: integrante confirmou próprio pagamento';
 exception when raise_exception then
  if sqlerrm <> 'Operação não autorizada' then raise; end if;
 end;
end $$;
select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000001',true);
do $$ begin
 if not club_private.is_admin() then raise exception 'ERRO: adm não reconhecida'; end if;
 if (select count(*) from public.birthday_payments)<>2 then raise exception 'ERRO: relatório admin incompleto'; end if;
 perform public.review_payment('00000000-0000-4000-8000-000000000002',date_trunc('month',current_date)::date,'confirmed','');
 if not exists(select 1 from public.birthday_payments where member_id='00000000-0000-4000-8000-000000000002' and status='confirmed') then raise exception 'ERRO: confirmação não persistiu'; end if;
end $$;
reset role;
rollback;
