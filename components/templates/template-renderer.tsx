'use client';

import dynamic from 'next/dynamic';
import { CVData } from '@/lib/mock-data';
import { TemplateConfig } from '@/lib/templates/registry';

interface TemplateRendererProps {
  template: TemplateConfig;
  data: CVData;
  preview?: boolean;
}

// Dynamically import templates
const templateMap: Record<string, any> = {
  'templates/tech/modern-tech': dynamic(() => import('./tech/modern-tech').then(m => ({ default: m.ModernTechTemplate }))),
  'templates/minimal/ats-safe': dynamic(() => import('./minimal/ats-safe').then(m => ({ default: m.ATSSafeTemplate }))),
  'templates/professional/executive': dynamic(() => import('./professional/executive').then(m => ({ default: m.ExecutiveTemplate }))),
  'templates/modern/sidebar-accent': dynamic(() => import('./modern/sidebar-accent').then(m => ({ default: m.SidebarAccentTemplate }))),
  'templates/minimal/clean-minimalist': dynamic(() => import('./minimal/clean-minimalist').then(m => ({ default: m.CleanMinimalistTemplate }))),
  'templates/creative/colorful-blocks': dynamic(() => import('./creative/colorful-blocks').then(m => ({ default: m.ColorfulBlocksTemplate }))),
  'templates/professional/two-column': dynamic(() => import('./professional/two-column').then(m => ({ default: m.TwoColumnTemplate }))),
  'templates/modern/timeline': dynamic(() => import('./modern/timeline').then(m => ({ default: m.TimelineTemplate }))),
  
  // Custom Implementation Phase 1
  'templates/layouts/layout-1': dynamic(() => import('./layouts/layout-1').then(m => ({ default: m.Layout1 }))),
  'templates/layouts/layout-2': dynamic(() => import('./layouts/layout-2').then(m => ({ default: m.Layout2 }))),
  'templates/layouts/layout-3': dynamic(() => import('./layouts/layout-3').then(m => ({ default: m.Layout3 }))),
  'templates/layouts/layout-4': dynamic(() => import('./layouts/layout-4').then(m => ({ default: m.Layout4 }))),
  'templates/layouts/layout-5': dynamic(() => import('./layouts/layout-5').then(m => ({ default: m.Layout5 }))),
  'templates/layouts/layout-6': dynamic(() => import('./layouts/layout-6').then(m => ({ default: m.Layout6 }))),
  'templates/layouts/layout-7': dynamic(() => import('./layouts/layout-7').then(m => ({ default: m.Layout7 }))),
  'templates/layouts/layout-8': dynamic(() => import('./layouts/layout-8').then(m => ({ default: m.Layout8 }))),
  'templates/layouts/layout-9': dynamic(() => import('./layouts/layout-9').then(m => ({ default: m.Layout9 }))),
  'templates/layouts/layout-10': dynamic(() => import('./layouts/layout-10').then(m => ({ default: m.Layout10 }))),
  'templates/layouts/layout-11': dynamic(() => import('./layouts/layout-11').then(m => ({ default: m.Layout11 }))),
  'templates/layouts/layout-12': dynamic(() => import('./layouts/layout-12').then(m => ({ default: m.Layout12 }))),
  'templates/layouts/layout-13': dynamic(() => import('./layouts/layout-13').then(m => ({ default: m.Layout13 }))),
  'templates/layouts/layout-16': dynamic(() => import('./layouts/layout-16').then(m => ({ default: m.Layout16 }))),
  'templates/layouts/layout-17': dynamic(() => import('./layouts/layout-17').then(m => ({ default: m.Layout17 }))),
  'templates/layouts/layout-18': dynamic(() => import('./layouts/layout-18').then(m => ({ default: m.Layout18 }))),
  'templates/layouts/layout-19': dynamic(() => import('./layouts/layout-19').then(m => ({ default: m.Layout19 }))),
  'templates/layouts/layout-20': dynamic(() => import('./layouts/layout-20').then(m => ({ default: m.Layout20 }))),
  'templates/layouts/layout-21': dynamic(() => import('./layouts/layout-21').then(m => ({ default: m.Layout21 }))),
  'templates/layouts/layout-22': dynamic(() => import('./layouts/layout-22').then(m => ({ default: m.Layout22 }))),
  'templates/layouts/layout-23': dynamic(() => import('./layouts/layout-23').then(m => ({ default: m.Layout23 }))),
  'templates/layouts/layout-24': dynamic(() => import('./layouts/layout-24').then(m => ({ default: m.Layout24 }))),
  'templates/layouts/layout-25': dynamic(() => import('./layouts/layout-25').then(m => ({ default: m.Layout25 }))),
  'templates/layouts/layout-26': dynamic(() => import('./layouts/layout-26').then(m => ({ default: m.Layout26 }))),
  'templates/layouts/layout-27': dynamic(() => import('./layouts/layout-27').then(m => ({ default: m.Layout27 }))),
  'templates/layouts/layout-28': dynamic(() => import('./layouts/layout-28').then(m => ({ default: m.Layout28 }))),
  'templates/layouts/layout-29': dynamic(() => import('./layouts/layout-29').then(m => ({ default: m.Layout29 }))),
  'templates/layouts/layout-30': dynamic(() => import('./layouts/layout-30').then(m => ({ default: m.Layout30 }))),
};

