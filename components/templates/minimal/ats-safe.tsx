'use client';

import { TemplateProps, TemplateContainer } from '../template-base';

export function ATSSafeTemplate({ data, preview }: TemplateProps) {
  return (
    <TemplateContainer className="p-6 font-serif w-full h-full overflow-hidden" style={{ fontSize: preview ? '11px' : '14px' }}>
      {/* Header - ATS Friendly */}
      <div className="mb-4 pb-2 border-b">
        <h1 className="text-3xl font-bold mb-1">{data.personalInfo.fullName}</h1>
        <div className="text-sm">
          {data.personalInfo.email} | {data.personalInfo.phone} | {data.personalInfo.location}
        </div>
      </div>

      {/* Professional Summary */}
      {data.personalInfo.summary && (
        <div className="mb-4">
          <h2 className="text-lg font-bold mb-2">PROFESSIONAL SUMMARY</h2>
          <p className="text-sm leading-relaxed">{data.personalInfo.summary}</p>
        </div>
      )}

      {/* Experience - ATS Optimized */}
      <div className="mb-4">
        <h2 className="text-lg font-bold mb-2">EXPERIENCE</h2>
        <div className="space-y-3">
          {data.experience.map((exp) => (
            <div key={exp.id} className="text-sm">
              <div className="flex justify-between">
                <strong>{exp.position}</strong>
                <span>{exp.startDate} - {exp.endDate || 'Present'}</span>
              </div>
              <div className="italic">{exp.company}</div>
              <p className="mt-1">{exp.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Education */}
      <div className="mb-4">
        <h2 className="text-lg font-bold mb-2">EDUCATION</h2>
        <div className="space-y-2">
          {data.education.map((edu) => (
            <div key={edu.id} className="text-sm">
              <div className="flex justify-between">
                <strong>{edu.degree} in {edu.field}</strong>
                <span>{edu.startDate} - {edu.endDate}</span>
              </div>
              <div>{edu.school}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Skills - ATS Scannable */}
      {data.skills && data.skills.length > 0 && (
        <div>
          <h2 className="text-lg font-bold mb-2">SKILLS</h2>
          <div className="space-y-2">
            {data.skills.map((skillGroup) => (
              <div key={skillGroup.id} className="text-sm">
                <strong>{skillGroup.category}:</strong> {skillGroup.items.join(', ')}
              </div>
            ))}
          </div>
        </div>
      )}
    </TemplateContainer>
  );
}
