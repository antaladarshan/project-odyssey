-- When the owner saves the monthly discount by hand in PMS Settings > Pricing,
-- that value overrides the hourly auto-discount on the public site until this
-- timestamp (the end of the current IST hour). After it passes, the hourly
-- discount takes over again. Saving again mid-hour sets a fresh override.
alter table pricing_rules
  add column if not exists monthly_override_until timestamptz;
