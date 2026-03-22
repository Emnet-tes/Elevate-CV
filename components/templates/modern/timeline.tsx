'use client';

import { TemplateProps } from '../template-base';
import { formatDate } from '@/lib/utils';

export function TimelineTemplate({ data, colorScheme, preview = false }: TemplateProps) {
  const primaryColor = colorScheme?.primary || '#3b82f6';

  return (
    <div className="w-full bg-gradient-to-br from-blue-50 to-indigo-50 p-8" style={{ fontSize: preview ? '11px' : '14px', minHeight: preview ? 'auto' : '100vh' }}>
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">{data.personalInfo.fullName}</h1>
        <p className="text-sm text-gray-600">{data.personalInfo.location}</p>
        <div className="flex justify-center gap-4 mt-4 text-xs text-gray-600">
          {data.personalInfo.email && <span>{data.personalInfo.email}</span>}
          {data.personalInfo.phone && <span>{data.personalInfo.phone}</span>}
        </div>
      </div>

      {/* Summary */}
      {data.personalInfo.summary && (
        <div className="bg-white rounded-lg p-6 mb-8 shadow-sm max-w-2xl mx-auto">
          <p className="text-sm text-gray-700 leading-relaxed">{data.personalInfo.summary}</p>
        </div>
      )}

      <div className="max-w-2xl mx-auto">
        {/* Experience Timeline */}
        {data.experience && data.experience.length > 0 && (
          <div className="mb-12">
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: primaryColor }}></div>
              Experience
            </h2>
            <div className="space-y-6">
              {data.experience.map((exp, idx) => (
                <div key={exp.id} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-4 h-4 rounded-full" style={{ backgroundColor: primaryColor }}></div>
                    {idx !== data.experience.length - 1 && (
                      <div className="w-0.5 h-12" style={{ backgroundColor: primaryColor }}></div>
                    )}
                  </div>
                  <div className="flex-1 pb-6">
                    <div className="bg-white rounded-lg p-4 shadow-sm">
                      <p className="font-bold text-gray-900">{exp.position}</p>
                      <p className="text-sm" style={{ color: primaryColor }}>{exp.company}</p>
                      <p className="text-xs text-gray-500 mt-1">{formatDate(exp.startDate)} - {exp.currentlyWorking ? 'Present' : formatDate(exp.endDate)}</p>
                      {exp.description && <p className="text-xs text-gray-700 mt-2">{exp.description}</p>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Education */}
        {data.education && data.education.length > 0 && (
          <div className="mb-12">
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: primaryColor }}></div>
              Education
            </h2>
            <div className="grid gap-4">
              {data.education.map((edu) => (
                <div key={edu.id} className="bg-white rounded-lg p-4 shadow-sm">
                  <p className="font-bold text-gray-900">{edu.degree} in {edu.field}</p>
                  <p className="text-sm" style={{ color: primaryColor }}>{edu.school}</p>
                  <p className="text-xs text-gray-500">{edu.startDate} - {edu.endDate}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Skills */}
        {data.skills && data.skills.length > 0 && (
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: primaryColor }}></div>
              Skills
            </h2>
            <div className="grid grid-cols-2 gap-4">
              {data.skills.map((group) => (
                <div key={group.id} className="bg-white rounded-lg p-4 shadow-sm">
                  <p className="font-semibold text-gray-900 text-sm mb-2">{group.category}</p>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span key={item} className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded" style={{ backgroundColor: `${primaryColor}15`, color: primaryColor }}>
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
    </div>
  );
}
