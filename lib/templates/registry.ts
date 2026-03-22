export interface TemplateConfig {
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


export const techTemplates: TemplateConfig[] = [
  {
    id: 1,
    category: "tech",
    name: "Modern Executive",
    slug: "modern-executive",
    description: "A distinct design optimized for Modern Executive professionals.",
    layoutType: "single-column",
    designStyle: "modern",
    colorSchemes: [
      {
        name: "Blue",
        primary: "#2563eb",
        secondary: "#1e40af",
        accent: "#dbeafe"
      }
    ],
    fontPair: {
      heading: "Playfair Display",
      body: "Source Sans 3"
    },
    hasPhoto: true,
    componentPath: "templates/layouts/layout-1",
    previewHeight: 600,
    mockDataVariation: "general",
    thumbnail: "/templates/template1.png"
  },
  {
    id: 9,
    category: "tech",
    name: "Marketing Pro",
    slug: "marketing-pro",
    description: "A distinct design optimized for Marketing Pro professionals.",
    layoutType: "single-column",
    designStyle: "modern",
    colorSchemes: [
      {
        name: "Blue",
        primary: "#2563eb",
        secondary: "#1e40af",
        accent: "#dbeafe"
      }
    ],
    fontPair: {
      heading: "Poppins",
      body: "Inter"
    },
    hasPhoto: false,
    componentPath: "templates/layouts/layout-9",
    previewHeight: 600,
    mockDataVariation: "general",
    thumbnail: "/templates/template9.png"
  },
  {
    id: 17,
    category: "tech",
    name: "Academic Scholar",
    slug: "academic-scholar",
    description: "A distinct design optimized for Academic Scholar professionals.",
    layoutType: "single-column",
    designStyle: "modern",
    colorSchemes: [
      {
        name: "Navy",
        primary: "#1E293B",
        secondary: "#334155",
        accent: "#475569"
      }
    ],
    fontPair: {
      heading: "Space Grotesk",
      body: "Inter"
    },
    hasPhoto: false,
    componentPath: "templates/layouts/layout-17",
    previewHeight: 600,
    mockDataVariation: "general",
    thumbnail: "/templates/template17.png"
  },
  {
    id: 25,
    category: "tech",
    name: "Systems Architect",
    slug: "systems-architect",
    description: "A distinct design optimized for Systems Architect professionals.",
    layoutType: "single-column",
    designStyle: "modern",
    colorSchemes: [
      {
        name: "Magenta",
        primary: "#F85ABB",
        secondary: "#18170C",
        accent: "#ec4899"
      }
    ],
    fontPair: {
      heading: "Oswald",
      body: "Lato"
    },
    hasPhoto: true,
    componentPath: "templates/layouts/layout-25",
    previewHeight: 600,
    mockDataVariation: "general",
    thumbnail: "/templates/template25.png"
  }
];
export const professionalTemplates: TemplateConfig[] = [
  {
    id: 2,
    category: "professional",
    name: "Clean Professional",
    slug: "clean-professional",
    description: "A distinct design optimized for Clean Professional professionals.",
    layoutType: "dual-column",
    designStyle: "modern",
    colorSchemes: [
      {
        name: "Vibrant",
        primary: "#5a806c",
        secondary: "#4ecdc4",
        accent: "#45b7d1"
      }
    ],
    fontPair: {
      heading: "Montserrat",
      body: "Open Sans"
    },
    hasPhoto: false,
    componentPath: "templates/layouts/layout-2",
    previewHeight: 600,
    mockDataVariation: "general",
    thumbnail: "/templates/template2.png"
  },
  {
    id: 10,
    category: "professional",
    name: "Design Lead",
    slug: "design-lead",
    description: "A distinct design optimized for Design Lead professionals.",
    layoutType: "dual-column",
    designStyle: "modern",
    colorSchemes: [
      {
        name: "Vibrant",
        primary: "#ff6b6b",
        secondary: "#4ecdc4",
        accent: "#45b7d1"
      }
    ],
    fontPair: {
      heading: "Playfair Display",
      body: "Source Sans 3"
    },
    hasPhoto: true,
    componentPath: "templates/layouts/layout-10",
    previewHeight: 600,
    mockDataVariation: "general",
    thumbnail: "/templates/template10.png"
  },
  {
    id: 18,
    category: "professional",
    name: "Graphic Artist",
    slug: "graphic-artist",
    description: "A distinct design optimized for Graphic Artist professionals.",
    layoutType: "dual-column",
    designStyle: "modern",
    colorSchemes: [
      {
        name: "Monochrome",
        primary: "#000000",
        secondary: "#333333",
        accent: "#666666"
      }
    ],
    fontPair: {
      heading: "Poppins",
      body: "Inter"
    },
    hasPhoto: false,
    componentPath: "templates/layouts/layout-18",
    previewHeight: 600,
    mockDataVariation: "general",
    thumbnail: "/templates/template18.png"
  },
  {
    id: 26,
    category: "professional",
    name: "Digital Marketer",
    slug: "digital-marketer",
    description: "A distinct design optimized for Digital Marketer professionals.",
    layoutType: "dual-column",
    designStyle: "modern",
    colorSchemes: [
      {
        name: "Vibrant",
        primary: "#0c3a76",
        secondary: "#FFFFFF",
        accent: "#5E6C7A",
      }
    ],
    fontPair: {
      heading: "Space Grotesk",
      body: "Inter"
    },
    hasPhoto: false,
    componentPath: "templates/layouts/layout-26",
    previewHeight: 600,
    mockDataVariation: "general",
    thumbnail: "/templates/template26.png"
  }
];
export const creativeTemplates: TemplateConfig[] = [
  {
    id: 3,
    category: "creative",
    name: "Creative Studio",
    slug: "creative-studio",
    description: "A distinct design optimized for Creative Studio professionals.",
    layoutType: "single-column",
    designStyle: "modern",
    colorSchemes: [
      {
        name: "Purple",
        primary: "#6089bf",
        secondary: "#7c3aed",
        accent: "#a78bfa"
      }
    ],
    fontPair: {
      heading: "Lora",
      body: "Merriweather"
    },
    hasPhoto: false,
    componentPath: "templates/layouts/layout-3",
    previewHeight: 600,
    mockDataVariation: "general",
    thumbnail: "/templates/template3.png"
  },
  {
    id: 11,
    category: "creative",
    name: "Software Engineer",
    slug: "software-engineer",
    description: "A distinct design optimized for Software Engineer professionals.",
    layoutType: "single-column",
    designStyle: "modern",
    colorSchemes: [
      {
        name: "Purple",
        primary: "#2e1065",
        secondary: "#7c3aed",
        accent: "#a78bfa"
      }
    ],
    fontPair: {
      heading: "Montserrat",
      body: "Open Sans"
    },
    hasPhoto: false,
    componentPath: "templates/layouts/layout-11",
    previewHeight: 600,
    mockDataVariation: "general",
    thumbnail: "/templates/template11.png"
  },
  {
    id: 19,
    category: "creative",
    name: "DevOps Specialist",
    slug: "devops-specialist",
    description: "A distinct design optimized for DevOps Specialist professionals.",
    layoutType: "single-column",
    designStyle: "modern",
    colorSchemes: [
      {
        name: "Monochrome",
        primary: "#000000",
        secondary: "#333333",
        accent: "#666666"
      }
    ],
    fontPair: {
      heading: "Playfair Display",
      body: "Source Sans 3"
    },
    hasPhoto: true,
    componentPath: "templates/layouts/layout-19",
    previewHeight: 600,
    mockDataVariation: "general",
    thumbnail: "/templates/template19.png"
  },
  {
    id: 27,
    category: "creative",
    name: "Account Executive",
    slug: "account-executive",
    description: "A distinct design optimized for Account Executive professionals.",
    layoutType: "single-column",
    designStyle: "modern",
    colorSchemes: [
      {
        name: "Purple",
        primary: "#A8928E",
        secondary: "#E4DAD8",
        accent: "#FFFFFF"
      }
    ],
    fontPair: {
      heading: "Poppins",
      body: "Inter"
    },
    hasPhoto: false,
    componentPath: "templates/layouts/layout-27",
    previewHeight: 600,
    mockDataVariation: "general",
    thumbnail: "/templates/template27.png"
  }
];
export const healthcareTemplates: TemplateConfig[] = [
  {
    id: 4,
    category: "healthcare",
    name: "Tech Innovator",
    slug: "tech-innovator",
    description: "A distinct design optimized for Tech Innovator professionals.",
    layoutType: "dual-column",
    designStyle: "modern",
    colorSchemes: [
      {
        name: "Orange",
        primary: "#c2410c",
        secondary: "#9a3412",
        accent: "#ffedd5"
      }
    ],
    fontPair: {
      heading: "Georgia",
      body: "Georgia"
    },
    hasPhoto: true,
    componentPath: "templates/layouts/layout-4",
    previewHeight: 600,
    mockDataVariation: "general",
    thumbnail: "/templates/template4.png"
  },
  {
    id: 12,
    category: "healthcare",
    name: "Product Manager",
    slug: "product-manager",
    description: "A distinct design optimized for Product Manager professionals.",
    layoutType: "dual-column",
    designStyle: "modern",
    colorSchemes: [
      {
        name: "Orange",
        primary: "#c2410c",
        secondary: "#9a3412",
        accent: "#ffedd5"
      }
    ],
    fontPair: {
      heading: "Lora",
      body: "Merriweather"
    },
    hasPhoto: false,
    componentPath: "templates/layouts/layout-12",
    previewHeight: 600,
    mockDataVariation: "general",
    thumbnail: "/templates/template12.png"
  },
  {
    id: 20,
    category: "healthcare",
    name: "Business Consultant",
    slug: "business-consultant",
    description: "A distinct design optimized for Business Consultant professionals.",
    layoutType: "dual-column",
    designStyle: "modern",
    colorSchemes: [
      {
        name: "Charcoal",
        primary: "#212529",
        secondary: "#343a40",
        accent: "#495057"
      }
    ],
    fontPair: {
      heading: "Montserrat",
      body: "Open Sans"
    },
    hasPhoto: false,
    componentPath: "templates/layouts/layout-20",
    previewHeight: 600,
    mockDataVariation: "general",
    thumbnail: "/templates/template20.png"
  },
  {
    id: 28,
    category: "healthcare",
    name: "Project Coordinator",
    slug: "project-coordinator",
    description: "A distinct design optimized for Project Coordinator professionals.",
    layoutType: "dual-column",
    designStyle: "modern",
    colorSchemes: [
      {
        name: "Orange",
        primary: "#000000",
        secondary: "#D9D9D9",
        accent: "#D9D9D9"
      }
    ],
    fontPair: {
      heading: "Playfair Display",
      body: "Source Sans 3"
    },
    hasPhoto: true,
    componentPath: "templates/layouts/layout-28",
    previewHeight: 600,
    mockDataVariation: "general",
    thumbnail: "/templates/template28.png"
  }
];
export const educationTemplates: TemplateConfig[] = [
  {
    id: 5,
    category: "education",
    name: "Classic Minimal",
    slug: "classic-minimal",
    description: "A distinct design optimized for Classic Minimal professionals.",
    layoutType: "single-column",
    designStyle: "modern",
    colorSchemes: [
      {
        name: "Blue",
        primary: "#2563eb",
        secondary: "#1e40af",
        accent: "#dbeafe"
      }
    ],
    fontPair: {
      heading: "Inter",
      body: "Inter"
    },
    hasPhoto: false,
    componentPath: "templates/layouts/layout-5",
    previewHeight: 600,
    mockDataVariation: "general",
    thumbnail: "/templates/template5.png"
  },
  {
    id: 13,
    category: "education",
    name: "UX Researcher",
    slug: "ux-researcher",
    description: "A distinct design optimized for UX Researcher professionals.",
    layoutType: "single-column",
    designStyle: "modern",
    colorSchemes: [
      {
        name: "Blue",
        primary: "#2563eb",
        secondary: "#1e40af",
        accent: "#dbeafe"
      }
    ],
    fontPair: {
      heading: "Georgia",
      body: "Georgia"
    },
    hasPhoto: true,
    componentPath: "templates/layouts/layout-13",
    previewHeight: 600,
    mockDataVariation: "general",
    thumbnail: "/templates/template13.png"
  },
  {
    id: 21,
    category: "education",
    name: "Operations Manager",
    slug: "operations-manager",
    description: "A distinct design optimized for Operations Manager professionals.",
    layoutType: "single-column",
    designStyle: "modern",
    colorSchemes: [
      {
        name: "Silver",
        primary: "#DFDFDF",
        secondary: "#e5e7eb",
        accent: "#9ca3af"
      }
    ],
    fontPair: {
      heading: "Lora",
      body: "Merriweather"
    },
    hasPhoto: false,
    componentPath: "templates/layouts/layout-21",
    previewHeight: 600,
    mockDataVariation: "general",
    thumbnail: "/templates/template21.png"
  },
  {
    id: 29,
    category: "education",
    name: "UI Developer",
    slug: "ui-developer",
    description: "A distinct design optimized for UI Developer professionals.",
    layoutType: "single-column",
    designStyle: "modern",
    colorSchemes: [
      {
        name: "Blue",
        primary: "#1D232E",
        secondary: "#D9D9D9",
        accent: "#FFFFFF"
      }
    ],
    fontPair: {
      heading: "Montserrat",
      body: "Open Sans"
    },
    hasPhoto: false,
    componentPath: "templates/layouts/layout-29",
    previewHeight: 600,
    mockDataVariation: "general",
    thumbnail: "/templates/template29.png"
  }
];
export const minimalTemplates: TemplateConfig[] = [
  {
    id: 6,
    category: "minimal",
    name: "Bold Statement",
    slug: "bold-statement",
    description: "A distinct design optimized for Bold Statement professionals.",
    layoutType: "dual-column",
    designStyle: "modern",
    colorSchemes: [
      {
        name: "Vibrant",
        primary: "#ff6b6b",
        secondary: "#4ecdc4",
        accent: "#45b7d1"
      }
    ],
    fontPair: {
      heading: "Roboto Slab",
      body: "Roboto"
    },
    hasPhoto: false,
    componentPath: "templates/layouts/layout-6",
    previewHeight: 600,
    mockDataVariation: "general",
    thumbnail: "/templates/template6.png"
  },
  {
    id: 14,
    category: "minimal",
    name: "Sales Director",
    slug: "sales-director",
    description: "A distinct design optimized for Sales Director professionals.",
    layoutType: "dual-column",
    designStyle: "modern",
    colorSchemes: [
      {
        name: "Vibrant",
        primary: "#ff6b6b",
        secondary: "#4ecdc4",
        accent: "#45b7d1"
      }
    ],
    fontPair: {
      heading: "Inter",
      body: "Inter"
    },
    hasPhoto: false,
    componentPath: "templates/layouts/layout-14",
    previewHeight: 600,
    mockDataVariation: "general",
    thumbnail: "/templates/template14.png"
  },
  {
    id: 22,
    category: "minimal",
    name: "Content Creator",
    slug: "content-creator",
    description: "A distinct design optimized for Content Creator professionals.",
    layoutType: "dual-column",
    designStyle: "modern",
    colorSchemes: [
      {
        name: "Monochrome",
        primary: "#000000",
        secondary: "#111827",
        accent: "#374151"
      }
    ],
    fontPair: {
      heading: "Georgia",
      body: "Georgia"
    },
    hasPhoto: true,
    componentPath: "templates/layouts/layout-22",
    previewHeight: 600,
    mockDataVariation: "general",
    thumbnail: "/templates/template22.png"
  },
  {
    id: 30,
    category: "minimal",
    name: "Brand Strategist",
    slug: "brand-strategist",
    description: "A distinct design optimized for Brand Strategist professionals.",
    layoutType: "dual-column",
    designStyle: "modern",
    colorSchemes: [
      {
        name: "Vibrant",
        primary: "#ff6b6b",
        secondary: "#4ecdc4",
        accent: "#45b7d1"
      }
    ],
    fontPair: {
      heading: "Lora",
      body: "Merriweather"
    },
    hasPhoto: false,
    componentPath: "templates/layouts/layout-30",
    previewHeight: 600,
    mockDataVariation: "general",
    thumbnail: "/templates/template30.png"
  }
];
export const modernTemplates: TemplateConfig[] = [
  {
    id: 7,
    category: "modern",
    name: "Elegant Formal",
    slug: "elegant-formal",
    description: "A distinct design optimized for Elegant Formal professionals.",
    layoutType: "single-column",
    designStyle: "modern",
    colorSchemes: [
      {
        name: "Purple",
        primary: "#2e1065",
        secondary: "#7c3aed",
        accent: "#a78bfa"
      }
    ],
    fontPair: {
      heading: "Oswald",
      body: "Lato"
    },
    hasPhoto: true,
    componentPath: "templates/layouts/layout-7",
    previewHeight: 600,
    mockDataVariation: "general",
    thumbnail: "/templates/template7.png"
  },
  {
    id: 15,
    category: "modern",
    name: "Financial Analyst",
    slug: "financial-analyst",
    description: "A distinct design optimized for Financial Analyst professionals.",
    layoutType: "single-column",
    designStyle: "modern",
    colorSchemes: [
      {
        name: "Purple",
        primary: "#2e1065",
        secondary: "#7c3aed",
        accent: "#a78bfa"
      }
    ],
    fontPair: {
      heading: "Roboto Slab",
      body: "Roboto"
    },
    hasPhoto: false,
    componentPath: "templates/layouts/layout-15",
    previewHeight: 600,
    mockDataVariation: "general",
    thumbnail: "/templates/template15.png"
  },
  {
    id: 23,
    category: "modern",
    name: "Legal Counsel",
    slug: "legal-counsel",
    description: "A distinct design optimized for Legal Counsel professionals.",
    layoutType: "single-column",
    designStyle: "modern",
    colorSchemes: [
      {
        name: "Medical Blue",
        primary: "#2878AB",
        secondary: "#1e3a8a",
        accent: "#E9FAF9"
      }
    ],
    fontPair: {
      heading: "Inter",
      body: "Inter"
    },
    hasPhoto: false,
    componentPath: "templates/layouts/layout-23",
    previewHeight: 600,
    mockDataVariation: "general",
    thumbnail: "/templates/template23.png"
  },
];
export const industryTemplates: TemplateConfig[] = [
  {
    id: 8,
    category: "industry",
    name: "Data Science",
    slug: "data-science",
    description: "A distinct design optimized for Data Science professionals.",
    layoutType: "dual-column",
    designStyle: "modern",
    colorSchemes: [
      {
        name: "Orange",
        primary: "#c2410c",
        secondary: "#9a3412",
        accent: "#ffedd5"
      }
    ],
    fontPair: {
      heading: "Space Grotesk",
      body: "Inter"
    },
    hasPhoto: false,
    componentPath: "templates/layouts/layout-8",
    previewHeight: 600,
    mockDataVariation: "general",
    thumbnail: "/templates/template8.png"
  },
  {
    id: 16,
    category: "industry",
    name: "Healthcare Admin",
    slug: "healthcare-admin",
    description: "A distinct design optimized for Healthcare Admin professionals.",
    layoutType: "dual-column",
    designStyle: "modern",
    colorSchemes: [
      {
        name: "Navy",
        primary: "#0E2A47",
        secondary: "#1B375F",
        accent: "#3b82f6"
      }
    ],
    fontPair: {
      heading: "Oswald",
      body: "Lato"
    },
    hasPhoto: true,
    componentPath: "templates/layouts/layout-16",
    previewHeight: 600,
    mockDataVariation: "general",
    thumbnail: "/templates/template16.png"
  },
  {
    id: 24,
    category: "industry",
    name: "HR Specialist",
    slug: "hr-specialist",
    description: "A distinct design optimized for HR Specialist professionals.",
    layoutType: "dual-column",
    designStyle: "modern",
    colorSchemes: [
      {
        name: "Dark Gray",
        primary: "#343434",
        secondary: "#1f2937",
        accent: "#4b5563"
      }
    ],
    fontPair: {
      heading: "Roboto Slab",
      body: "Roboto"
    },
    hasPhoto: false,
    componentPath: "templates/layouts/layout-24",
    previewHeight: 600,
    mockDataVariation: "general",
    thumbnail: "/templates/template24.png"
  }
];

export const allTemplates: TemplateConfig[] = [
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
