/* ============================================================
   supabaseClient.js
   Esqueleto de inicialização do cliente Supabase para o painel admin.

   TODO (próxima etapa de implementação):
   1. Adicionar via CDN no <head> de cada página admin:
      <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
   2. Preencher SUPABASE_URL e SUPABASE_ANON_KEY com os valores do
      projeto Supabase (Settings > API).
   3. Nunca commitar a service_role key aqui -- apenas a anon/public key
      é segura para uso no browser (RLS deve proteger as tabelas).
   ============================================================ */

const SUPABASE_URL = 'https://SEU-PROJETO.supabase.co'; // TODO: substituir
const SUPABASE_ANON_KEY = 'SUA-ANON-KEY-AQUI'; // TODO: substituir

// TODO: descomentar quando o script do supabase-js estiver incluído na página
// const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

/* ----------------------------------------------------------------
   Funções auxiliares planejadas (ainda não implementadas):

   async function signIn(email, password) {
     // TODO: supabase.auth.signInWithPassword({ email, password })
   }

   async function getSession() {
     // TODO: supabase.auth.getSession()
   }

   function subscribeOrders(callback) {
     // TODO: supabase.channel('orders-changes')
     //   .on('postgres_changes', { event: '*', schema: 'public', table: 'orders' }, callback)
     //   .subscribe()
   }

   function requireAuth() {
     // TODO: redirecionar para login.html se não houver sessão válida
   }
---------------------------------------------------------------- */
