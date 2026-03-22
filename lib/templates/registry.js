"use strict";
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.templatesByCategory = exports.allTemplates = exports.industryTemplates = exports.modernTemplates = exports.minimalTemplates = exports.educationTemplates = exports.healthcareTemplates = exports.creativeTemplates = exports.professionalTemplates = exports.techTemplates = exports.featuredTemplates = void 0;
exports.getTemplateById = getTemplateById;
exports.getTemplateBySlug = getTemplateBySlug;
exports.getTemplatesByCategory = getTemplatesByCategory;
exports.searchTemplates = searchTemplates;
exports.featuredTemplates = [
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
        thumbnail: "/images/template1.png"
    },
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
                primary: "#ff6b6b",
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
        thumbnail: "/images/template2.jpeg"
    },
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
                primary: "#2e1065",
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
        thumbnail: "/images/template3.jpeg"
    },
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
        thumbnail: "/images/template4.jpeg"
    },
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
        thumbnail: "/images/template5.jpeg"
    }
];
exports.techTemplates = [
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
        thumbnail: "/images/template1.png"
    },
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
        thumbnail: "/images/template1.png"
    },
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
        thumbnail: "/images/template1.png"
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
        componentPath: "templates/tech/modern-tech",
        previewHeight: 600,
        mockDataVariation: "general",
        thumbnail: "/images/template9.jpeg"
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
                name: "Blue",
                primary: "#2563eb",
                secondary: "#1e40af",
                accent: "#dbeafe"
            }
        ],
        fontPair: {
            heading: "Space Grotesk",
            body: "Inter"
        },
        hasPhoto: false,
        componentPath: "templates/tech/modern-tech",
        previewHeight: 600,
        mockDataVariation: "general",
        thumbnail: "/images/template17.jpeg"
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
                name: "Blue",
                primary: "#2563eb",
                secondary: "#1e40af",
                accent: "#dbeafe"
            }
        ],
        fontPair: {
            heading: "Oswald",
            body: "Lato"
        },
        hasPhoto: true,
        componentPath: "templates/tech/modern-tech",
        previewHeight: 600,
        mockDataVariation: "general",
        thumbnail: "/images/template25.jpeg"
    },
    {
        id: 33,
        category: "tech",
        name: "Art Director",
        slug: "art-director",
        description: "A distinct design optimized for Art Director professionals.",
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
            heading: "Roboto Slab",
            body: "Roboto"
        },
        hasPhoto: false,
        componentPath: "templates/tech/modern-tech",
        previewHeight: 600,
        mockDataVariation: "general",
        thumbnail: "/images/template33.jpeg"
    },
    {
        id: 41,
        category: "tech",
        name: "Executive Assistant",
        slug: "executive-assistant",
        description: "A distinct design optimized for Executive Assistant professionals.",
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
        componentPath: "templates/tech/modern-tech",
        previewHeight: 600,
        mockDataVariation: "general",
        thumbnail: "/templates/template-41.png"
    },
    {
        id: 49,
        category: "tech",
        name: "Logistics Manager",
        slug: "logistics-manager",
        description: "A distinct design optimized for Logistics Manager professionals.",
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
        componentPath: "templates/tech/modern-tech",
        previewHeight: 600,
        mockDataVariation: "general",
        thumbnail: "/templates/template-49.png"
    }
];
exports.professionalTemplates = [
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
                primary: "#ff6b6b",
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
        thumbnail: "/images/template2.jpeg"
    },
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
                primary: "#ff6b6b",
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
        thumbnail: "/images/template2.jpeg"
    },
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
                primary: "#ff6b6b",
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
        thumbnail: "/images/template2.jpeg"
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
        componentPath: "templates/minimal/ats-safe",
        previewHeight: 600,
        mockDataVariation: "general",
        thumbnail: "/images/template10.jpeg"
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
                name: "Vibrant",
                primary: "#ff6b6b",
                secondary: "#4ecdc4",
                accent: "#45b7d1"
            }
        ],
        fontPair: {
            heading: "Poppins",
            body: "Inter"
        },
        hasPhoto: false,
        componentPath: "templates/minimal/ats-safe",
        previewHeight: 600,
        mockDataVariation: "general",
        thumbnail: "/images/template18.jpeg"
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
                primary: "#ff6b6b",
                secondary: "#4ecdc4",
                accent: "#45b7d1"
            }
        ],
        fontPair: {
            heading: "Space Grotesk",
            body: "Inter"
        },
        hasPhoto: false,
        componentPath: "templates/minimal/ats-safe",
        previewHeight: 600,
        mockDataVariation: "general",
        thumbnail: "/images/template26.jpeg"
    },
    {
        id: 34,
        category: "professional",
        name: "Investment Banker",
        slug: "investment-banker",
        description: "A distinct design optimized for Investment Banker professionals.",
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
            heading: "Oswald",
            body: "Lato"
        },
        hasPhoto: true,
        componentPath: "templates/minimal/ats-safe",
        previewHeight: 600,
        mockDataVariation: "general",
        thumbnail: "/images/template34.jpeg"
    },
    {
        id: 42,
        category: "professional",
        name: "Network Admin",
        slug: "network-admin",
        description: "A distinct design optimized for Network Admin professionals.",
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
        componentPath: "templates/minimal/ats-safe",
        previewHeight: 600,
        mockDataVariation: "general",
        thumbnail: "/templates/template-42.png"
    },
    {
        id: 50,
        category: "professional",
        name: "Chief Financial Officer",
        slug: "chief-financial-officer",
        description: "A distinct design optimized for Chief Financial Officer professionals.",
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
        componentPath: "templates/minimal/ats-safe",
        previewHeight: 600,
        mockDataVariation: "general",
        thumbnail: "/templates/template-50.png"
    }
];
exports.creativeTemplates = [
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
                primary: "#2e1065",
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
        thumbnail: "/images/template3.jpeg"
    },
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
                primary: "#2e1065",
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
        thumbnail: "/images/template3.jpeg"
    },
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
                primary: "#2e1065",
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
        thumbnail: "/images/template3.jpeg"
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
        componentPath: "templates/professional/executive",
        previewHeight: 600,
        mockDataVariation: "general",
        thumbnail: "/images/template11.jpeg"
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
                name: "Purple",
                primary: "#2e1065",
                secondary: "#7c3aed",
                accent: "#a78bfa"
            }
        ],
        fontPair: {
            heading: "Playfair Display",
            body: "Source Sans 3"
        },
        hasPhoto: true,
        componentPath: "templates/professional/executive",
        previewHeight: 600,
        mockDataVariation: "general",
        thumbnail: "/images/template19.png"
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
                primary: "#2e1065",
                secondary: "#7c3aed",
                accent: "#a78bfa"
            }
        ],
        fontPair: {
            heading: "Poppins",
            body: "Inter"
        },
        hasPhoto: false,
        componentPath: "templates/professional/executive",
        previewHeight: 600,
        mockDataVariation: "general",
        thumbnail: "/images/template27.jpeg"
    },
    {
        id: 35,
        category: "creative",
        name: "Customer Success",
        slug: "customer-success",
        description: "A distinct design optimized for Customer Success professionals.",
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
            heading: "Space Grotesk",
            body: "Inter"
        },
        hasPhoto: false,
        componentPath: "templates/professional/executive",
        previewHeight: 600,
        mockDataVariation: "general",
        thumbnail: "/images/template35.jpeg"
    },
    {
        id: 43,
        category: "creative",
        name: "Copywriter",
        slug: "copywriter",
        description: "A distinct design optimized for Copywriter professionals.",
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
        componentPath: "templates/professional/executive",
        previewHeight: 600,
        mockDataVariation: "general",
        thumbnail: "/templates/template-43.png"
    }
];
exports.healthcareTemplates = [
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
        thumbnail: "/images/template4.jpeg"
    },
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
        thumbnail: "/images/template4.jpeg"
    },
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
        thumbnail: "/images/template4.jpeg"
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
        componentPath: "templates/modern/sidebar-accent",
        previewHeight: 600,
        mockDataVariation: "general",
        thumbnail: "/images/template12.jpeg"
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
                name: "Orange",
                primary: "#c2410c",
                secondary: "#9a3412",
                accent: "#ffedd5"
            }
        ],
        fontPair: {
            heading: "Montserrat",
            body: "Open Sans"
        },
        hasPhoto: false,
        componentPath: "templates/modern/sidebar-accent",
        previewHeight: 600,
        mockDataVariation: "general",
        thumbnail: "/images/template20.jpeg"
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
                primary: "#c2410c",
                secondary: "#9a3412",
                accent: "#ffedd5"
            }
        ],
        fontPair: {
            heading: "Playfair Display",
            body: "Source Sans 3"
        },
        hasPhoto: true,
        componentPath: "templates/modern/sidebar-accent",
        previewHeight: 600,
        mockDataVariation: "general",
        thumbnail: "/images/template28.png"
    },
    {
        id: 36,
        category: "healthcare",
        name: "Supply Chain",
        slug: "supply-chain",
        description: "A distinct design optimized for Supply Chain professionals.",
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
            heading: "Poppins",
            body: "Inter"
        },
        hasPhoto: false,
        componentPath: "templates/modern/sidebar-accent",
        previewHeight: 600,
        mockDataVariation: "general",
        thumbnail: "/templates/template-36.png"
    },
    {
        id: 44,
        category: "healthcare",
        name: "Scrum Master",
        slug: "scrum-master",
        description: "A distinct design optimized for Scrum Master professionals.",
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
        componentPath: "templates/modern/sidebar-accent",
        previewHeight: 600,
        mockDataVariation: "general",
        thumbnail: "/templates/template-44.png"
    }
];
exports.educationTemplates = [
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
        thumbnail: "/images/template5.jpeg"
    },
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
        thumbnail: "/images/template5.jpeg"
    },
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
        thumbnail: "/images/template5.jpeg"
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
        componentPath: "templates/minimal/clean-minimalist",
        previewHeight: 600,
        mockDataVariation: "general",
        thumbnail: "/images/template13.jpeg"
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
                name: "Blue",
                primary: "#2563eb",
                secondary: "#1e40af",
                accent: "#dbeafe"
            }
        ],
        fontPair: {
            heading: "Lora",
            body: "Merriweather"
        },
        hasPhoto: false,
        componentPath: "templates/minimal/clean-minimalist",
        previewHeight: 600,
        mockDataVariation: "general",
        thumbnail: "/images/template21.png"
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
                primary: "#2563eb",
                secondary: "#1e40af",
                accent: "#dbeafe"
            }
        ],
        fontPair: {
            heading: "Montserrat",
            body: "Open Sans"
        },
        hasPhoto: false,
        componentPath: "templates/minimal/clean-minimalist",
        previewHeight: 600,
        mockDataVariation: "general",
        thumbnail: "/images/template29.jpeg"
    },
    {
        id: 37,
        category: "education",
        name: "Public Relations",
        slug: "public-relations",
        description: "A distinct design optimized for Public Relations professionals.",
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
        componentPath: "templates/minimal/clean-minimalist",
        previewHeight: 600,
        mockDataVariation: "general",
        thumbnail: "/templates/template-37.png"
    },
    {
        id: 45,
        category: "education",
        name: "Compliance Officer",
        slug: "compliance-officer",
        description: "A distinct design optimized for Compliance Officer professionals.",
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
        componentPath: "templates/minimal/clean-minimalist",
        previewHeight: 600,
        mockDataVariation: "general",
        thumbnail: "/templates/template-45.png"
    }
];
exports.minimalTemplates = [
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
        componentPath: "templates/creative/colorful-blocks",
        previewHeight: 600,
        mockDataVariation: "general",
        thumbnail: "/images/template6.png"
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
        componentPath: "templates/creative/colorful-blocks",
        previewHeight: 600,
        mockDataVariation: "general",
        thumbnail: "/images/template14.jpeg"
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
                name: "Vibrant",
                primary: "#ff6b6b",
                secondary: "#4ecdc4",
                accent: "#45b7d1"
            }
        ],
        fontPair: {
            heading: "Georgia",
            body: "Georgia"
        },
        hasPhoto: true,
        componentPath: "templates/creative/colorful-blocks",
        previewHeight: 600,
        mockDataVariation: "general",
        thumbnail: "/images/template22.jpeg"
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
        componentPath: "templates/creative/colorful-blocks",
        previewHeight: 600,
        mockDataVariation: "general",
        thumbnail: "/images/template30.jpeg"
    },
    {
        id: 38,
        category: "minimal",
        name: "Machine Learning",
        slug: "machine-learning",
        description: "A distinct design optimized for Machine Learning professionals.",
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
            heading: "Montserrat",
            body: "Open Sans"
        },
        hasPhoto: false,
        componentPath: "templates/creative/colorful-blocks",
        previewHeight: 600,
        mockDataVariation: "general",
        thumbnail: "/templates/template-38.png"
    },
    {
        id: 46,
        category: "minimal",
        name: "Quality Assurance",
        slug: "quality-assurance",
        description: "A distinct design optimized for Quality Assurance professionals.",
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
        componentPath: "templates/creative/colorful-blocks",
        previewHeight: 600,
        mockDataVariation: "general",
        thumbnail: "/templates/template-46.png"
    }
];
exports.modernTemplates = [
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
        componentPath: "templates/professional/two-column",
        previewHeight: 600,
        mockDataVariation: "general",
        thumbnail: "/images/template7.jpeg"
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
        componentPath: "templates/professional/two-column",
        previewHeight: 600,
        mockDataVariation: "general",
        thumbnail: "/images/template15.jpeg"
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
                name: "Purple",
                primary: "#2e1065",
                secondary: "#7c3aed",
                accent: "#a78bfa"
            }
        ],
        fontPair: {
            heading: "Inter",
            body: "Inter"
        },
        hasPhoto: false,
        componentPath: "templates/professional/two-column",
        previewHeight: 600,
        mockDataVariation: "general",
        thumbnail: "/images/template23.jpeg"
    },
    {
        id: 31,
        category: "modern",
        name: "Data Analyst",
        slug: "data-analyst",
        description: "A distinct design optimized for Data Analyst professionals.",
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
            heading: "Georgia",
            body: "Georgia"
        },
        hasPhoto: true,
        componentPath: "templates/professional/two-column",
        previewHeight: 600,
        mockDataVariation: "general",
        thumbnail: "/images/template31.png"
    },
    {
        id: 39,
        category: "modern",
        name: "Event Planner",
        slug: "event-planner",
        description: "A distinct design optimized for Event Planner professionals.",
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
            heading: "Lora",
            body: "Merriweather"
        },
        hasPhoto: false,
        componentPath: "templates/professional/two-column",
        previewHeight: 600,
        mockDataVariation: "general",
        thumbnail: "/templates/template-39.png"
    },
    {
        id: 47,
        category: "modern",
        name: "Interior Designer",
        slug: "interior-designer",
        description: "A distinct design optimized for Interior Designer professionals.",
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
        componentPath: "templates/professional/two-column",
        previewHeight: 600,
        mockDataVariation: "general",
        thumbnail: "/templates/template-47.png"
    }
];
exports.industryTemplates = [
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
        componentPath: "templates/modern/timeline",
        previewHeight: 600,
        mockDataVariation: "general",
        thumbnail: "/images/template8.jpeg"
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
                name: "Orange",
                primary: "#c2410c",
                secondary: "#9a3412",
                accent: "#ffedd5"
            }
        ],
        fontPair: {
            heading: "Oswald",
            body: "Lato"
        },
        hasPhoto: true,
        componentPath: "templates/modern/timeline",
        previewHeight: 600,
        mockDataVariation: "general",
        thumbnail: "/images/template16.jpeg"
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
                name: "Orange",
                primary: "#c2410c",
                secondary: "#9a3412",
                accent: "#ffedd5"
            }
        ],
        fontPair: {
            heading: "Roboto Slab",
            body: "Roboto"
        },
        hasPhoto: false,
        componentPath: "templates/modern/timeline",
        previewHeight: 600,
        mockDataVariation: "general",
        thumbnail: "/images/template24.jpeg"
    },
    {
        id: 32,
        category: "industry",
        name: "Cloud Engineer",
        slug: "cloud-engineer",
        description: "A distinct design optimized for Cloud Engineer professionals.",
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
            heading: "Inter",
            body: "Inter"
        },
        hasPhoto: false,
        componentPath: "templates/modern/timeline",
        previewHeight: 600,
        mockDataVariation: "general",
        thumbnail: "/images/template32.jpeg"
    },
    {
        id: 40,
        category: "industry",
        name: "Real Estate",
        slug: "real-estate",
        description: "A distinct design optimized for Real Estate professionals.",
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
        componentPath: "templates/modern/timeline",
        previewHeight: 600,
        mockDataVariation: "general",
        thumbnail: "/templates/template-40.png"
    },
    {
        id: 48,
        category: "industry",
        name: "Cybersecurity",
        slug: "cybersecurity",
        description: "A distinct design optimized for Cybersecurity professionals.",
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
        componentPath: "templates/modern/timeline",
        previewHeight: 600,
        mockDataVariation: "general",
        thumbnail: "/templates/template-48.png"
    }
];
exports.allTemplates = __spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray([], exports.featuredTemplates, true), exports.techTemplates, true), exports.professionalTemplates, true), exports.creativeTemplates, true), exports.healthcareTemplates, true), exports.educationTemplates, true), exports.minimalTemplates, true), exports.modernTemplates, true), exports.industryTemplates, true);
exports.templatesByCategory = {
    tech: exports.techTemplates,
    professional: exports.professionalTemplates,
    creative: exports.creativeTemplates,
    healthcare: exports.healthcareTemplates,
    education: exports.educationTemplates,
    minimal: exports.minimalTemplates,
    modern: exports.modernTemplates,
    industry: exports.industryTemplates,
};
function getTemplateById(id) {
    return exports.allTemplates.find(function (t) { return t.id === id; });
}
function getTemplateBySlug(slug) {
    return exports.allTemplates.find(function (t) { return t.slug === slug; });
}
function getTemplatesByCategory(category) {
    return exports.allTemplates.filter(function (t) { return t.category === category; });
}
function searchTemplates(query) {
    var lowerQuery = query.toLowerCase();
    return exports.allTemplates.filter(function (t) {
        return t.name.toLowerCase().includes(lowerQuery) ||
            t.slug.toLowerCase().includes(lowerQuery) ||
            t.description.toLowerCase().includes(lowerQuery);
    });
}
