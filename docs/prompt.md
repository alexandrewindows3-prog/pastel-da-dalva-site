# Prompt Original - Pastel da Dalva (Resumo Geral)

Este arquivo resume o pedido original que originou a arquitetura deste projeto.

## Objetivo

Site de lanchonete (pastéis e pizzas) 100% gratuito para rodar:
- Hospedagem estática gratuita (Vercel / Netlify / Cloudflare Pages) para `/public`
- Backend gratuito via Supabase (free tier): banco de dados, auth, Edge Functions, Realtime
- Painel administrativo completo em `/admin`
- Integração de pagamento automático via InfinitePay

## Escopo

1. **Site público** (`/public/index.html`): cardápio de pastéis e pizzas, carrinho,
   checkout multi-step (4 passos), cálculo de taxa de entrega por geolocalização
   (fórmula haversine) com fallback por nome de bairro, envio de pedido via
   WhatsApp/Telegram. **Implementado e funcional.**

2. **Painel administrativo** (`/admin`): login, dashboard com toggle
   aberto/fechado, gestão de pedidos em tempo real (estilo KDS), gestão de
   cardápio/estoque, cupons, configurações, histórico e relatórios. Ver detalhes
   completos em [`prompt-lovable.md`](./prompt-lovable.md). **Esqueleto criado,
   lógica pendente.**

3. **Pagamento automático InfinitePay**: checkout automático, webhook de
   confirmação, atualização da tabela `orders`. Ver detalhes completos em
   [`prompt-infinitepay.md`](./prompt-infinitepay.md). **Esqueleto criado,
   integração pendente.**

## Documentos relacionados

- [`prompt-lovable.md`](./prompt-lovable.md) - especificação completa do painel admin
- [`prompt-infinitepay.md`](./prompt-infinitepay.md) - especificação completa da integração de pagamento
- [`README.md`](./README.md) - arquitetura, como rodar localmente e como fazer deploy gratuito
- [`../ARQUITETURA.md`](../ARQUITETURA.md) - visão geral da estrutura de pastas e próximos passos
