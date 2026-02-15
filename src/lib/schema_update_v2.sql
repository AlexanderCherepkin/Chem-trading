-- Modify products table for i18n
alter table products 
add column if not exists name_en text,
add column if not exists description_en text,
add column if not exists category_en text;

-- Create contact_requests table
create table if not exists contact_requests (
  id uuid default uuid_generate_v4() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  from_name text not null,
  company text not null,
  from_email text not null,
  phone text not null,
  message text not null,
  status text default 'new' -- new, read, contacted
);

-- RLS for contact_requests
alter table contact_requests enable row level security;

-- Policy: Allow public to insert (for the contact form)
create policy "Anyone can insert contact requests"
  on contact_requests for insert
  with check ( true );

-- Policy: Allow admins to view requests
create policy "Admins can view contact requests"
  on contact_requests for select
  using ( auth.role() = 'authenticated' );

-- Policy: Allow admins to update requests (mark as read/contacted)
create policy "Admins can update contact requests"
  on contact_requests for update
  using ( auth.role() = 'authenticated' );

-- Policy: Allow admins to delete requests
create policy "Admins can delete contact requests"
  on contact_requests for delete
  using ( auth.role() = 'authenticated' );
