-- Phase 3: News and Site Settings

-- News table
CREATE TABLE IF NOT EXISTS news (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  title_en TEXT,
  content TEXT NOT NULL,
  content_en TEXT,
  image_url TEXT,
  published_at TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Site settings table
CREATE TABLE IF NOT EXISTS site_settings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  key TEXT UNIQUE NOT NULL,
  value TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE news ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;

-- Public policies
CREATE POLICY "News are public" ON news FOR SELECT USING (true);
CREATE POLICY "Settings are public" ON site_settings FOR SELECT USING (true);

-- Admin policies
CREATE POLICY "Admins can manage news" ON news FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admins can manage settings" ON site_settings FOR ALL USING (auth.role() = 'authenticated');

-- Initial settings data
INSERT INTO site_settings (key, value) VALUES 
('contact_email', 'info@chem-trading.com'),
('contact_phone', '+7 (495) 123-4567'),
('office_moscow', 'Moscow, Presnenskaya nab. 12'),
('office_bishkek', 'Bishkek, Chuy Ave 114')
ON CONFLICT (key) DO NOTHING;
