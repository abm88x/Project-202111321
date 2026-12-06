-- Lab 10 - Security review

-- RLS coverage check
SELECT tablename, rowsecurity
FROM pg_tables
WHERE schemaname = 'public'
ORDER BY tablename;

-- customer had RLS = false, so enable it
ALTER TABLE customer ENABLE ROW LEVEL SECURITY;
