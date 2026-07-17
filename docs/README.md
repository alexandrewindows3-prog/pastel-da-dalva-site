# Pastel da Dalva - Site + Painel Admin

Projeto full-stack 100% gratuito para a lanchonete Pastel da Dalva
(pastéis e pizzas): site público estático + painel administrativo +
backend serverless via Supabase.

## Arquitetura

```
pastel-da-dalva-site/
├── public/              # Site público (deploy estático - Vercel/Netlify/Cloudflare Pages)
│   └── index.html       # Cardápio, carrinho, checkout, WhatsApp/Telegram (PRONTO)
├── admin/                # Painel administrativo (esqueleto)
│   ├── login.html
│   ├── dashboard.html
│   ├── pedidos.html
│   ├── cardapio.html
│   ├── cupons.html
│   ├── historico.html
│   ├── config.html
│   ├── css/admin.css
│   └── js/{supabaseClient.js, auth.js}
├── supabase/
│   ├── functions/
│   │   ├── create-payment/index.ts       # Edge Function (esqueleto)
│   │   └── webhook-infinitepay/index.ts  # Edge Function (esqueleto)
│   └── migrations/schema.sql             # Tabelas: products, orders, coupons, settings
├── docs/
│   ├── prompt.md               # Resumo geral do projeto
│   ├── prompt-lovable.md       # Especificação completa do painel admin
│   ├── prompt-infinitepay.md   # Especificação completa da integração de pagamento
│   └── README.md               # Este arquivo
├── vercel.json          # Config de deploy (raiz de publicação = /public)
├── netlify.toml         # Config alternativa de deploy (Netlify)
├── .gitignore
└── ARQUITETURA.md       # Visão geral, o que está pronto, o que falta
```

## Stack

- **Frontend público**: HTML5 + CSS3 + JS vanilla (sem build, sem frameworks)
- **Painel admin**: HTML5 + CSS3 + JS vanilla + Supabase JS SDK (via CDN)
- **Backend**: Supabase (Postgres + Auth + Realtime + Edge Functions), free tier
- **Pagamento**: InfinitePay (checkout automático + webhook)
- **Hospedagem**: Vercel, Netlify ou Cloudflare Pages (qualquer um, gratuito)

## Como rodar localmente

O site público não precisa de build. Basta abrir o arquivo diretamente ou
servir a pasta `public/` com qualquer servidor estático:

```bash
# Opção 1: abrir direto no navegador
public/index.html

# Opção 2: servir com Python (qualquer SO com Python instalado)
cd public
python -m http.server 5500
# acessar http://localhost:5500

# Opção 3: servir com Node (npx, sem instalar nada globalmente)
npx serve public
```

O painel `/admin` também pode ser aberto da mesma forma, mas só terá
funcionalidade real depois que:
1. As credenciais do Supabase forem preenchidas em `admin/js/supabaseClient.js`.
2. O SDK `@supabase/supabase-js` for incluído via CDN nas páginas HTML.

## Como fazer deploy gratuito

### 1. Supabase (backend)

1. Crie uma conta em [supabase.com](https://supabase.com) e um novo projeto (free tier).
2. Vá em **SQL Editor** e execute o conteúdo de `supabase/migrations/schema.sql`.
3. Vá em **Authentication > Users** e crie o usuário admin (email + senha).
4. Copie a **Project URL** e a **anon public key** em **Settings > API**.
5. Cole esses valores em `admin/js/supabaseClient.js`.
6. (Quando as Edge Functions forem implementadas) instale a Supabase CLI e rode:
   ```bash
   supabase login
   supabase link --project-ref <seu-project-ref>
   supabase functions deploy create-payment
   supabase functions deploy webhook-infinitepay
   ```

### 2. Vercel (site público)

1. Crie uma conta em [vercel.com](https://vercel.com) e conecte o repositório Git.
2. Ao importar o projeto, configure:
   - **Root Directory**: deixe em branco (raiz do repo)
   - O arquivo `vercel.json` já aponta a saída para `public/`
3. Deploy automático a cada push.

### 3. Netlify (alternativa)

1. Crie uma conta em [netlify.com](https://netlify.com) e conecte o repositório Git.
2. O arquivo `netlify.toml` já configura `publish = "public"`.
3. Deploy automático a cada push.

### 4. Cloudflare Pages (alternativa)

1. Crie um projeto em [pages.cloudflare.com](https://pages.cloudflare.com).
2. Configure **Build output directory** = `public`.
3. Nenhum build command é necessário (site estático puro).

## Painel admin em produção

Para publicar `/admin` junto com o site, você pode:
- Adicionar `/admin` como parte do mesmo deploy (ajustando `vercel.json`/`netlify.toml`
  para servir ambas as pastas), ou
- Fazer o deploy de `/admin` como um segundo projeto/site separado (recomendado
  para manter o painel fora dos motores de busca; já incluímos
  `<meta name="robots" content="noindex, nofollow">` em todas as páginas admin).

## Próximos passos

Ver [`../ARQUITETURA.md`](../ARQUITETURA.md) para a lista completa e ordenada
do que falta implementar.
