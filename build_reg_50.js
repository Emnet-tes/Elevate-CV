"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var fs_1 = require("fs");
var components = [
    'templates/tech/modern-tech',
    'templates/minimal/ats-safe',
    'templates/professional/executive',
    'templates/modern/sidebar-accent',
    'templates/minimal/clean-minimalist',
    'templates/creative/colorful-blocks',
    'templates/professional/two-column',
    'templates/modern/timeline'
];
var fontPairs = [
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
var colorSchemes = [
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
var categories = ['tech', 'professional', 'creative', 'healthcare', 'education', 'minimal', 'modern', 'industry'];
var templateNames = [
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
var templates = [];
for (var i = 0; i < 50; i++) {
    var tId = i + 1;
    var name_1 = templateNames[i];
    var colorScheme = colorSchemes[(i * 3) % colorSchemes.length];
    if (tId === 16)
        colorScheme = { name: "Navy", primary: "#0E2A47", secondary: "#1B375F", accent: "#3b82f6" };
    if (tId === 17)
        colorScheme = { name: "Navy", primary: "#1E293B", secondary: "#334155", accent: "#475569" };
    if (tId === 18)
        colorScheme = { name: "Monochrome", primary: "#000000", secondary: "#333333", accent: "#666666" };
    if (tId === 19)
        colorScheme = { name: "Monochrome", primary: "#000000", secondary: "#333333", accent: "#666666" };
    if (tId === 20)
        colorScheme = { name: "Charcoal", primary: "#212529", secondary: "#343a40", accent: "#495057" };
    if (tId === 21)
        colorScheme = { name: "Silver", primary: "#DFDFDF", secondary: "#e5e7eb", accent: "#9ca3af" };
    if (tId === 22)
        colorScheme = { name: "Monochrome", primary: "#000000", secondary: "#111827", accent: "#374151" };
    if (tId === 23)
        colorScheme = { name: "Medical Blue", primary: "#2878AB", secondary: "#1e3a8a", accent: "#E9FAF9" };
    if (tId === 24)
        colorScheme = { name: "Dark Gray", primary: "#343434", secondary: "#1f2937", accent: "#4b5563" };
    if (tId === 25)
        colorScheme = { name: "Magenta", primary: "#F85ABB", secondary: "#18170C", accent: "#ec4899" };
    templates.push({
        id: tId,
        category: categories[i % categories.length],
        name: name_1,
        slug: name_1.toLowerCase().replace(/ /g, '-'),
        description: "A distinct design optimized for ".concat(name_1, " professionals."),
        layoutType: i % 2 === 0 ? 'single-column' : 'dual-column',
        designStyle: 'modern',
        colorSchemes: [colorScheme],
        fontPair: fontPairs[(i * 2 + 1) % fontPairs.length],
        hasPhoto: i % 3 === 0,
        componentPath: tId <= 40 ? "templates/layouts/layout-".concat(tId) : components[i % components.length],
        previewHeight: 600,
        mockDataVariation: 'general',
        thumbnail: "/templates/template-v2-".concat(tId, ".png")
    });
}
var featured = templates.slice(0, 5);
var out = "export interface TemplateConfig {\n  id: number;\n  category: 'tech' | 'professional' | 'creative' | 'healthcare' | 'education' | 'minimal' | 'modern' | 'industry';\n  name: string;\n  slug: string;\n  description: string;\n  layoutType: 'single-column' | 'dual-column' | 'three-column' | 'sidebar';\n  designStyle: 'modern' | 'minimal' | 'traditional' | 'creative';\n  colorSchemes: Array<{ name: string; primary: string; secondary: string; accent: string }>;\n  fontPair: { heading: string; body: string };\n  hasPhoto: boolean;\n  componentPath: string;\n  previewHeight: number;\n  mockDataVariation: string;\n  thumbnail?: string;\n}\n\nexport const featuredTemplates: TemplateConfig[] = ".concat(JSON.stringify(featured, null, 2), ";\n\nexport const techTemplates: TemplateConfig[] = ").concat(JSON.stringify(templates.filter(function (t) { return t.category === 'tech'; }), null, 2), ";\nexport const professionalTemplates: TemplateConfig[] = ").concat(JSON.stringify(templates.filter(function (t) { return t.category === 'professional'; }), null, 2), ";\nexport const creativeTemplates: TemplateConfig[] = ").concat(JSON.stringify(templates.filter(function (t) { return t.category === 'creative'; }), null, 2), ";\nexport const healthcareTemplates: TemplateConfig[] = ").concat(JSON.stringify(templates.filter(function (t) { return t.category === 'healthcare'; }), null, 2), ";\nexport const educationTemplates: TemplateConfig[] = ").concat(JSON.stringify(templates.filter(function (t) { return t.category === 'education'; }), null, 2), ";\nexport const minimalTemplates: TemplateConfig[] = ").concat(JSON.stringify(templates.filter(function (t) { return t.category === 'minimal'; }), null, 2), ";\nexport const modernTemplates: TemplateConfig[] = ").concat(JSON.stringify(templates.filter(function (t) { return t.category === 'modern'; }), null, 2), ";\nexport const industryTemplates: TemplateConfig[] = ").concat(JSON.stringify(templates.filter(function (t) { return t.category === 'industry'; }), null, 2), ";\n\nexport const allTemplates: TemplateConfig[] = [\n  ...featuredTemplates,\n  ...techTemplates,\n  ...professionalTemplates,\n  ...creativeTemplates,\n  ...healthcareTemplates,\n  ...educationTemplates,\n  ...minimalTemplates,\n  ...modernTemplates,\n  ...industryTemplates,\n];\n\nexport const templatesByCategory = {\n  tech: techTemplates,\n  professional: professionalTemplates,\n  creative: creativeTemplates,\n  healthcare: healthcareTemplates,\n  education: educationTemplates,\n  minimal: minimalTemplates,\n  modern: modernTemplates,\n  industry: industryTemplates,\n};\n\nexport function getTemplateById(id: number): TemplateConfig | undefined {\n  return allTemplates.find((t) => t.id === id);\n}\n\nexport function getTemplateBySlug(slug: string): TemplateConfig | undefined {\n  return allTemplates.find((t) => t.slug === slug);\n}\n\nexport function getTemplatesByCategory(category: string): TemplateConfig[] {\n  return allTemplates.filter((t) => t.category === category);\n}\n\nexport function searchTemplates(query: string): TemplateConfig[] {\n  const lowerQuery = query.toLowerCase();\n  return allTemplates.filter(\n    (t) =>\n      t.name.toLowerCase().includes(lowerQuery) ||\n      t.slug.toLowerCase().includes(lowerQuery) ||\n      t.description.toLowerCase().includes(lowerQuery)\n  );\n}\n");
out = out.replace(/"([^(")"]+)":/g, "$1:");
fs_1.default.writeFileSync('lib/templates/registry.ts', out);
console.log("Registry modified successfully. Total distinct templates: 50");
