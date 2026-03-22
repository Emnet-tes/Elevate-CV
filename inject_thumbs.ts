import { allTemplates } from './lib/templates/registry';
import fs from 'fs';
import path from 'path';

// Read all images in public/images
const imagesDir = path.join(process.cwd(), 'public', 'images');
const images = fs.readdirSync(imagesDir);

allTemplates.forEach(t => {
    // Phase 1 implementation updates:
    if (t.id >= 1 && t.id <= 5) {
        t.componentPath = `templates/layouts/layout-${t.id}`;
    }

    // Match image from public/images
    const exactImage = images.find(img => img.startsWith(`template${t.id}.`));
    if (exactImage) {
        t.thumbnail = '/images/' + exactImage;
    } else {
        // Fallback
        t.thumbnail = '/templates/template-' + t.id + '.png';
    }
});

const featured = allTemplates.slice(0, 5);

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

export const techTemplates: TemplateConfig[] = ${JSON.stringify(allTemplates.filter(t => t.category === 'tech'), null, 2)};
export const professionalTemplates: TemplateConfig[] = ${JSON.stringify(allTemplates.filter(t => t.category === 'professional'), null, 2)};
export const creativeTemplates: TemplateConfig[] = ${JSON.stringify(allTemplates.filter(t => t.category === 'creative'), null, 2)};
export const healthcareTemplates: TemplateConfig[] = ${JSON.stringify(allTemplates.filter(t => t.category === 'healthcare'), null, 2)};
export const educationTemplates: TemplateConfig[] = ${JSON.stringify(allTemplates.filter(t => t.category === 'education'), null, 2)};
export const minimalTemplates: TemplateConfig[] = ${JSON.stringify(allTemplates.filter(t => t.category === 'minimal'), null, 2)};
export const modernTemplates: TemplateConfig[] = ${JSON.stringify(allTemplates.filter(t => t.category === 'modern'), null, 2)};
export const industryTemplates: TemplateConfig[] = ${JSON.stringify(allTemplates.filter(t => t.category === 'industry'), null, 2)};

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
console.log("Thumbnails injected and layout components updated!");
