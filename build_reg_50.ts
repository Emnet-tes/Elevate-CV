import fs from 'fs';

const components = [
  'templates/tech/modern-tech',
  'templates/minimal/ats-safe',
  'templates/professional/executive',
  'templates/modern/sidebar-accent',
  'templates/minimal/clean-minimalist',
  'templates/creative/colorful-blocks',
  'templates/professional/two-column',
  'templates/modern/timeline'
];

const fontPairs = [
  { heading: 'Inter', body: 'Inter' },
  { heading: 'Playfair Display', body: 'Source Sans 3' },
  { heading: 'Roboto Slab', body: 'Roboto' },
  { heading: 'Montserrat', body: 'Open Sans' },
  { heading: 'Oswald', body: 'Lato' },
  { heading: 'Lora', body: 'Merriweather' },
  { heading: 'Space Grotesk', body: 'Inter' },
  { heading: 'Georgia', body: 'Georgia' },
  { heading: 'Poppins', body: 'Inter' }
];

const colorSchemes = [
  { name: 'Blue', primary: '#2563eb', secondary: '#1e40af', accent: '#dbeafe' },
  { name: 'Exec', primary: '#0c2340', secondary: '#1e3a8a', accent: '#d4af37' },
  { name: 'MinimalGray', primary: '#1f2937', secondary: '#6b7280', accent: '#f3f4f6' },
  { name: 'Vibrant', primary: '#ff6b6b', secondary: '#4ecdc4', accent: '#45b7d1' },
  { name: 'DarkYellow', primary: '#111827', secondary: '#fbbf24', accent: '#1f2937' },
  { name: 'Forest', primary: '#064e3b', secondary: '#10b981', accent: '#059669' },
  { name: 'Purple', primary: '#2e1065', secondary: '#7c3aed', accent: '#a78bfa' },
  { name: 'Rose', primary: '#500724', secondary: '#ec4899', accent: '#f472b6' },
  { name: 'Teal', primary: '#134e4a', secondary: '#14b8a6', accent: '#06b6d4' },
  { name: 'Orange', primary: '#c2410c', secondary: '#9a3412', accent: '#ffedd5' },
  { name: 'Slate', primary: '#334155', secondary: '#1e293b', accent: '#f1f5f9' },
  { name: 'NavyRed', primary: '#0f172a', secondary: '#b91c1c', accent: '#fecaca' }
];

const categories = ['tech', 'professional', 'creative', 'healthcare', 'education', 'minimal', 'modern', 'industry'];

const templateNames = [
  'Modern Executive', 'Clean Professional', 'Creative Studio', 'Tech Innovator', 'Classic Minimal',
  'Bold Statement', 'Elegant Formal', 'Data Science', 'Marketing Pro', 'Design Lead',
  'Software Engineer', 'Product Manager', 'UX Researcher', 'Sales Director', 'Financial Analyst',
  'Healthcare Admin', 'Academic Scholar', 'Graphic Artist', 'DevOps Specialist', 'Business Consultant',
  'Operations Manager', 'Content Creator', 'Legal Counsel', 'HR Specialist', 'Systems Architect',
  'Digital Marketer', 'Account Executive', 'Project Coordinator', 'UI Developer', 'Brand Strategist',
  'Data Analyst', 'Cloud Engineer', 'Art Director', 'Investment Banker', 'Customer Success',
  'Supply Chain', 'Public Relations', 'Machine Learning', 'Event Planner', 'Real Estate',
  'Executive Assistant', 'Network Admin', 'Copywriter', 'Scrum Master', 'Compliance Officer',
  'Quality Assurance', 'Interior Designer', 'Cybersecurity', 'Logistics Manager', 'Chief Financial Officer'
];

interface TemplateConfig {
  id: number;
  category: string;
  name: string;
  slug: string;
  description: string;
  layoutType: string;
  designStyle: string;
  colorSchemes: Array<{ name: string; primary: string; secondary: string; accent: string }>;
  fontPair: { heading: string; body: string };
  hasPhoto: boolean;
  componentPath: string;
  previewHeight: number;
  mockDataVariation: string;
  thumbnail?: string;
}

const templates: TemplateConfig[] = [];

