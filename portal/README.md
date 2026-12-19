# Além da Página — Portal de integrantes

Projeto novo, isolado em `portal/` para preservar a versão publicada. Reutiliza a Aura e o selo oficial de `assets/images/`. Não importa a base antiga, planilhas ou dados pessoais. A prévia tem apenas um perfil fictício e registros em memória; desaparecem ao recarregar.

## Rodar a prévia

Na raiz do repositório, execute `python -m http.server 8099`. Abra:
- `http://localhost:8099/portal/` (tela de preparação);
- `http://localhost:8099/portal/?preview=admin` (ADM);
- `http://localhost:8099/portal/?preview=member` (integrante).

Não insira dados reais na prévia. Não é um login real.

## Ativar em um projeto de testes do Supabase
1. Crie um projeto **novo**, sem dados reais, com email/password habilitado e confirmação de e-mail. Configure SMTP e URLs de redirecionamento conforme necessário para envio/recuperação de senha.
2. Execute `supabase/schema.sql` no SQL Editor a partir de um banco vazio. O script cria tabelas, gatilho de perfil, funções, RLS, permissões e dois buckets privados. Não execute em um projeto existente sem revisar migrações.
3. Configure `portal/config.js` com a URL e a chave **publishable** do projeto, nunca a chave secreta ou service_role. O SDK v2 é carregado via CDN somente no modo real. Configure a URL do portal como redirecionamento permitido no Auth.
4. Cadastre e confirme a conta da proprietária (Lavínia). Em Authentication > Users, confira o UUID da conta. Execute no SQL Editor, substituindo o UUID verificado: 
   `update public.profiles set role='admin', access='active' where id='UUID_VERIFICADO';`
   Não compartilhe a senha ou chave de serviço. A promoção inicial é feita uma única vez fora do aplicativo.
5. Use duas contas fictícias de integrantes e uma conta ADM para validar o isolamento. Execute também `supabase/test-security.sql` apenas no projeto de teste. O layout e fluxos dependem da validação em navegador real.
6. Cadastre os feriados nacionais, estaduais e municipais aplicáveis no painel ADM. O 10º dia útil desconta sábados, domingos e feriados cadastrados; não presume automaticamente o município de cada integrante.
7. Só depois da aprovação da proprietária, decida a URL final e publique as alterações. Não substitua o site atual antes disso.

## Funcionalidades
- Autenticação via Supabase, solicitação de cadastro, recuperação de senha, aprovação e desativação de integrantes. Registros privados só são acessíveis com as políticas do banco.
- Perfil, foto privada, biografia, aniversário (dia/mês), gêneros e favoritos, wishlist e estante de leitura.
- Administração de leituras coletivas, eventos, avisos, categorias, insígnias, conquistas e memórias.
- Calendário mensal com eventos, início e encontros de LC, aniversários do grupo.
- Avaliação de LC obrigatória para marcar como concluída, nota de 1–5, relatório e CSV da ADM.
- Grupo opcional de aniversários: R$ 10/mês a partir da entrada, envio/rejeição/confirmação de comprovantes, relatório privado por mês, presentes de até R$ 50. Sem caixinha pública.
- A desativação mantém o histórico de cobranças até o mês de saída; a reativação retoma a participação antiga (a regra para eventual intervalo sem contribuição deve ser definida antes de usar esse fluxo real).
- Cadastro de feriados e dias úteis. Comprovantes privados, sem link público permanente.

## Testes
`node --test tests/core.test.mjs` e `node --test tests/flows.test.mjs`, depois `PREVIEW_ROLE=member node --test tests/flows.test.mjs`. Testes locais de regras e manipuladores de tela usam dados simulados, não certificam segurança do Supabase. Para teste visual: instale o Playwright Python e o Chromium, rode o servidor HTTP e `python tests/smoke.py` (opcionalmente defina `CHROMIUM_PATH`).
O ambiente de desenvolvimento não dispunha de um binário Chromium funcional nem de servidor PostgreSQL; o teste de navegador e os testes SQL precisam ser executados antes do lançamento real.

## Privacidade e lançamento
A versão antiga contém arquivos de dados históricos no repositório público, inclusive uma planilha de respostas. A nova interface não os usa, mas adicionar um portal não torna esses arquivos privados. Antes de publicar a nova versão no lugar da antiga, revisar quais arquivos e histórico do Git devem ser removidos ou mantidos em repositório privado, com consentimento da proprietária. Não armazenar comprovantes ou dados de cadastro no Git. Não mesclar/publicar enquanto as verificações de autorização não passarem.
