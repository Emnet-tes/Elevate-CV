-- Create templates table
CREATE TABLE IF NOT EXISTS templates (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  category VARCHAR(50) NOT NULL,
  name VARCHAR(255) NOT NULL,
  slug VARCHAR(255) UNIQUE NOT NULL,
  description TEXT,
  layout_type VARCHAR(50),
  design_style VARCHAR(50),
  color_schemes JSONB DEFAULT '[]',
  font_pair VARCHAR(255),
  has_photo BOOLEAN DEFAULT true,
  component_path VARCHAR(500),
  preview_height INTEGER DEFAULT 600,
  mock_data_variation VARCHAR(50),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create cvs table
CREATE TABLE IF NOT EXISTS cvs (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL DEFAULT 'My CV',
  template_id BIGINT REFERENCES templates(id),
  template_category VARCHAR(50),
  cv_data JSONB NOT NULL DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX idx_cvs_user_id ON cvs(user_id);
CREATE INDEX idx_cvs_template_id ON cvs(template_id);
CREATE INDEX idx_templates_category ON templates(category);
CREATE INDEX idx_templates_slug ON templates(slug);

-- Enable Row Level Security
ALTER TABLE templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE cvs ENABLE ROW LEVEL SECURITY;

-- RLS Policies for templates (public read-only)
CREATE POLICY "Templates are readable by everyone" ON templates
  FOR SELECT USING (true);

-- RLS Policies for cvs (users can only access their own CVs)
CREATE POLICY "Users can read their own CVs" ON cvs
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own CVs" ON cvs
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own CVs" ON cvs
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own CVs" ON cvs
  FOR DELETE USING (auth.uid() = user_id);