for (let i = 0; i < 50; i++) {
  const tId = i + 1;
  const name = templateNames[i];
  
  templates.push({
    id: tId,
    category: categories[i % categories.length],
    name: name,
    slug: name.toLowerCase().replace(/ /g, '-'),
    description: `A distinct design optimized for ${name} professionals.`,
    layoutType: i % 2 === 0 ? 'single-column' : 'dual-column',
    designStyle: 'modern',
    colorSchemes: [ colorSchemes[(i * 3) % colorSchemes.length] ],
    fontPair: fontPairs[(i * 2 + 1) % fontPairs.length],
    hasPhoto: i % 3 === 0,
    componentPath: components[i % components.length],
    previewHeight: 600,
    mockDataVariation: 'general',
    thumbnail: `/templates/template-v2-${tId}.png`
  });
}

const featured = templates.slice(0, 5);

let out = `export interface TemplateConfig {
  id: number;
  category: 'tech' | 'professional' | 'creative' | 'healthcare' | 'education' | 'minimal' | 'modern' | 'industry';
  name: string;
  slug: string;
  description: string;
  layoutType: 'single-column' | 'dual-column' | 'three-column' | 'sidebar';
  designStyle: 'modern' | 'minimal' | 'traditional' | 'creative';
  colorSchemes: Array<{ name: string; primary: string; secondary: string; accent: string }>;
  fontPair: { heading: string; body: string };
  hasPhoto: boolean;
  componentPath: string;
  previewHeight: number;
  mockDataVariation: string;
  thumbnail?: string;
}

export const featuredTemplates: TemplateConfig[] = ${JSON.stringify(featured, null, 2)};

export const techTemplates: TemplateConfig[] = ${JSON.stringify(templates.filter(t => t.category === 'tech'), null, 2)};
export const professionalTemplates: TemplateConfig[] = ${JSON.stringify(templates.filter(t => t.category === 'professional'), null, 2)};
export const creativeTemplates: TemplateConfig[] = ${JSON.stringify(templates.filter(t => t.category === 'creative'), null, 2)};
export const healthcareTemplates: TemplateConfig[] = ${JSON.stringify(templates.filter(t => t.category === 'healthcare'), null, 2)};
export const educationTemplates: TemplateConfig[] = ${JSON.stringify(templates.filter(t => t.category === 'education'), null, 2)};
export const minimalTemplates: TemplateConfig[] = ${JSON.stringify(templates.filter(t => t.category === 'minimal'), null, 2)};
export const modernTemplates: TemplateConfig[] = ${JSON.stringify(templates.filter(t => t.category === 'modern'), null, 2)};
export const industryTemplates: TemplateConfig[] = ${JSON.stringify(templates.filter(t => t.category === 'industry'), null, 2)};

export const allTemplates: TemplateConfig[] = [
  ...featuredTemplates,
  ...techTemplates,
  ...professionalTemplates,
  ...creativeTemplates,
  ...healthcareTemplates,
  ...educationTemplates,
  ...minimalTemplates,
  ...modernTemplates,
  ...industryTemplates,
];

export const templatesByCategory = {
  tech: techTemplates,
  professional: professionalTemplates,
  creative: creativeTemplates,
  healthcare: healthcareTemplates,
  education: educationTemplates,
  minimal: minimalTemplates,
  modern: modernTemplates,
  industry: industryTemplates,
};

export function getTemplateById(id: number): TemplateConfig | undefined {
  return allTemplates.find((t) => t.id === id);
}

export function getTemplateBySlug(slug: string): TemplateConfig | undefined {
  return allTemplates.find((t) => t.slug === slug);
}

export function getTemplatesByCategory(category: string): TemplateConfig[] {
  return allTemplates.filter((t) => t.category === category);
}

export function searchTemplates(query: string): TemplateConfig[] {
  const lowerQuery = query.toLowerCase();
  return allTemplates.filter(
    (t) =>
      t.name.toLowerCase().includes(lowerQuery) ||
      t.slug.toLowerCase().includes(lowerQuery) ||
      t.description.toLowerCase().includes(lowerQuery)
  );
}
`;

out = out.replace(/"([^(")"]+)":/g,"$1:");

fs.writeFileSync('lib/templates/registry.ts', out);
console.log("Registry modified successfully. Total distinct templates: 50");
