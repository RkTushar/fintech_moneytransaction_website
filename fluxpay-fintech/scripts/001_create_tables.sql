-- FluxPay Database Schema
-- Users profile table (extends auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  full_name text,
  phone text,
  kyc_status text default 'pending' check (kyc_status in ('pending', 'in_progress', 'verified', 'rejected')),
  kyc_submitted_at timestamptz,
  kyc_verified_at timestamptz,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Recipients table (saved beneficiaries)
create table if not exists public.recipients (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  email text not null,
  phone text,
  country text not null,
  bank_name text,
  account_number text,
  swift_code text,
  iban text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Transactions table
create table if not exists public.transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  recipient_id uuid references public.recipients(id) on delete set null,
  recipient_email text not null,
  recipient_name text not null,
  amount numeric(12, 2) not null,
  currency text not null,
  destination_currency text not null,
  exchange_rate numeric(12, 6),
  delivered_amount numeric(12, 2),
  fee numeric(12, 2) default 0,
  status text default 'processing' check (status in ('processing', 'completed', 'failed', 'cancelled')),
  idempotency_key text unique,
  estimated_delivery timestamptz,
  completed_at timestamptz,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- KYC documents table
create table if not exists public.kyc_documents (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  document_type text not null check (document_type in ('passport', 'drivers_license', 'national_id', 'proof_of_address')),
  document_url text not null,
  status text default 'pending' check (status in ('pending', 'approved', 'rejected')),
  rejection_reason text,
  uploaded_at timestamptz default now(),
  reviewed_at timestamptz
);

-- Enable Row Level Security
alter table public.profiles enable row level security;
alter table public.recipients enable row level security;
alter table public.transactions enable row level security;
alter table public.kyc_documents enable row level security;

-- Profiles policies
create policy "Users can view their own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can insert their own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

create policy "Users can update their own profile"
  on public.profiles for update
  using (auth.uid() = id);

-- Recipients policies
create policy "Users can view their own recipients"
  on public.recipients for select
  using (auth.uid() = user_id);

create policy "Users can insert their own recipients"
  on public.recipients for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own recipients"
  on public.recipients for update
  using (auth.uid() = user_id);

create policy "Users can delete their own recipients"
  on public.recipients for delete
  using (auth.uid() = user_id);

-- Transactions policies
create policy "Users can view their own transactions"
  on public.transactions for select
  using (auth.uid() = user_id);

create policy "Users can insert their own transactions"
  on public.transactions for insert
  with check (auth.uid() = user_id);

-- KYC documents policies
create policy "Users can view their own KYC documents"
  on public.kyc_documents for select
  using (auth.uid() = user_id);

create policy "Users can insert their own KYC documents"
  on public.kyc_documents for insert
  with check (auth.uid() = user_id);

-- Create indexes for better performance
create index if not exists idx_recipients_user_id on public.recipients(user_id);
create index if not exists idx_transactions_user_id on public.transactions(user_id);
create index if not exists idx_transactions_status on public.transactions(status);
create index if not exists idx_kyc_documents_user_id on public.kyc_documents(user_id);
