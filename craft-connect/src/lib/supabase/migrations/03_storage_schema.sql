-- Create a new storage bucket for product images
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true);

-- Policy: Allow public read access
create policy "Public Access"
  on storage.objects for select
  using ( bucket_id = 'product-images' );

-- Policy: Allow authenticated users to upload images
create policy "Authenticated users can upload images"
  on storage.objects for insert
  with check (
    bucket_id = 'product-images'
    and auth.role() = 'authenticated'
  );

-- Policy: Allow users to update their own images (optional, good for cleanup)
create policy "Users can update their own images"
  on storage.objects for update
  using ( auth.uid() = owner )
  with check ( bucket_id = 'product-images' );

-- Policy: Allow users to delete their own images
create policy "Users can delete their own images"
  on storage.objects for delete
  using ( auth.uid() = owner and bucket_id = 'product-images' );
