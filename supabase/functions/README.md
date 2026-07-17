# Supabase Functions - README

Este diretório contém as Edge Functions do projeto Pastel da Dalva.

## Estrutura

```
supabase/
  functions/
    create-payment/index.ts       # cria link de pagamento na InfinitePay
    webhook-infinitepay/index.ts  # recebe confirmação de pagamento
  migrations/
    schema.sql                    # tabelas: products, orders, coupons, settings
```

## Status atual

Ambas as functions estão em formato **esqueleto** (placeholders com TODO
detalhado nos comentários). Elas ainda não fazem chamadas reais à API da
InfinitePay nem ao Supabase - isso será implementado em uma etapa futura.

## Como rodar localmente (quando a Supabase CLI estiver instalada)

```bash
supabase login
supabase link --project-ref <seu-project-ref>
supabase functions serve create-payment
supabase functions serve webhook-infinitepay
```

## Como fazer deploy (Supabase free tier)

```bash
supabase functions deploy create-payment
supabase functions deploy webhook-infinitepay
supabase secrets set INFINITEPAY_HANDLE=alexandre-tech
```

## Aplicar o schema

No SQL Editor do painel Supabase, cole o conteúdo de `migrations/schema.sql`
e execute. Ou, usando a CLI:

```bash
supabase db push
```
