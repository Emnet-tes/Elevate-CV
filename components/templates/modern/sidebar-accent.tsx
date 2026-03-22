'use client';

import { TemplateProps } from '../template-base';
import { formatDate } from '@/lib/utils';

export function SidebarAccentTemplate({ data, colorScheme, preview = false }: TemplateProps) {
  const accentColor = colorScheme?.primary || colorScheme?.accent || '#2563eb';

  return (
    <div className="flex w-full bg-white" style={{ fontSize: preview ? '11px' : '14px', minHeight: preview ? 'auto' : '100vh' }}>
      {/* Left Sidebar */}
      <div className="w-1/3 p-6" style={{ backgroundColor: '#f3f4f6' }}>
        {/* Name */}
        <h1 className="text-2xl font-bold mb-2" style={{ color: accentColor }}>
          {data.personalInfo.fullName}
        </h1>

        {/* Contact Info */}
        <div className="space-y-2 mb-6 text-sm">
          {data.personalInfo.email && <p>{data.personalInfo.email}</p>}
          {data.personalInfo.phone && <p>{data.personalInfo.phone}</p>}
          {data.personalInfo.location && <p>{data.personalInfo.location}</p>}
        </div>

        {/* Skills */}
        {data.skills && data.skills.length > 0 && (
          <div className="mb-6">
            <h3 className="font-bold mb-2" style={{ color: accentColor }}>Skills</h3>
            {data.skills.map((group) => (
              <div key={group.id} className="mb-3">
                <p className="font-semibold text-xs">{group.category}</p>
                <div className="flex flex-wrap gap-1">
                  {group.items.map((item) => (
                    <span key={item} className="text-xs bg-white px-2 py-1 rounded" style={{ borderLeft: `3px solid ${accentColor}` }}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Right Content */}
      <div className="w-2/3 p-6 space-y-4">
        {/* Summary */}
        {data.personalInfo.summary && (
          <div className="mb-6">
            <p className="text-sm leading-relaxed">{data.personalInfo.summary}</p>
          </div>
        )}

        {/* Experience */}
        {data.experience && data.experience.length > 0 && (
          <div className="mb-6">
            <h2 className="text-lg font-bold mb-3 pb-2" style={{ borderBottom: `2px solid ${accentColor}` }}>
              Experience
            </h2>
            {data.experience.map((exp) => (
              <div key={exp.id} className="mb-4">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-bold">{exp.position}</p>
                    <p className="text-xs" style={{ color: accentColor }}>{exp.company}</p>
                  </div>
                  <p className="text-xs text-gray-500">{formatDate(exp.startDate)} - {exp.currentlyWorking ? 'Present' : formatDate(exp.endDate)}</p>
                </div>
                {exp.description && <p className="text-xs mt-1 leading-relaxed">{exp.description}</p>}
              </div>
            ))}
          </div>
        )}

        {/* Education */}
        {data.education && data.education.length > 0 && (
          <div>
            <h2 className="text-lg font-bold mb-3 pb-2" style={{ borderBottom: `2px solid ${accentColor}` }}>
              Education
            </h2>
            {data.education.map((edu) => (
              <div key={edu.id} className="mb-3">
                <p className="font-bold">{edu.degree} in {edu.field}</p>
                <p className="text-xs" style={{ color: accentColor }}>{edu.school}</p>
                <p className="text-xs text-gray-500">{edu.startDate} - {edu.endDate}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
