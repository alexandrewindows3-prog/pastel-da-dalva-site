# Requisitos de Integração de Pagamento - InfinitePay

> Este documento resume os requisitos completos da integração automática de
> pagamento via InfinitePay, usado como referência para implementação das
> Edge Functions em `/supabase/functions`.

## Handle

```
alexandre-tech
```

## Endpoints da InfinitePay

### Criar link de checkout

```
POST https://api.checkout.infinitepay.io/links
```

Payload:
```json
{
  "handle": "alexandre-tech",
  "items": [
    { "quantity": 1, "price": 1200, "description": "Pastel de Queijo" }
  ],
  "order_nsu": "<id do pedido>",
  "redirect_url": "<url de retorno no site público>",
  "webhook_url": "<url da Edge Function webhook-infinitepay>",
  "customer": {
    "name": "Nome do Cliente",
    "email": "opcional@exemplo.com",
    "phone_number": "5571900000000"
  }
}
```
Retorna: `{ "url": "https://checkout.infinitepay.io/..." }`

> Nota: `price` é informado em **centavos**.

### Verificar pagamento

```
POST https://api.checkout.infinitepay.io/payment_check
```

Payload:
```json
{ "handle": "alexandre-tech", "order_nsu": "...", "transaction_nsu": "...", "slug": "..." }
```

Retorna:
```json
{ "success": true, "paid": true, "amount": 1200, "paid_amount": 1200, "installments": 1, "capture_method": "..." }
```

## Fluxo completo

1. Cliente escolhe "Pagar Online" (PIX ou Cartão) no checkout do site público.
2. O pedido é salvo em `orders` com `payment_status = 'aguardando'`.
3. A Edge Function **`create-payment`** é chamada, que por sua vez chama a
   API da InfinitePay (`/links`) e recebe a `url` de checkout.
4. O cliente é redirecionado para essa `url`.
5. Após pagar, a InfinitePay redireciona o cliente de volta para
   `redirect_url`, com query params: `receipt_url`, `order_nsu`, `slug`,
   `capture_method`, `transaction_nsu`.
6. O pedido é atualizado com esses dados.

## Webhook de confirmação

A Edge Function **`webhook-infinitepay`** recebe um `POST` da InfinitePay
com o corpo:

```json
{
  "invoice_slug": "...",
  "amount": 1200,
  "paid_amount": 1200,
  "installments": 1,
  "capture_method": "...",
  "transaction_nsu": "...",
  "order_nsu": "...",
  "receipt_url": "...",
  "items": [...]
}
```

Lógica esperada:
1. Encontrar o pedido em `orders` pelo `order_nsu` (== `orders.id`).
2. Atualizar: `payment_status = 'pago'`, salvar `transaction_nsu` e
   `receipt_url`, `payment_confirmed_at = now()`.
3. Responder **200** em caso de sucesso.
4. Responder **400** em caso de erro (para que a InfinitePay reenvie o
   webhook automaticamente).

## Colunas adicionais em `orders`

```
infinitepay_url text
transaction_nsu text
receipt_url text
payment_confirmed_at timestamptz
```

(já incluídas em `/supabase/migrations/schema.sql`)

## Opções de pagamento no checkout do cliente

- **Pagar Online (PIX/Cartão)**: gera link InfinitePay e redireciona o cliente.
- **Dinheiro na entrega**: salva `payment_status = 'cobrar_na_entrega'` e vai
  direto para a tela de status do pedido (sem redirecionamento externo).
- **Cartão na entrega (maquininha)**: mesmo comportamento do item anterior.

## Status de implementação

As Edge Functions `create-payment` e `webhook-infinitepay` existem como
esqueleto em `/supabase/functions`, com toda a lógica documentada em
comentários `TODO` dentro dos arquivos `index.ts`, prontas para receber a
implementação real (chamadas HTTP + atualização no Supabase).
