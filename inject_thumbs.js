"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var registry_1 = require("./lib/templates/registry");
var fs_1 = require("fs");
var path_1 = require("path");
// Read all images in public/images
var imagesDir = path_1.default.join(process.cwd(), 'public', 'images');
var images = fs_1.default.readdirSync(imagesDir);
registry_1.allTemplates.forEach(function (t) {
    // Phase 1 implementation updates:
    if (t.id >= 1 && t.id <= 5) {
        t.componentPath = "templates/layouts/layout-".concat(t.id);
    }
    // Match image from public/images
    var exactImage = images.find(function (img) { return img.startsWith("template".concat(t.id, ".")); });
    if (exactImage) {
        t.thumbnail = '/images/' + exactImage;
    }
    else {
        // Fallback
        t.thumbnail = '/templates/template-' + t.id + '.png';
    }
});
var featured = registry_1.allTemplates.slice(0, 5);
var out = "export interface TemplateConfig {\n  id: number;\n  category: 'tech' | 'professional' | 'creative' | 'healthcare' | 'education' | 'minimal' | 'modern' | 'industry';\n  name: string;\n  slug: string;\n  description: string;\n  layoutType: 'single-column' | 'dual-column' | 'three-column' | 'sidebar';\n  designStyle: 'modern' | 'minimal' | 'traditional' | 'creative';\n  colorSchemes: Array<{ name: string; primary: string; secondary: string; accent: string }>;\n  fontPair: { heading: string; body: string };\n  hasPhoto: boolean;\n  componentPath: string;\n  previewHeight: number;\n  mockDataVariation: string;\n  thumbnail?: string;\n}\n\nexport const featuredTemplates: TemplateConfig[] = ".concat(JSON.stringify(featured, null, 2), ";\n\nexport const techTemplates: TemplateConfig[] = ").concat(JSON.stringify(registry_1.allTemplates.filter(function (t) { return t.category === 'tech'; }), null, 2), ";\nexport const professionalTemplates: TemplateConfig[] = ").concat(JSON.stringify(registry_1.allTemplates.filter(function (t) { return t.category === 'professional'; }), null, 2), ";\nexport const creativeTemplates: TemplateConfig[] = ").concat(JSON.stringify(registry_1.allTemplates.filter(function (t) { return t.category === 'creative'; }), null, 2), ";\nexport const healthcareTemplates: TemplateConfig[] = ").concat(JSON.stringify(registry_1.allTemplates.filter(function (t) { return t.category === 'healthcare'; }), null, 2), ";\nexport const educationTemplates: TemplateConfig[] = ").concat(JSON.stringify(registry_1.allTemplates.filter(function (t) { return t.category === 'education'; }), null, 2), ";\nexport const minimalTemplates: TemplateConfig[] = ").concat(JSON.stringify(registry_1.allTemplates.filter(function (t) { return t.category === 'minimal'; }), null, 2), ";\nexport const modernTemplates: TemplateConfig[] = ").concat(JSON.stringify(registry_1.allTemplates.filter(function (t) { return t.category === 'modern'; }), null, 2), ";\nexport const industryTemplates: TemplateConfig[] = ").concat(JSON.stringify(registry_1.allTemplates.filter(function (t) { return t.category === 'industry'; }), null, 2), ";\n\nexport const allTemplates: TemplateConfig[] = [\n  ...featuredTemplates,\n  ...techTemplates,\n  ...professionalTemplates,\n  ...creativeTemplates,\n  ...healthcareTemplates,\n  ...educationTemplates,\n  ...minimalTemplates,\n  ...modernTemplates,\n  ...industryTemplates,\n];\n\nexport const templatesByCategory = {\n  tech: techTemplates,\n  professional: professionalTemplates,\n  creative: creativeTemplates,\n  healthcare: healthcareTemplates,\n  education: educationTemplates,\n  minimal: minimalTemplates,\n  modern: modernTemplates,\n  industry: industryTemplates,\n};\n\nexport function getTemplateById(id: number): TemplateConfig | undefined {\n  return allTemplates.find((t) => t.id === id);\n}\n\nexport function getTemplateBySlug(slug: string): TemplateConfig | undefined {\n  return allTemplates.find((t) => t.slug === slug);\n}\n\nexport function getTemplatesByCategory(category: string): TemplateConfig[] {\n  return allTemplates.filter((t) => t.category === category);\n}\n\nexport function searchTemplates(query: string): TemplateConfig[] {\n  const lowerQuery = query.toLowerCase();\n  return allTemplates.filter(\n    (t) =>\n      t.name.toLowerCase().includes(lowerQuery) ||\n      t.slug.toLowerCase().includes(lowerQuery) ||\n      t.description.toLowerCase().includes(lowerQuery)\n  );\n}\n");
out = out.replace(/"([^(")"]+)":/g, "$1:");
fs_1.default.writeFileSync('lib/templates/registry.ts', out);
console.log("Thumbnails injected and layout components updated!");
