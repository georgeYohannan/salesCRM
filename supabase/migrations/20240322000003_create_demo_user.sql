-- Temporarily remove foreign key constraint to allow demo data
ALTER TABLE public.users DROP CONSTRAINT IF EXISTS users_id_fkey;

-- Insert demo user data into public.users table
INSERT INTO public.users (id, email, full_name, role) VALUES
  ('550e8400-e29b-41d4-a716-446655440000', 'demo@example.com', 'Demo User', 'sales_rep')
ON CONFLICT (id) DO NOTHING;

-- Update sample data to be assigned to the demo user
UPDATE leads SET assigned_to = '550e8400-e29b-41d4-a716-446655440000' WHERE assigned_to IS NULL;
UPDATE deals SET assigned_to = '550e8400-e29b-41d4-a716-446655440000' WHERE assigned_to IS NULL;
UPDATE activities SET assigned_to = '550e8400-e29b-41d4-a716-446655440000', created_by = '550e8400-e29b-41d4-a716-446655440000' WHERE assigned_to IS NULL;

-- Insert sample revenue targets for the demo user
INSERT INTO revenue_targets (user_id, year, month, target_amount, actual_amount, projected_amount) VALUES
  ('550e8400-e29b-41d4-a716-446655440000', 2024, 1, 130000, 125000, 120000),
  ('550e8400-e29b-41d4-a716-446655440000', 2024, 2, 150000, 145000, 140000),
  ('550e8400-e29b-41d4-a716-446655440000', 2024, 3, 160000, 135000, 145000),
  ('550e8400-e29b-41d4-a716-446655440000', 2024, 4, 170000, 165000, 160000),
  ('550e8400-e29b-41d4-a716-446655440000', 2024, 5, 180000, 155000, 165000),
  ('550e8400-e29b-41d4-a716-446655440000', 2024, 6, 190000, 185000, 175000)
ON CONFLICT (user_id, year, month) DO UPDATE SET
  target_amount = EXCLUDED.target_amount,
  actual_amount = EXCLUDED.actual_amount,
  projected_amount = EXCLUDED.projected_amount;