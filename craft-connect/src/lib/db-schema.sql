
-- Create a table for public profiles using Supabase Auth
create table profiles (
  id uuid references auth.users not null primary key,
  email text unique,
  role text check (role in ('buyer', 'seller')),
  full_name text,
  avatar_url text,
  location text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Row Level Security (RLS)
alter table profiles enable row level security;

-- Create policies
create policy "Public profiles are viewable by everyone." on profiles
  for select using (true);

create policy "Users can insert their own profile." on profiles
  for insert with check (auth.uid() = id);

create policy "Users can update own profile." on profiles
  for update using (auth.uid() = id);

-- Function to create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, full_name, role)
  values (
    new.id,
    new.email,
    new.raw_user_meta_data->>'full_name',
    new.raw_user_meta_data->>'role'
  );
  return new;
end;
$$ language plpgsql security definer;

-- Trigger to automatically create profile on user signup
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();


-- Products table
create table products (
  id uuid default gen_random_uuid() primary key,
  seller_id uuid references profiles(id) not null,
  title text not null,
  description text,
  price decimal(10,2) not null,
  images text[],
  category text,
  tags text[],
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table products enable row level security;

create policy "Products are viewable by everyone." on products
  for select using (true);

create policy "Sellers can insert their own products." on products
  for insert with check (auth.uid() = seller_id);

create policy "Sellers can update their own products." on products
  for update using (auth.uid() = seller_id);

create policy "Sellers can delete their own products." on products
  for delete using (auth.uid() = seller_id);

-- Orders table
create table orders (
  id uuid default gen_random_uuid() primary key,
  buyer_id uuid references profiles(id) not null,
  total_amount decimal(10,2) not null,
  status text check (status in ('pending', 'processing', 'shipped', 'delivered', 'cancelled')) default 'pending',
  shipping_address jsonb,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table orders enable row level security;

create policy "Users can view their own orders." on orders
  for select using (auth.uid() = buyer_id);

create policy "Users can create orders." on orders
  for insert with check (auth.uid() = buyer_id);

-- Order Items table
create table order_items (
  id uuid default gen_random_uuid() primary key,
  order_id uuid references orders(id) not null,
  product_id uuid references products(id) not null,
  quantity integer not null,
  price_at_purchase decimal(10,2) not null
);

alter table order_items enable row level security;

create policy "Users can view their own order items." on order_items
  for select using (
    exists ( select 1 from orders where id = order_items.order_id and buyer_id = auth.uid() )
  );

create policy "Users can create order items." on order_items
  for insert with check (
    exists ( select 1 from orders where id = order_items.order_id and buyer_id = auth.uid() )
  );
