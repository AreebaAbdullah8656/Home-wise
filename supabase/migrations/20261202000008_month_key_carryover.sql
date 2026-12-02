-- Tie each budget and expense to a YYYY-MM month key, and store leftover carryover once.
-- month_key is a normal text column: to_char() is not immutable, so it cannot be GENERATED.

alter table public.monthly_budgets
  add column if not exists carried_over numeric(14, 2) not null default 0
    check (carried_over >= 0);

alter table public.monthly_budgets
  add column if not exists month_key text;

alter table public.expenses
  add column if not exists month_key text;

update public.monthly_budgets
set month_key = to_char(year_month, 'YYYY-MM')
where month_key is distinct from to_char(year_month, 'YYYY-MM');

update public.expenses
set month_key = to_char(expense_date, 'YYYY-MM')
where month_key is distinct from to_char(expense_date, 'YYYY-MM');

create or replace function public.set_monthly_budget_month_key()
returns trigger
language plpgsql
as $$
begin
  new.month_key := to_char(new.year_month, 'YYYY-MM');
  return new;
end;
$$;

drop trigger if exists monthly_budgets_set_month_key on public.monthly_budgets;
create trigger monthly_budgets_set_month_key
  before insert or update on public.monthly_budgets
  for each row execute function public.set_monthly_budget_month_key();

create or replace function public.set_expense_month_key()
returns trigger
language plpgsql
as $$
begin
  new.month_key := to_char(new.expense_date, 'YYYY-MM');
  return new;
end;
$$;

drop trigger if exists expenses_set_month_key on public.expenses;
create trigger expenses_set_month_key
  before insert or update on public.expenses
  for each row execute function public.set_expense_month_key();

create index if not exists monthly_budgets_month_key_idx
  on public.monthly_budgets (user_id, month_key);

create index if not exists expenses_month_key_idx
  on public.expenses (user_id, month_key);
