-- FIX PRODUCTS TABLE POLICIES
alter table products enable row level security;

-- Drop existing policies to start fresh and avoid conflicts
drop policy if exists "Products are viewable by everyone." on products;
drop policy if exists "Sellers can insert their own products." on products;
drop policy if exists "Sellers can update their own products." on products;
drop policy if exists "Sellers can delete their own products." on products;

-- 1. Allow EVERYONE (auth and anon) to view products
create policy "Products are viewable by everyone."
on products for select
using (true);

-- 2. Allow authenticated users to insert product if they are the seller
create policy "Sellers can insert their own products."
on products for insert
with check ( auth.uid() = seller_id );

-- 3. Allow sellers to update/delete ONLY their own products
create policy "Sellers can update their own products."
on products for update
using ( auth.uid() = seller_id );

create policy "Sellers can delete their own products."
on products for delete
using ( auth.uid() = seller_id );


-- FIX STORAGE POLICIES (Just in case)
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

drop policy if exists "Public Access" on storage.objects;
drop policy if exists "Authenticated Upload" on storage.objects;
drop policy if exists "Authenticated users can upload images" on storage.objects;

-- 1. Public Read Access for images
create policy "Public Access"
on storage.objects for select
using ( bucket_id = 'product-images' );

-- 2. Authenticated Upload Access
create policy "Authenticated users can upload images"
on storage.objects for insert
with check (
  bucket_id = 'product-images'
  and auth.role() = 'authenticated'
);

-- 3. Owner Update/Delete
create policy "Users can update their own images"
on storage.objects for update
using ( auth.uid() = owner )
with check ( bucket_id = 'product-images' );

create policy "Users can delete their own images"
on storage.objects for delete
using ( auth.uid() = owner and bucket_id = 'product-images' );
