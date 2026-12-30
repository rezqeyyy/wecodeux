-- Jalankan di Supabase > SQL Editor. Aman dijalankan ulang tiap ada versi baru, data lama tetap ada.

create table if not exists config (
  key text primary key,
  value jsonb not null
);

create table if not exists codes (
  code text primary key,
  percent int not null check (percent between 1 and 90),
  max_uses int check (max_uses > 0),
  used int not null default 0,
  expires_at timestamptz,
  active boolean not null default true,
  note text not null default '',
  created_at timestamptz not null default now()
);

create table if not exists orders (
  ref text primary key,
  created_at timestamptz not null default now(),
  status text not null default 'checking',
  name text not null,
  business text not null default '',
  contact text not null,
  notes text not null default '',
  currency text not null,
  country text not null default '',
  base text not null,
  lines jsonb not null,
  subtotal bigint not null,
  discount bigint not null default 0,
  code text not null default '',
  percent int not null default 0,
  total bigint not null,
  days int not null,
  admin_note text not null default ''
);

-- Tahap pengerjaan yang bisa dicek klien lewat kode pesanan.
alter table orders add column if not exists deposit bigint;
alter table orders add column if not exists public_note text not null default '';
alter table orders add column if not exists payment_claimed_at timestamptz;
alter table orders add column if not exists receipt_path text;
alter table orders add column if not exists updated_at timestamptz not null default now();
update orders set deposit = round(total * 0.4) where deposit is null;
alter table orders alter column deposit set not null;

-- Ganti nama status versi lama, terus batasi ke lima status ini.
update orders set status = 'checking' where status in ('new', 'talking');
update orders set status = 'building' where status = 'deposit';
update orders set status = 'done' where status = 'live';
alter table orders alter column status set default 'checking';
alter table orders drop constraint if exists orders_status_check;
alter table orders add constraint orders_status_check
  check (status in ('checking', 'payment', 'building', 'done', 'cancelled'));

create index if not exists orders_created on orders (created_at desc);

-- Tanpa policy, tabel ini cuma bisa dibuka lewat service role key di server.
alter table config enable row level security;
alter table codes enable row level security;
alter table orders enable row level security;

-- Server aplikasi boleh baca dan tulis, pengunjung (anon) tidak sama sekali.
revoke all on config, codes, orders from anon, authenticated;
grant select, insert, update, delete on config, codes, orders to service_role;

-- Simpan pesanan dan pakai kodenya dalam satu langkah, supaya batas pemakaian tidak bisa jebol.
create or replace function place_order(p jsonb) returns text
language plpgsql security definer set search_path = public as $$
begin
  if coalesce(p->>'code', '') <> '' then
    update codes set used = used + 1
    where code = p->>'code' and active
      and percent = (p->>'percent')::int
      and (expires_at is null or expires_at >= now())
      and (max_uses is null or used < max_uses);
    if not found then return 'code_invalid'; end if;
  end if;
  insert into orders (ref, name, business, contact, notes, currency, country, base, lines, subtotal, discount, code, percent, total, deposit, days)
  values (p->>'ref', p->>'name', p->>'business', p->>'contact', p->>'notes', p->>'currency', p->>'country', p->>'base',
    p->'lines', (p->>'subtotal')::bigint, (p->>'discount')::bigint, p->>'code', (p->>'percent')::int, (p->>'total')::bigint, (p->>'deposit')::bigint, (p->>'days')::int);
  return 'ok';
end $$;

revoke execute on function place_order(jsonb) from public, anon, authenticated;
grant execute on function place_order(jsonb) to service_role;

-- Kasih tahu API Supabase kalau susunan tabelnya berubah.
notify pgrst, 'reload schema';
