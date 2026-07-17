// ============================================================
// Edge Function: create-payment
// Runtime: Deno (Supabase Edge Functions)
//
// Objetivo: receber os dados de um pedido já salvo em `orders`
// (payment_status = 'aguardando') e criar um link de checkout na
// InfinitePay, retornando a URL para o cliente ser redirecionado.
//
// Referência completa do fluxo: /docs/prompt-infinitepay.md
//
// TODO (implementação real):
// 1. Ler order_id do body da requisição.
// 2. Buscar o pedido no Supabase (service_role key, nunca exposta no client).
// 3. Montar payload para POST https://api.checkout.infinitepay.io/links:
//    {
//      handle: "alexandre-tech",
//      items: [{ quantity, price (em centavos), description }],
//      order_nsu: order.id,
//      redirect_url: "<url do site público>/pedido-status?order_nsu=...",
//      webhook_url: "<url desta function webhook-infinitepay>",
//      customer: { name, email, phone_number }
//    }
// 4. Chamar a API da InfinitePay e obter { url }.
// 5. Salvar `infinitepay_url` no pedido.
// 6. Retornar { url } para o client redirecionar o cliente.
// ============================================================

// import { serve } from "https://deno.land/std/http/server.ts";
// import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

// TODO: variáveis de ambiente (configurar via `supabase secrets set`)
// const SUPABASE_URL = Deno.env.get("SUPABASE_URL");
// const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
// const INFINITEPAY_HANDLE = "alexandre-tech";

/*
serve(async (req) => {
  try {
    const { order_id } = await req.json();

    // TODO: const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);
    // TODO: const { data: order } = await supabase.from('orders').select('*').eq('id', order_id).single();

    // TODO: montar payload e chamar a API InfinitePay
    // const response = await fetch('https://api.checkout.infinitepay.io/links', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({
    //     handle: INFINITEPAY_HANDLE,
    //     items: [...],
    //     order_nsu: order.id,
    //     redirect_url: '...',
    //     webhook_url: '...',
    //     customer: { name: order.client_name, phone_number: order.client_phone }
    //   })
    // });
    // const { url } = await response.json();

    // TODO: await supabase.from('orders').update({ infinitepay_url: url }).eq('id', order_id);

    return new Response(JSON.stringify({ url: null, todo: true }), {
      headers: { "Content-Type": "application/json" },
      status: 501,
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), { status: 400 });
  }
});
*/

// Placeholder mínimo para a function não quebrar o deploy antes da implementação real.
export default function handler() {
  // TODO: substituir por Deno.serve real (ver comentários acima)
  return new Response(
    JSON.stringify({ todo: "implementar create-payment (ver comentários no arquivo)" }),
    { status: 501, headers: { "Content-Type": "application/json" } }
  );
}
