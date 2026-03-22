'use client';

import { TemplateProps } from '../template-base';
import { formatDate } from '@/lib/utils';

export function TwoColumnTemplate({ data, colorScheme, preview = false }: TemplateProps) {
  const primary = colorScheme?.primary || '#111827';
  const accent = colorScheme?.accent || '#facc15';
  const accentBg = colorScheme?.secondary || '#ca8a04';

  return (
    <div className="flex w-full bg-white" style={{ fontSize: preview ? '11px' : '14px', minHeight: preview ? 'auto' : '100vh' }}>
      <style>{`
        .two-col-bg-primary { background-color: ${primary}; }
        .two-col-bg-accent { background-color: ${accent}; }
        .two-col-text-accent { color: ${accent}; }
        .two-col-text-secondary { color: ${accentBg}; }
        .two-col-border-accent { border-color: ${accent}; }
      `}</style>

      {/* Left Column - 35% */}
      <div className="w-1/3 two-col-bg-primary text-white p-6">
        {/* Name */}
        <h1 className="text-2xl font-bold mb-1">{data.personalInfo.fullName}</h1>
        <div className="h-1 w-12 two-col-bg-accent mb-6"></div>

        {/* Contact */}
        <div className="mb-8 text-sm space-y-2">
          <p className="font-semibold text-gray-300">Contact</p>
          {data.personalInfo.email && <p className="text-xs">{data.personalInfo.email}</p>}
          {data.personalInfo.phone && <p className="text-xs">{data.personalInfo.phone}</p>}
          {data.personalInfo.location && <p className="text-xs">{data.personalInfo.location}</p>}
        </div>

        {/* Skills */}
        {data.skills && data.skills.length > 0 && (
          <div className="mb-8">
            <p className="font-semibold two-col-text-accent text-sm mb-3">Skills</p>
            {data.skills.map((group) => (
              <div key={group.id} className="mb-4">
                <p className="font-semibold text-xs mb-2">{group.category}</p>
                <div className="space-y-1">
                  {group.items.map((item) => (
                    <p key={item} className="text-xs text-gray-300">• {item}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Right Column - 65% */}
      <div className="w-2/3 p-8 space-y-6">
        {/* Summary */}
        {data.personalInfo.summary && (
          <div className="mb-6">
            <p className="text-sm leading-relaxed text-gray-700">{data.personalInfo.summary}</p>
          </div>
        )}

        {/* Experience */}
        {data.experience && data.experience.length > 0 && (
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-4 pb-2 border-b-2 two-col-border-accent">
              Professional Experience
            </h2>
            <div className="space-y-5">
              {data.experience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline">
                    <p className="font-bold text-gray-900">{exp.position}</p>
                    <p className="text-xs text-gray-500">{formatDate(exp.startDate)} - {exp.currentlyWorking ? 'Present' : formatDate(exp.endDate)}</p>
                  </div>
                  <p className="text-sm two-col-text-secondary font-semibold">{exp.company}</p>
                  {exp.description && <p className="text-sm mt-2 text-gray-700">{exp.description}</p>}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Education */}
        {data.education && data.education.length > 0 && (
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-4 pb-2 border-b-2 two-col-border-accent">
              Education
            </h2>
            <div className="space-y-4">
              {data.education.map((edu) => (
                <div key={edu.id}>
                  <p className="font-bold text-gray-900">{edu.degree} in {edu.field}</p>
                  <p className="text-sm two-col-text-secondary font-semibold">{edu.school}</p>
                  <p className="text-xs text-gray-500">{edu.startDate} - {edu.endDate}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
