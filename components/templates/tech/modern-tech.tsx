'use client';

import { TemplateProps, TemplateContainer, SectionTitle } from '../template-base';

export function ModernTechTemplate({ data, colorScheme, preview }: TemplateProps) {
  const primary = colorScheme?.primary || '#1f2937';
  const secondary = colorScheme?.secondary || '#0ea5e9';

  return (
    <TemplateContainer className="p-6 w-full h-full overflow-hidden" style={{ fontSize: preview ? '12px' : '16px' }}>
      <style>{`
        .template-primary { color: ${primary}; }
        .template-secondary { color: ${secondary}; }
        .template-bg-primary { background-color: ${primary}; }
      `}</style>

      {/* Header */}
      <div className="mb-6 pb-6 border-b-2" style={{ borderColor: secondary }}>
        <h1 className="text-4xl font-bold template-primary mb-1">
          {data.personalInfo.fullName}
        </h1>
        <div className="flex flex-wrap gap-4 text-sm template-secondary">
          <span>{data.personalInfo.email}</span>
          <span>•</span>
          <span>{data.personalInfo.phone}</span>
          <span>•</span>
          <span>{data.personalInfo.location}</span>
        </div>
      </div>

      {/* Professional Summary */}
      {data.personalInfo.summary && (
        <div className="mb-6">
          <p className="text-sm leading-relaxed text-gray-700">{data.personalInfo.summary}</p>
        </div>
      )}

      {/* Experience */}
      <div className="mb-6">
        <SectionTitle>Experience</SectionTitle>
        <div className="space-y-4">
          {data.experience.map((exp) => (
            <div key={exp.id}>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-bold template-primary">{exp.position}</h3>
                  <p className="template-secondary font-semibold">{exp.company}</p>
                </div>
                <span className="text-sm text-gray-600">
                  {exp.startDate} – {exp.endDate || 'Present'}
                </span>
              </div>
              <p className="text-sm text-gray-700 mt-2 leading-relaxed">{exp.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Education */}
      <div className="mb-6">
        <SectionTitle>Education</SectionTitle>
        <div className="space-y-3">
          {data.education.map((edu) => (
            <div key={edu.id}>
              <div className="flex justify-between">
                <div>
                  <h3 className="font-bold template-primary">{edu.degree}</h3>
                  <p className="template-secondary text-sm">{edu.school}</p>
                  <p className="text-xs text-gray-600">{edu.field}</p>
                </div>
                <span className="text-sm text-gray-600">
                  {edu.startDate} – {edu.endDate}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Skills */}
      {data.skills && data.skills.length > 0 && (
        <div>
          <SectionTitle>Skills</SectionTitle>
          <div className="grid grid-cols-2 gap-4">
            {data.skills.map((skillGroup) => (
              <div key={skillGroup.id}>
                <p className="font-bold template-primary text-sm mb-1">{skillGroup.category}</p>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.items.map((item) => (
                    <span key={item} className="text-xs bg-gray-200 text-gray-800 px-2 py-1 rounded">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </TemplateContainer>
  );
}
