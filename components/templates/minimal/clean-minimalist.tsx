'use client';

import { CVData } from '@/lib/types';
import { formatDate } from '@/lib/utils';

interface CleanMinimalistTemplateProps {
  data: CVData;
  preview?: boolean;
}

export function CleanMinimalistTemplate({ data, preview = false }: CleanMinimalistTemplateProps) {
  return (
    <div className="w-full bg-white p-8" style={{ fontSize: preview ? '11px' : '14px', minHeight: preview ? 'auto' : '100vh' }}>
      {/* Header */}
      <div className="mb-8 pb-6 border-b-2 border-gray-300">
        <h1 className="text-3xl font-light tracking-wide mb-1">{data.personalInfo.fullName}</h1>
        <div className="flex gap-4 text-sm text-gray-600">
          {data.personalInfo.email && <span>{data.personalInfo.email}</span>}
          {data.personalInfo.phone && <span>{data.personalInfo.phone}</span>}
          {data.personalInfo.location && <span>{data.personalInfo.location}</span>}
        </div>
      </div>

      {/* Summary */}
      {data.personalInfo.summary && (
        <div className="mb-6">
          <p className="text-sm leading-relaxed text-gray-700">{data.personalInfo.summary}</p>
        </div>
      )}

      {/* Experience */}
      {data.experience && data.experience.length > 0 && (
        <div className="mb-6">
          <h2 className="text-sm font-bold uppercase tracking-widest text-gray-800 mb-4">Professional Experience</h2>
          {data.experience.map((exp) => (
            <div key={exp.id} className="mb-5">
              <div className="flex justify-between items-baseline gap-4">
                <div>
                  <p className="font-semibold">{exp.position}</p>
                  <p className="text-sm text-gray-600">{exp.company}</p>
                </div>
                <p className="text-xs text-gray-500 whitespace-nowrap">{formatDate(exp.startDate)} – {exp.currentlyWorking ? 'Present' : formatDate(exp.endDate)}</p>
              </div>
              {exp.description && <p className="text-sm mt-2 leading-relaxed text-gray-700">{exp.description}</p>}
            </div>
          ))}
        </div>
      )}

      {/* Education */}
      {data.education && data.education.length > 0 && (
        <div className="mb-6">
          <h2 className="text-sm font-bold uppercase tracking-widest text-gray-800 mb-4">Education</h2>
          {data.education.map((edu) => (
            <div key={edu.id} className="mb-4">
              <p className="font-semibold">{edu.degree} in {edu.field}</p>
              <p className="text-sm text-gray-600">{edu.school}</p>
              <p className="text-xs text-gray-500">{edu.startDate} – {edu.endDate}</p>
            </div>
          ))}
        </div>
      )}

      {/* Skills */}
      {data.skills && data.skills.length > 0 && (
        <div>
          <h2 className="text-sm font-bold uppercase tracking-widest text-gray-800 mb-4">Skills</h2>
          {data.skills.map((group) => (
            <div key={group.id} className="mb-3">
              <p className="font-semibold text-sm">{group.category}</p>
              <p className="text-sm text-gray-700">{group.items.join(' • ')}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
