-- Create a table for products
create table products (
  id uuid default uuid_generate_v4() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  name text not null,
  description text,
  category text not null,
  image_url text, -- For now, we will store the URL string. 
  price numeric -- Optional, if you trade with prices
);

-- Set up Row Level Security (RLS)
alter table products enable row level security;

-- Policy: Allow everyone to read products (public)
create policy "Products are public"
  on products for select
  using ( true );

-- Policy: Allow authenticated users (admins) to insert/update/delete
create policy "Admins can manage products"
  on products for all
  using ( auth.role() = 'authenticated' );
