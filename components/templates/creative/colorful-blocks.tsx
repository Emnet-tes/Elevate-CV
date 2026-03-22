'use client';

import { TemplateProps } from '../template-base';
import { formatDate } from '@/lib/utils';

export function ColorfulBlocksTemplate({ data, colorScheme, preview = false }: TemplateProps) {
  const primary = colorScheme?.primary || '#ff6b6b';
  const secondary = colorScheme?.secondary || '#4ecdc4';
  const accent = colorScheme?.accent || '#f7b731';
  const colors = [primary, secondary, '#45b7d1', accent, '#5f27cd'];

  return (
    <div className="w-full bg-gray-50 p-6" style={{ fontSize: preview ? '11px' : '14px', minHeight: preview ? 'auto' : '100vh' }}>
      {/* Header with color block */}
      <div className="mb-6 p-6 text-white" style={{ backgroundColor: colors[0] }}>
        <h1 className="text-3xl font-bold">{data.personalInfo.fullName}</h1>
        <p className="text-sm mt-2 opacity-90">{data.personalInfo.summary}</p>
      </div>

      {/* Contact Info */}
      <div className="flex flex-wrap gap-4 mb-6 text-sm">
        {data.personalInfo.email && <span className="bg-white px-3 py-2 rounded">{data.personalInfo.email}</span>}
        {data.personalInfo.phone && <span className="bg-white px-3 py-2 rounded">{data.personalInfo.phone}</span>}
        {data.personalInfo.location && <span className="bg-white px-3 py-2 rounded">{data.personalInfo.location}</span>}
      </div>

      {/* Experience */}
      {data.experience && data.experience.length > 0 && (
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 rounded-full text-white font-bold flex items-center justify-center" style={{ backgroundColor: colors[1] }}>
              E
            </div>
            <h2 className="text-xl font-bold">Experience</h2>
          </div>
          <div className="space-y-3">
            {data.experience.map((exp, idx) => (
              <div key={exp.id} className="bg-white p-4 rounded-lg border-l-4" style={{ borderColor: colors[idx % colors.length] }}>
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-bold">{exp.position}</p>
                    <p className="text-sm" style={{ color: colors[idx % colors.length] }}>{exp.company}</p>
                  </div>
                  <p className="text-xs text-gray-500">{formatDate(exp.startDate)} - {exp.currentlyWorking ? 'Present' : formatDate(exp.endDate)}</p>
                </div>
                {exp.description && <p className="text-xs mt-2 text-gray-700">{exp.description}</p>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {data.education && data.education.length > 0 && (
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 rounded-full text-white font-bold flex items-center justify-center" style={{ backgroundColor: colors[2] }}>
              U
            </div>
            <h2 className="text-xl font-bold">Education</h2>
          </div>
          <div className="space-y-3">
            {data.education.map((edu, idx) => (
              <div key={edu.id} className="bg-white p-4 rounded-lg border-l-4" style={{ borderColor: colors[idx % colors.length] }}>
                <p className="font-bold">{edu.degree} in {edu.field}</p>
                <p className="text-sm" style={{ color: colors[idx % colors.length] }}>{edu.school}</p>
                <p className="text-xs text-gray-500">{edu.startDate} - {edu.endDate}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {data.skills && data.skills.length > 0 && (
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 rounded-full text-white font-bold flex items-center justify-center" style={{ backgroundColor: colors[3] }}>
              S
            </div>
            <h2 className="text-xl font-bold">Skills</h2>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {data.skills.map((group, idx) => (
              <div key={group.id} className="bg-white p-3 rounded-lg" style={{ borderTop: `3px solid ${colors[idx % colors.length]}` }}>
                <p className="font-semibold text-sm mb-2">{group.category}</p>
                <div className="flex flex-wrap gap-1">
                  {group.items.map((item) => (
                    <span key={item} className="text-xs px-2 py-1 rounded text-white" style={{ backgroundColor: colors[idx % colors.length] }}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
