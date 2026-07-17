-- ============================================================
-- Pastel da Dalva - Schema Supabase (PostgreSQL)
-- Executar no SQL Editor do Supabase, ou via `supabase db push`
-- se estiver usando a CLI com este arquivo em supabase/migrations/.
-- ============================================================

-- ----------------------------------------------------------------
-- Tabela: products
-- Pastéis e pizzas do cardápio.
-- Pastéis usam `price`; pizzas usam `prices_json` ({P,M,G,F}).
-- ----------------------------------------------------------------
create table if not exists products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  price numeric(10,2),              -- usado para pastéis (preço único)
  prices_json jsonb,                 -- usado para pizzas: {"P":28,"M":35,"G":40,"F":50}
  category text not null check (category in ('pastel','pizza')),
  icon text default '🍽️',
  quantity integer default 0,        -- estoque; 0 = esgotado (pastéis)
  active boolean default true,
  created_at timestamptz default now()
);

-- ----------------------------------------------------------------
-- Tabela: orders
-- Pedidos feitos pelo site público, geridos no painel admin (KDS).
-- ----------------------------------------------------------------
create table if not exists orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null,
  client_name text not null,
  client_phone text not null,
  items_json jsonb not null,         -- [{name, qty, price, notes}, ...]
  delivery_type text not null check (delivery_type in ('pickup','delivery')),
  address jsonb,                     -- {street, number, neighborhood, complement}
  delivery_fee numeric(10,2) default 0,
  payment_method text not null check (payment_method in ('pix','card_online','cash','card_delivery')),
  payment_status text not null default 'pendente'
    check (payment_status in ('pendente','aguardando','pago','cobrar_na_entrega','falhou')),
  order_status text not null default 'novo'
    check (order_status in ('novo','preparo','pronto','saiu_entrega','concluido','cancelado')),
  cancel_reason text,
  total numeric(10,2) not null,
  notes text,

  -- Colunas de integração InfinitePay (ver docs/prompt-infinitepay.md)
  infinitepay_url text,
  transaction_nsu text,
  receipt_url text,
  payment_confirmed_at timestamptz,

  created_at timestamptz default now()
);

-- ----------------------------------------------------------------
-- Tabela: coupons
-- ----------------------------------------------------------------
create table if not exists coupons (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  type text not null check (type in ('percentual','fixo')),
  value numeric(10,2) not null,
  max_uses integer,
  used_count integer default 0,
  expires_at timestamptz,
  active boolean default true,
  created_at timestamptz default now()
);

-- ----------------------------------------------------------------
-- Tabela: settings
-- Chave/valor genérico para configurações do painel admin
-- (horário de funcionamento, taxas de entrega, dados de contato, etc.)
-- ----------------------------------------------------------------
create table if not exists settings (
  id uuid primary key default gen_random_uuid(),
  key text not null unique,
  value jsonb not null,
  updated_at timestamptz default now()
);

-- Exemplos de seeds de settings (ajustar conforme necessidade):
-- insert into settings (key, value) values
--   ('store_open', 'true'),
--   ('opening_hours', '{"open":"10:00","close":"22:00"}'),
--   ('delivery_fees', '[{"max_km":2,"fee":3},{"max_km":5,"fee":6},{"max_km":8,"fee":9},{"max_km":12,"fee":12},{"max_km":null,"fee":15}]'),
--   ('prep_time_minutes', '30'),
--   ('contact', '{"whatsapp":"5571987329432","phone":"71996564387","pix":"71 98732-9432"}');

-- ----------------------------------------------------------------
-- Row Level Security (RLS)
-- TODO: revisar políticas antes de ir para produção.
-- Sugestão inicial: leitura pública de products/settings ativos,
-- escrita restrita a usuários autenticados (admin).
-- ----------------------------------------------------------------
alter table products enable row level security;
alter table orders enable row level security;
alter table coupons enable row level security;
alter table settings enable row level security;

-- TODO: criar policies, por exemplo:
-- create policy "Public read active products" on products
--   for select using (active = true);
-- create policy "Admin full access products" on products
--   for all using (auth.role() = 'authenticated');
-- (repetir padrão semelhante para orders/coupons/settings conforme o caso)

-- ----------------------------------------------------------------
-- Realtime
-- TODO: habilitar Realtime para a tabela `orders` (e `settings` se
-- for usar o toggle de loja aberta/fechada em tempo real) via
-- Database > Replication no painel do Supabase, ou:
-- alter publication supabase_realtime add table orders;
-- alter publication supabase_realtime add table settings;
-- ----------------------------------------------------------------
