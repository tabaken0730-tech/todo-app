create table tasks (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  category text check (category in ('today', 'week', 'month')),
  due_date date not null,
  reply boolean default false,
  reply_done boolean default false,
  process boolean default false,
  process_done boolean default false,
  form boolean default false,
  form_done boolean default false,
  upload boolean default false,
  upload_done boolean default false,
  completed boolean default false,
  completed_at timestamp with time zone,
  created_at timestamp with time zone default now()
);

-- Row Level Security (RLS) の無効化、または全許可（ログイン不要のため）
alter table tasks enable row level security;
create policy "Public Access" on tasks for all using (true) with check (true);
