'use client';

import { TemplateProps, TemplateContainer, SectionTitle } from '../template-base';

export function ExecutiveTemplate({ data, colorScheme, preview }: TemplateProps) {
  const primary = colorScheme?.primary || '#0c2340';
  const accent = colorScheme?.accent || '#d4af37';

  return (
    <TemplateContainer className="p-6 w-full h-full overflow-hidden" style={{ fontSize: preview ? '11px' : '14px' }}>
      <style>{`
        .exec-primary { color: ${primary}; }
        .exec-accent { color: ${accent}; }
        .exec-border { border-color: ${accent}; }
      `}</style>

      {/* Header */}
      <div className="mb-8 pb-6 exec-border border-b-4">
        <h1 className="text-4xl font-bold exec-primary mb-2">{data.personalInfo.fullName}</h1>
        <div className="space-y-1 text-sm">
          <div className="exec-accent font-semibold">Executive Leadership | Strategic Management</div>
          <div className="text-gray-600">{data.personalInfo.email} | {data.personalInfo.phone}</div>
          <div className="text-gray-600">{data.personalInfo.location}</div>
        </div>
      </div>

      {/* Executive Summary */}
      {data.personalInfo.summary && (
        <div className="mb-8">
          <p className="text-sm leading-relaxed text-gray-700 italic">
            {data.personalInfo.summary}
          </p>
        </div>
      )}

      {/* Experience */}
      <div className="mb-8">
        <SectionTitle>Professional Experience</SectionTitle>
        <div className="space-y-5">
          {data.experience.map((exp) => (
            <div key={exp.id}>
              <div className="flex justify-between items-baseline mb-1">
                <h3 className="text-lg font-bold exec-primary">{exp.position}</h3>
                <span className="text-sm text-gray-600">{exp.startDate} – {exp.endDate || 'Present'}</span>
              </div>
              <p className="exec-accent font-semibold text-sm mb-2">{exp.company}</p>
              <p className="text-sm text-gray-700 leading-relaxed">{exp.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Education */}
      <div className="mb-8">
        <SectionTitle>Education</SectionTitle>
        <div className="space-y-3">
          {data.education.map((edu) => (
            <div key={edu.id}>
              <h3 className="font-bold exec-primary">{edu.degree}</h3>
              <p className="text-sm exec-accent font-semibold">{edu.school}</p>
              <p className="text-sm text-gray-600">{edu.field} | {edu.startDate} – {edu.endDate}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Core Competencies */}
      {data.skills && data.skills.length > 0 && (
        <div>
          <SectionTitle>Core Competencies</SectionTitle>
          <div className="grid grid-cols-2 gap-4">
            {data.skills.map((skillGroup) => (
              <div key={skillGroup.id}>
                <p className="font-bold exec-primary text-sm mb-2">{skillGroup.category}</p>
                <ul className="text-sm space-y-1">
                  {skillGroup.items.map((item) => (
                    <li key={item} className="text-gray-700">• {item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </TemplateContainer>
  );
}
