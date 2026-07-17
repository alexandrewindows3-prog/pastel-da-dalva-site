/* ============================================================
   auth.js - Esqueleto de autenticação do painel admin
   Depende de supabaseClient.js já carregado antes deste script.

   TODO (próxima etapa de implementação):
   - handleLoginSubmit(): validar formulário, chamar supabase.auth.signInWithPassword
   - handleLogout(): supabase.auth.signOut() + redirecionar para login.html
   - guardPage(): em toda página exceto login.html, verificar sessão ativa
     e redirecionar para login.html se não autenticado
   - trocar senha: supabase.auth.updateUser({ password })
   ============================================================ */

function handleLoginSubmit(event){
  event.preventDefault();
  // TODO: ler email/senha do formulário e chamar supabase.auth.signInWithPassword
  console.log('TODO: implementar login via Supabase Auth');
}

function handleLogout(){
  // TODO: supabase.auth.signOut() e window.location = 'login.html'
  console.log('TODO: implementar logout');
}

function guardPage(){
  // TODO: checar sessão ativa; se ausente, redirecionar para login.html
  console.log('TODO: implementar guarda de autenticação');
}
