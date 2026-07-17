// ============================================================
// Edge Function: webhook-infinitepay
// Runtime: Deno (Supabase Edge Functions)
//
// Objetivo: receber a notificação de pagamento confirmado enviada
// pela InfinitePay e atualizar o pedido correspondente.
//
// Referência completa do fluxo: /docs/prompt-infinitepay.md
//
// TODO (implementação real):
// 1. Receber POST com body:
//    { invoice_slug, amount, paid_amount, installments, capture_method,
//      transaction_nsu, order_nsu, receipt_url, items }
// 2. Buscar o pedido em `orders` usando order_nsu (== orders.id).
// 3. Se encontrado: atualizar
//    payment_status = 'pago', transaction_nsu, receipt_url,
//    payment_confirmed_at = now()
// 4. Responder 200 em caso de sucesso.
// 5. Responder 400 em caso de erro (order_nsu não encontrado, payload
//    inválido, etc.) para que a InfinitePay reenvie o webhook.
// ============================================================

// import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

// TODO: variáveis de ambiente (configurar via `supabase secrets set`)
// const SUPABASE_URL = Deno.env.get("SUPABASE_URL");
// const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");

/*
Deno.serve(async (req) => {
  try {
    const payload = await req.json();
    const { order_nsu, transaction_nsu, receipt_url } = payload;

    // TODO: const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);
    // TODO: const { data, error } = await supabase
    //   .from('orders')
    //   .update({
    //     payment_status: 'pago',
    //     transaction_nsu,
    //     receipt_url,
    //     payment_confirmed_at: new Date().toISOString(),
    //   })
    //   .eq('id', order_nsu)
    //   .select();

    // TODO: if (error || !data?.length) return new Response('order not found', { status: 400 });

    return new Response(JSON.stringify({ ok: true, todo: true }), { status: 200 });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), { status: 400 });
  }
});
*/

// Placeholder mínimo para a function não quebrar o deploy antes da implementação real.
export default function handler() {
  // TODO: substituir por Deno.serve real (ver comentários acima)
  return new Response(
    JSON.stringify({ todo: "implementar webhook-infinitepay (ver comentários no arquivo)" }),
    { status: 501, headers: { "Content-Type": "application/json" } }
  );
}
