-- Insert sample companies
INSERT INTO companies (id, name, industry, size, website, phone) VALUES
  ('550e8400-e29b-41d4-a716-446655440001', 'TechCorp Inc.', 'Technology', 'large', 'https://techcorp.com', '+1-555-0101'),
  ('550e8400-e29b-41d4-a716-446655440002', 'Innovate Solutions', 'Software', 'medium', 'https://innovate.io', '+1-555-0102'),
  ('550e8400-e29b-41d4-a716-446655440003', 'Startup Co.', 'Marketing', 'startup', 'https://startup.co', '+1-555-0103'),
  ('550e8400-e29b-41d4-a716-446655440004', 'Enterprise Corp', 'Finance', 'enterprise', 'https://enterprise.com', '+1-555-0104'),
  ('550e8400-e29b-41d4-a716-446655440005', 'SecureBank', 'Banking', 'large', 'https://securebank.com', '+1-555-0105')
ON CONFLICT (id) DO NOTHING;

-- Insert sample leads (these will be created when users sign up, but adding some defaults)
INSERT INTO leads (id, name, email, phone, company_id, company_name, status, value, probability) VALUES
  ('660e8400-e29b-41d4-a716-446655440001', 'Sarah Johnson', 'sarah@techcorp.com', '+1-555-1234', '550e8400-e29b-41d4-a716-446655440001', 'TechCorp Inc.', 'qualified', 125000, 85),
  ('660e8400-e29b-41d4-a716-446655440002', 'Michael Chen', 'm.chen@innovate.io', '+1-555-5678', '550e8400-e29b-41d4-a716-446655440002', 'Innovate Solutions', 'new', 75000, 25),
  ('660e8400-e29b-41d4-a716-446655440003', 'Emily Rodriguez', 'emily@startup.co', '+1-555-9012', '550e8400-e29b-41d4-a716-446655440003', 'Startup Co.', 'contacted', 35000, 40),
  ('660e8400-e29b-41d4-a716-446655440004', 'David Kim', 'david@enterprise.com', '+1-555-3456', '550e8400-e29b-41d4-a716-446655440004', 'Enterprise Corp', 'qualified', 200000, 90),
  ('660e8400-e29b-41d4-a716-446655440005', 'Lisa Wang', 'lisa@securebank.com', '+1-555-7890', '550e8400-e29b-41d4-a716-446655440005', 'SecureBank', 'new', 45000, 15)
ON CONFLICT (id) DO NOTHING;

-- Insert sample deals
INSERT INTO deals (id, title, description, company_id, contact_name, contact_email, value, probability, stage, expected_close_date) VALUES
  ('770e8400-e29b-41d4-a716-446655440001', 'Enterprise Software License', 'Annual software licensing deal', '550e8400-e29b-41d4-a716-446655440001', 'Sarah Johnson', 'sarah@techcorp.com', 125000, 85, 'negotiation', '2024-02-15'),
  ('770e8400-e29b-41d4-a716-446655440002', 'Cloud Migration Project', 'Complete cloud infrastructure migration', '550e8400-e29b-41d4-a716-446655440002', 'Michael Chen', 'm.chen@innovate.io', 75000, 60, 'proposal', '2024-03-01'),
  ('770e8400-e29b-41d4-a716-446655440003', 'Marketing Automation Setup', 'CRM and marketing automation implementation', '550e8400-e29b-41d4-a716-446655440003', 'Emily Rodriguez', 'emily@startup.co', 35000, 40, 'qualified', '2024-02-28'),
  ('770e8400-e29b-41d4-a716-446655440004', 'Data Analytics Platform', 'Business intelligence and analytics solution', '550e8400-e29b-41d4-a716-446655440004', 'David Kim', 'david@enterprise.com', 200000, 90, 'negotiation', '2024-01-30'),
  ('770e8400-e29b-41d4-a716-446655440005', 'Security Audit Service', 'Comprehensive security assessment', '550e8400-e29b-41d4-a716-446655440005', 'Lisa Wang', 'lisa@securebank.com', 45000, 25, 'prospect', '2024-04-15')
ON CONFLICT (id) DO NOTHING;

-- Insert sample activities
INSERT INTO activities (id, type, title, description, deal_id, contact_name, contact_email, status, scheduled_date, completed_date) VALUES
  ('880e8400-e29b-41d4-a716-446655440001', 'call', 'Follow-up call with TechCorp', 'Discuss pricing and implementation timeline', '770e8400-e29b-41d4-a716-446655440001', 'Sarah Johnson', 'sarah@techcorp.com', 'completed', '2024-01-15 10:00:00', '2024-01-15 10:30:00'),
  ('880e8400-e29b-41d4-a716-446655440002', 'meeting', 'Product Demo for Innovate Solutions', 'Showcase cloud migration features', '770e8400-e29b-41d4-a716-446655440002', 'Michael Chen', 'm.chen@innovate.io', 'upcoming', '2024-01-25 14:00:00', NULL),
  ('880e8400-e29b-41d4-a716-446655440003', 'email', 'Send proposal to Startup Co.', 'Marketing automation package proposal', '770e8400-e29b-41d4-a716-446655440003', 'Emily Rodriguez', 'emily@startup.co', 'overdue', '2024-01-20 09:00:00', NULL),
  ('880e8400-e29b-41d4-a716-446655440004', 'call', 'Contract negotiation call', 'Finalize terms for Enterprise Corp deal', '770e8400-e29b-41d4-a716-446655440004', 'David Kim', 'david@enterprise.com', 'upcoming', '2024-01-28 11:00:00', NULL),
  ('880e8400-e29b-41d4-a716-446655440005', 'meeting', 'Initial consultation', 'Security audit requirements discussion', '770e8400-e29b-41d4-a716-446655440005', 'Lisa Wang', 'lisa@securebank.com', 'completed', '2024-01-18 15:00:00', '2024-01-18 16:00:00')
ON CONFLICT (id) DO NOTHING;