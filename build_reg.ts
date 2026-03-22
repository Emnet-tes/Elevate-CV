import { allTemplates } from './lib/templates/registry';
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

// we want 60 templates. The current ones have thumbnails for some. Let's keep the ones with thumbnails and then pad to 60.
const withThumbs = allTemplates.filter(t => t.thumbnail);
const others = allTemplates.filter(t => !t.thumbnail);

let top60 = [...withThumbs, ...others].slice(0, 60);

// Assign 1-60 and round robin components
top60.forEach((t, i) => {
    t.id = i + 1;
    t.componentPath = components[i % components.length];
});

const featured = top60.slice(0, 5);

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

export const techTemplates: TemplateConfig[] = ${JSON.stringify(top60.filter(t => t.category === 'tech'), null, 2)};
export const professionalTemplates: TemplateConfig[] = ${JSON.stringify(top60.filter(t => t.category === 'professional'), null, 2)};
export const creativeTemplates: TemplateConfig[] = ${JSON.stringify(top60.filter(t => t.category === 'creative'), null, 2)};
export const healthcareTemplates: TemplateConfig[] = ${JSON.stringify(top60.filter(t => t.category === 'healthcare'), null, 2)};
export const educationTemplates: TemplateConfig[] = ${JSON.stringify(top60.filter(t => t.category === 'education'), null, 2)};
export const minimalTemplates: TemplateConfig[] = ${JSON.stringify(top60.filter(t => t.category === 'minimal'), null, 2)};
export const modernTemplates: TemplateConfig[] = ${JSON.stringify(top60.filter(t => t.category === 'modern'), null, 2)};
export const industryTemplates: TemplateConfig[] = ${JSON.stringify(top60.filter(t => t.category === 'industry'), null, 2)};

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

// remove quotes around keys
out = out.replace(/"([^(")"]+)":/g,"$1:");

fs.writeFileSync('lib/templates/registry.ts', out);
console.log("Registry modified successfully. Total templates:", top60.length);
