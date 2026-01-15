-- Create products table
create table products (
  id uuid default gen_random_uuid() primary key,
  seller_id uuid references auth.users not null,
  title text not null,
  description text,
  price decimal(10,2) not null,
  images text[],
  category text,
  location text default 'Remote',
  rating decimal(2,1) default 0.0,
  reviews integer default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS
alter table products enable row level security;

-- Policies
create policy "Products are viewable by everyone." on products
  for select using (true);

create policy "Sellers can insert their own products." on products
  for insert with check (auth.uid() = seller_id);

create policy "Sellers can update their own products." on products
  for update using (auth.uid() = seller_id);

create policy "Sellers can delete their own products." on products
  for delete using (auth.uid() = seller_id);
