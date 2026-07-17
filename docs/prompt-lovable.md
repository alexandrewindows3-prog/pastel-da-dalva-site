# Requisitos do Painel Administrativo - Pastel da Dalva

> Este documento resume os requisitos completos do painel `/admin`, usado
> como referência para implementação (inclusive para gerar prompts em
> ferramentas como Lovable, se necessário).

## Autenticação

- Rota `/admin` com login via Supabase Auth (email + senha).
- Trocar senha na tela de Configurações.

## Dashboard (`/admin/dashboard`)

- Toggle "loja aberta/fechada" em tempo real (grava em `settings`, refletido
  no site público).
- Resumo do dia: número de pedidos, faturamento, pedidos pendentes, pedidos
  em preparo.
- Alerta sonoro quando um novo pedido chega (via Supabase Realtime).

## Pedidos / KDS (`/admin/pedidos`)

Estilo "Gestor de Pedidos" (parecido com iFood):

- Fluxo de status: `Novo -> Aceitar/Recusar -> Em Preparo -> Pronto -> Saiu para
  Entrega -> Concluído`, ou `Cancelado` (com motivo obrigatório).
- Cada card de pedido mostra:
  - Número do pedido
  - Timer (fica vermelho após 5 minutos sem ação)
  - Nome do cliente e telefone (clicável, abre `tel:`/WhatsApp)
  - Itens do pedido com observações
  - Tipo de entrega (retirada/entrega) e endereço
  - Forma de pagamento e status do pagamento
  - Valor total
  - Botões de ação conforme o status atual
  - Botão "Imprimir Comanda"
- Filtros e busca (por status, nome, telefone, número do pedido).
- **Verificação de pagamento manual**: pedidos pagos via PIX ou Cartão Online
  exigem marcação manual de "pago" antes de poderem ser aceitos. Pedidos com
  pagamento na entrega (dinheiro/cartão maquininha) podem ser aceitos direto.
- Cancelar um pedido devolve o estoque dos itens automaticamente.

## Cardápio / Estoque (`/admin/cardapio`)

- **Pastéis**: quantidade em estoque, toggle ativo/inativo, marcado como
  "esgotado" automaticamente quando a quantidade chega a 0. Editar, remover e
  adicionar novos itens.
- **Pizzas**: controle de estoque de massa por tamanho (P/M/G/Família),
  edição de preços por tamanho, adicionar/remover sabores.

## Cupons (`/admin/cupons`)

- Código do cupom
- Tipo: percentual ou valor fixo
- Validade
- Limite de uso e contagem de uso atual
- Ativar/desativar

## Configurações (`/admin/config`)

- Horário de funcionamento
- Taxas de entrega por faixa de distância (as mesmas usadas no cálculo do
  site público)
- Tempo estimado de preparo
- Dados de contato (WhatsApp, telefone, PIX, redes sociais)
- Trocar senha

## Histórico e Relatórios (`/admin/historico`)

- Lista de pedidos com filtros (data, status, forma de pagamento, cliente)
- Relatórios diário/semanal/mensal:
  - Total de pedidos
  - Faturamento
  - Ticket médio
  - Ranking de itens mais vendidos
  - Formas de pagamento utilizadas
  - Horários de pico
- Exportação para CSV

## Tabelas Supabase

```
products(id, name, description, price, prices_json, category, icon, quantity, active, created_at)
orders(id, order_number, client_name, client_phone, items_json, delivery_type,
       address, delivery_fee, payment_method, payment_status, order_status,
       total, notes, created_at)
coupons(id, code, type, value, max_uses, used_count, expires_at, active)
settings(id, key, value)
```

## Rotas

```
/admin              -> login.html
/admin/dashboard     -> dashboard.html
/admin/pedidos       -> pedidos.html
/admin/cardapio      -> cardapio.html
/admin/cupons        -> cupons.html
/admin/historico     -> historico.html
/admin/config        -> config.html
```

## Requisitos não-funcionais

- Tudo deve funcionar em tempo real via Supabase Realtime.
- Responsivo (desktop e mobile).
- Visual limpo, branco/cinza com toques de vermelho (`#D32F2F`).

## Status de implementação

Os arquivos HTML/CSS/JS esqueleto de todas as rotas acima já existem em
`/admin`, com comentários `TODO` indicando exatamente onde a lógica real
(Supabase Auth, CRUD, Realtime) deve ser implementada.
