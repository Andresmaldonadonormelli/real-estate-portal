-- Stop treating generated first-of-month rent as ledger activity.
-- Posted rent that was confirmed stays. Pending and declined suggestions are archived.

update public.transactions
set archived_at = coalesce(archived_at, now()),
    notes = 'Pending monthly rent suggestion removed'
where archived_at is null
  and source = 'recurring'
  and category = 'Rent'
  and status in ('pending', 'declined')
  and import_key like 'recurring-rent:%';
