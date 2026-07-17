# Arquitetura do Projeto - Pastel da Dalva

Resumo da estrutura montada, o que já está pronto, o que falta implementar
e a ordem recomendada de próximos passos.

## Estrutura de Pastas

```
pastel-da-dalva-site/
├── public/                          # Site público (deploy estático)
│   └── index.html                   # Cardápio, carrinho, checkout 4 passos, WhatsApp/Telegram
├── admin/                           # Painel administrativo
│   ├── login.html
│   ├── dashboard.html
│   ├── pedidos.html
│   ├── cardapio.html
│   ├── cupons.html
│   ├── historico.html
│   ├── config.html
│   ├── css/
│   │   └── admin.css
│   └── js/
│       ├── supabaseClient.js
│       └── auth.js
├── supabase/
│   ├── functions/
│   │   ├── create-payment/index.ts
│   │   ├── webhook-infinitepay/index.ts
│   │   └── README.md
│   └── migrations/
│       └── schema.sql               # products, orders, coupons, settings
├── docs/
│   ├── prompt.md
│   ├── prompt-lovable.md
│   ├── prompt-infinitepay.md
│   └── README.md
├── vercel.json
├── netlify.toml
├── .gitignore
└── ARQUITETURA.md                   # este arquivo
```

## O que já está pronto

- **Site público (`/public/index.html`)**: totalmente funcional, arquivo
  único HTML+CSS+JS vanilla, sem dependências de build.
  - Cardápio completo: 12 pastéis + 15 sabores de pizza (com preços por
    tamanho P/M/G/Família).
  - Modal de montagem de pizza (tamanho, sabores, limite por tamanho,
    cálculo de preço pelo maior valor entre os sabores escolhidos).
  - Carrinho com mini-cart fixo e controle de quantidade.
  - Checkout em 4 passos: itens -> dados do cliente/entrega -> pagamento ->
    confirmação/PIX.
  - Cálculo de taxa de entrega por geolocalização (haversine) com fallback
    por nome de bairro.
  - Envio de pedido formatado via WhatsApp e Telegram.
  - Tela de status do pedido com barra de progresso.
  - Dark mode com toggle e persistência em `localStorage`.
  - Status aberto/fechado automático por horário (10h-22h).
- **Configuração de deploy estático**: `vercel.json` e `netlify.toml`
  apontando para `/public` como raiz de publicação.
- **Documentação**: resumo de requisitos do admin e da integração de
  pagamento, guia de arquitetura e deploy.

## O que falta implementar

### 1. Painel Admin (`/admin`) - esqueleto criado, lógica pendente
- Autenticação real via Supabase Auth (login, logout, guarda de rotas).
- Dashboard: estatísticas do dia em tempo real, toggle loja aberta/fechada
  conectado a `settings`, alerta sonoro de novo pedido.
- Pedidos (KDS): renderização de cards em tempo real via Supabase Realtime,
  fluxo completo de status, timer visual, verificação manual de pagamento,
  impressão de comanda, filtros/busca, cancelamento com devolução de estoque.
- Cardápio: CRUD de pastéis (estoque, ativo/inativo, esgotado automático) e
  pizzas (preços por tamanho, estoque de massa, sabores).
- Cupons: CRUD completo (percentual/fixo, validade, limite de uso).
- Configurações: horário, taxas de entrega, tempo de preparo, contato, senha.
- Histórico/Relatórios: filtros, agregações (faturamento, ticket médio,
  ranking, formas de pagamento, horários de pico), exportação CSV.

### 2. Supabase real - esqueleto de schema criado, ainda não provisionado
- Criar o projeto Supabase (free tier) e aplicar `schema.sql`.
- Definir e testar as políticas de RLS (Row Level Security) por tabela.
- Habilitar Realtime nas tabelas necessárias (`orders`, `settings`).
- Popular `settings` com os valores iniciais (horário, taxas de entrega, contato).
- Conectar `admin/js/supabaseClient.js` com URL e anon key reais.

### 3. Integração InfinitePay - esqueleto de Edge Functions criado, lógica pendente
- Implementar `create-payment`: chamada real à API `/links` da InfinitePay.
- Implementar `webhook-infinitepay`: validação de payload e atualização de `orders`.
- Configurar `redirect_url` e `webhook_url` reais (domínio de produção).
- Ligar o botão "Pagar Online" do checkout público a essas functions.
- Testar o fluxo ponta a ponta em ambiente sandbox da InfinitePay, se disponível.

## Próximos Passos Recomendados (em ordem)

1. **Provisionar o Supabase**: criar projeto free tier, aplicar `schema.sql`,
   criar usuário admin, definir políticas de RLS básicas.
2. **Implementar autenticação do painel admin**: `supabaseClient.js` + `auth.js`
   com login/logout/guarda de rotas funcionais.
3. **Implementar a tela de Pedidos (KDS)**: é o módulo mais crítico do dia a
   dia da lanchonete - CRUD + Realtime + fluxo de status.
4. **Implementar Dashboard**: estatísticas do dia + toggle loja aberta/fechada.
5. **Implementar Cardápio/Estoque**: CRUD de products, refletindo estoque
   real (inclusive impactando disponibilidade no site público, se desejado).
6. **Implementar Cupons e Configurações**: menor prioridade, mas simples.
7. **Implementar Histórico/Relatórios**: depende de já existir volume de
   pedidos reais na tabela `orders`.
8. **Implementar as Edge Functions da InfinitePay**: `create-payment` e
   `webhook-infinitepay`, conectando o botão de pagamento online do site
   público.
9. **Deploy final**: publicar `/public` (Vercel/Netlify/Cloudflare Pages) e
   `/admin` (mesmo domínio ou domínio/subdomínio separado, mantendo
   `noindex` para não aparecer em buscadores).
10. **Testes ponta a ponta**: pedido real no site público -> aparece no KDS
    -> fluxo de status -> pagamento confirmado via webhook (se online) ->
    relatório aparece no histórico.

## Referências

- [`docs/prompt.md`](./docs/prompt.md) - resumo geral do projeto
- [`docs/prompt-lovable.md`](./docs/prompt-lovable.md) - requisitos completos do painel admin
- [`docs/prompt-infinitepay.md`](./docs/prompt-infinitepay.md) - requisitos completos da integração de pagamento
- [`docs/README.md`](./docs/README.md) - como rodar localmente e fazer deploy gratuito
