# MAISON DOUCE — site + painel administrativo

Site estático (HTML/CSS/JS, GSAP) com painel em **`/admin`** usando **Supabase** (login, banco de dados e armazenamento de imagens). Sem build: é só publicar a pasta na Vercel.

## O que há no pacote

| Arquivo | Para quê |
|---|---|
| `index.html` | Site público (design e animações preservados). Lê tudo do Supabase e usa os padrões do código se o Supabase estiver fora do ar. |
| `admin/index.html` | Painel administrativo completo (rota `/admin`). |
| `site-defaults.js` | Textos, cores, produtos e fontes **padrão**. Usado pelo site e pelo painel. |
| `supabase-config.js` | URL e chave **anon** do seu projeto (pública por natureza). |
| `supabase/schema.sql` | Tabelas, políticas RLS e bucket de imagens. |
| `vercel.json` | Rota `/admin` e cabeçalhos (noindex, sem cache). |

Mantenha na raiz as imagens que você já tem: `etapa1.png`…`etapa4.png` e `01.png`…`08.png`.

## Passo a passo

### 1. Criar o projeto no Supabase
Crie um projeto em supabase.com (plano gratuito serve).

### 2. Criar as tabelas e as regras de segurança
**SQL Editor → New query →** cole todo o `supabase/schema.sql` → **Run**. Pode rodar de novo sem problema.

### 3. Criar seu usuário administrador
1. **Authentication → Users → Add user → Create new user**: informe e-mail e senha (marque *Auto Confirm User*).
2. **Authentication → Sign In / Providers → Email**: **desative “Allow new users to sign up”**, para ninguém conseguir criar conta por conta própria.
3. No **SQL Editor**, autorize esse usuário como admin (troque o e-mail):
```sql
insert into public.admins (user_id, email)
select id, email from auth.users where email = 'SEU-EMAIL@exemplo.com'
on conflict (user_id) do nothing;
```
Só quem está na tabela `admins` consegue salvar qualquer coisa. Ter uma conta no Supabase não basta.

### 4. Conectar o site ao Supabase
Em **Project Settings → API**, copie a **Project URL** e a chave **anon public** e cole em `supabase-config.js`.

> ⚠️ Use somente a chave **anon**. A chave **service_role** nunca deve aparecer em nenhum arquivo do site.

### 5. Publicar na Vercel
Suba a pasta inteira (GitHub → importar na Vercel, ou `vercel --prod`). Framework: **Other**, sem build command, diretório de saída vazio/raiz.

### 6. Primeiro acesso
Abra `https://SEU-SITE.vercel.app/admin`, entre e, no Dashboard, clique em **Importar conteúdo atual**. Isso copia os 5 sabores e as 5 avaliações para o banco, e a partir daí você os edita pelo painel.

## O que cada área do painel faz

- **Dashboard**: contagens, últimas alterações, atalhos.
- **Personalização**: 7 cores, 3 fontes, estilo de botão, prévia ao vivo.
- **Fotos**: imagem principal da home, 4 etapas do bolo, 8 ângulos do 360°, 6 da galeria, mais a biblioteca de arquivos (enviar, copiar link, excluir).
- **Banners**: ilimitados, com imagem, título, subtítulo, botão/link, posição (início, meio ou final), ativar/desativar, reordenar e excluir.
- **Produtos**: nome, preço, descrição, foto, cores do bolo ilustrado, ativar/desativar, reordenar.
- **Avaliações**: nome, foto opcional, texto, estrelas, ativar/desativar, reordenar.
- **Textos**: todos os textos do site (busca incluída). Use `*palavra*` para itálico dourado. “Restaurar padrão” por campo.
- **Contatos** e **Localização**: WhatsApp, Instagram, e-mail, telefone, horário, redes extras, endereço completo, links de mapa e rota (com gerador automático).

Toda edição tem **Salvar**/**Cancelar**, indicador “Salvando… / Salvo”, avisos de sucesso/erro e confirmação antes de excluir. O botão **Pré-visualizar** abre o site real ao lado do painel; cores, textos e contatos aparecem ao vivo, antes de salvar.

## Segurança (resumo)

- Visitantes só **leem** conteúdo público (itens ativos). Nenhuma política permite que eles escrevam.
- Escrita em tabelas e no Storage exige login **e** estar em `admins` (função `is_admin()` com RLS).
- O bucket `site-images` aceita apenas JPG/PNG/WEBP/GIF/AVIF, até 8 MB.
- A página `/admin` em si é pública (é um arquivo estático e mostra só a tela de login). Quem protege os dados é o Supabase, não o ocultamento da rota.
- Links vindos do painel só são aceitos se forem `http(s)://`, e todo texto é escapado antes de ir para a página.

## Observações

- Alterações aparecem no site público na próxima vez que ele for aberto/recarregado (não há atualização em tempo real para visitantes que já estão com a página aberta).
- Se todos os produtos ficarem inativos, o site volta a exibir os sabores padrão para não ficar vazio.
- Esqueceu a senha? Redefina em **Authentication → Users** no Supabase.

## Menu de bolos

A seção `#cardapio` (`catalogo.js`) mostra os **produtos ativos** do painel, na ordem definida lá. Textos e mensagem do WhatsApp: **Textos → Menu de bolos**. Publique `catalogo.js` junto com `index.html` e `site-defaults.js`.

## Refinamento editorial (v2)

Nenhum arquivo novo e nenhuma dependência nova: tudo está nos mesmos arquivos de antes (`index.html`, `catalogo.js`, `site-defaults.js`, `admin/index.html`). Publique todos juntos.

- **Hero**: composição editorial com moldura em arco, selo circular, legenda do bolo selecionado, parallax suave (rolagem e mouse) e entrada em sequência. Novos textos editáveis em **Textos → Página inicial**: *Link secundário* e *Selo circular*.
- **Galeria**: grade assimétrica; cada foto usa a própria proporção (dentro de limites) para não cortar o produto; clique abre em tela cheia com setas, miniaturas, teclado (← → Esc) e deslize no celular.
- **Enquadramento por foto**: em **Fotos → Galeria**, cada imagem enviada ganha controles *Horizontal* e *Vertical*. Ficam salvos na chave `gallery` de `site_settings` (não precisa rodar SQL novo).
- **Avaliações**: carrossel com rolagem fluida (arrastar no celular, setas e barra de progresso no desktop).
- **Cardápio**: cards com foto maior, preço em linha pontilhada, hover com profundidade e botão que respeita o estilo de botão escolhido no painel.
- **Movimento**: respeita `prefers-reduced-motion`; botões magnéticos e spotlight só em dispositivos com mouse.
- Correção: o menu mobile agora fecha pelo próprio botão (antes só fechava ao tocar em um link).