export function TemplateRenderer({ template, data, preview = false }: TemplateRendererProps) {
  const componentPath = template.componentPath;
  const TemplateComponent = templateMap[componentPath];

  // Merge languages into skills for rendering if they exist and aren't already in skills
  const renderData = { ...data };
  if (renderData.languages && renderData.languages.length > 0) {
    const hasLangCategory = renderData.skills?.some(s => s.category.toLowerCase().includes('language'));
    if (!hasLangCategory) {
      renderData.skills = [
        ...(renderData.skills || []),
        { id: 'merged-langs', category: 'Languages', items: renderData.languages }
      ];
    }
  }

  if (!TemplateComponent) {
    // Better fallbacks based on category/layout instead of just DefaultTemplate
    const fallbackMap: Record<string, string> = {
      'tech': 'templates/tech/modern-tech',
      'minimal': 'templates/minimal/clean-minimalist',
      'creative': 'templates/creative/colorful-blocks',
      'professional': 'templates/professional/two-column',
      'modern': 'templates/modern/sidebar-accent',
    };

    const fallbackPath = fallbackMap[template.category] || fallbackMap['minimal'];
    const FallbackComponent = templateMap[fallbackPath];
    
    if (FallbackComponent) {
      return (
        <div className="relative">
          <div className="absolute top-0 right-0 bg-yellow-500 text-white text-[10px] px-2 py-0.5 rounded-bl-md z-20 font-bold">
            PREVIEW MODE
          </div>
          <FallbackComponent data={data} colorScheme={template.colorSchemes[0]} preview={preview} />
        </div>
      );
    }

    return <DefaultTemplate data={data} colorScheme={template.colorSchemes[0]} preview={preview} />;
  }

  const colorScheme = {
    primary: template.colorSchemes[0]?.primary || '#000000',
    secondary: template.colorSchemes[0]?.secondary || '#666666',
    accent: template.colorSchemes[0]?.accent || '#0000ff',
  };

  const fontLink = `https://fonts.googleapis.com/css2?family=${template.fontPair.heading.replace(/ /g, '+')}:wght@300;400;600;700&family=${template.fontPair.body.replace(/ /g, '+')}:wght@300;400;600;700&display=swap`;

  return (
    <>
      <style>{`
        @import url('${fontLink}');
        .template-wrapper-${template.id} {
          font-family: '${template.fontPair.body}', sans-serif;
        }
        .template-wrapper-${template.id} h1, 
        .template-wrapper-${template.id} h2, 
        .template-wrapper-${template.id} h3, 
        .template-wrapper-${template.id} h4, 
        .template-wrapper-${template.id} h5, 
        .template-wrapper-${template.id} h6,
        .template-wrapper-${template.id} .font-heading {
          font-family: '${template.fontPair.heading}', sans-serif !important;
        }
      `}</style>
      <div className={`template-wrapper-${template.id} w-full h-full`}>
        <TemplateComponent
          data={renderData}
          colorScheme={colorScheme}
          preview={preview}
        />
      </div>
    </>
  );
}

// Simple fallback template
function DefaultTemplate({ data, colorScheme, preview }: {
  data: CVData;
  colorScheme?: any;
  preview?: boolean;
}) {
  const primary = colorScheme?.primary || '#000000';

  return (
    <div className="p-6 bg-white w-full h-full overflow-hidden">
      <style>{`
        .default-primary { color: ${primary}; }
      `}</style>
      
      <h1 className="text-3xl font-bold default-primary mb-2">
        {data.personalInfo.fullName}
      </h1>
      <p className="text-sm text-slate-600 mb-4">
        {data.personalInfo.email} | {data.personalInfo.phone}
      </p>
      
      <h2 className="text-lg font-bold default-primary mt-6 mb-2">Experience</h2>
      {data.experience.map((exp) => (
        <div key={exp.id} className="mb-3 text-sm">
          <strong>{exp.position}</strong> at {exp.company}
          <p className="text-gray-700">{exp.description}</p>
        </div>
      ))}
      
      <h2 className="text-lg font-bold default-primary mt-6 mb-2">Education</h2>
      {data.education.map((edu) => (
        <div key={edu.id} className="text-sm mb-2">
          <strong>{edu.degree}</strong> in {edu.field} from {edu.school}
        </div>
      ))}
      
      <h2 className="text-lg font-bold default-primary mt-6 mb-2">Skills</h2>
      {data.skills?.map((skillGroup, idx) => (
        <div key={skillGroup.id || `skill-${idx}`} className="text-sm mb-2">
          <strong>{skillGroup.category}:</strong> {skillGroup.items.join(', ')}
        </div>
      ))}
    </div>
  );
}
