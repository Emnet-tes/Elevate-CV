import React from 'react';
import { CVData } from '@/lib/mock-data';

interface Layout4Props {
  data: CVData;
  colorScheme?: { primary: string; secondary: string; accent: string };
  preview?: boolean;
}

export function Layout4({ data, colorScheme, preview = false }: Layout4Props) {
  const primaryColor = colorScheme?.primary || '#000000'; // Pure black theme

  return (
    <div className={`w-full h-full bg-white p-12 font-sans text-black ${preview ? 'overflow-hidden' : ''}`} style={{ color: '#000' }}>
      
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-[2.75rem] leading-none font-bold uppercase tracking-tight mb-2" style={{ color: primaryColor }}>
          {data.personalInfo.fullName}
        </h1>
        <div className="text-xl tracking-[0.15em] uppercase text-gray-800">
          {data.experience[0]?.position || 'Professional'}
        </div>
      </div>

      <div className="space-y-8">
        
        {/* Professional Summary */}
        {data.personalInfo.summary && (
          <div>
            <h2 className="text-base font-bold uppercase tracking-wide mb-3" style={{ color: primaryColor }}>Professional Summary</h2>
            <p className="text-[13px] leading-relaxed text-gray-700">
              {data.personalInfo.summary}
            </p>
          </div>
        )}

        {/* Contact */}
        <div>
          <h2 className="text-base font-bold uppercase tracking-wide mb-3" style={{ color: primaryColor }}>Contact</h2>
          <div className="grid grid-cols-2 gap-y-2 text-[13px] text-gray-700">
            {data.personalInfo.phone && <div><span className="font-semibold text-gray-900 mr-1">Phone:</span>{data.personalInfo.phone}</div>}
            {data.personalInfo.location && <div><span className="font-semibold text-gray-900 mr-1">Address:</span>{data.personalInfo.location}</div>}
            {data.personalInfo.email && <div><span className="font-semibold text-gray-900 mr-1">Email:</span>{data.personalInfo.email}</div>}
            {data.projects?.[0]?.link && <div><span className="font-semibold text-gray-900 mr-1">Portfolio:</span>{data.projects[0].link}</div>}
          </div>
        </div>

        {/* Work Experience */}
        <div>
          <h2 className="text-base font-bold uppercase tracking-wide mb-4" style={{ color: primaryColor }}>Work Experience</h2>
          <div className="space-y-6">
            {data.experience.map((exp) => (
              <div key={exp.id}>
                <div className="font-bold text-sm text-black mb-0.5">
                  {exp.position} | {exp.startDate}-{exp.currentlyWorking ? 'Present' : exp.endDate}
                </div>
                <div className="text-[14px] text-gray-800 mb-2">{exp.company}</div>
                <ul className="list-[circle] pl-6 text-[13px] text-gray-700 space-y-1.5 ml-1">
                  {exp.description.split('. ').filter(d => d.trim().length > 0).map((desc, i) => (
                    <li key={i}>{desc.trim()}{desc.endsWith('.') ? '' : '.'}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Academic History (2 columns) */}
        <div>
          <h2 className="text-base font-bold uppercase tracking-wide mb-4" style={{ color: primaryColor }}>Academic History</h2>
          <div className="grid grid-cols-2 gap-x-8 gap-y-6">
            {data.education.map((edu) => (
              <div key={edu.id}>
                <div className="font-bold text-[13px] text-black mb-0.5">
                  {edu.school} | {edu.startDate}-{edu.endDate || 'Present'}
                </div>
                <div className="text-[13px] text-gray-800 mb-2">{edu.degree} in {edu.field}</div>
                {edu.details && (
                  <ul className="list-[circle] pl-6 text-[13px] text-gray-700 space-y-1">
                    {edu.details.split(', ').map((det, i) => (
                      <li key={i}>{det}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Certification */}
        {data.skills && data.skills.length > 0 && (
          <div>
            <h2 className="text-base font-bold uppercase tracking-wide mb-4" style={{ color: primaryColor }}>Certification & Skills</h2>
            <div className="grid grid-cols-2 gap-x-8 gap-y-4">
              {data.skills.map((skillGroup, idx) => (
                <div key={idx}>
                  <div className="font-bold text-[13px] text-black mb-0.5">{skillGroup.category} | {data.education[0]?.endDate || '2028'}</div>
                  <div className="text-[13px] text-gray-800">{skillGroup.items.join(', ')}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* References */}
        {data.references && data.references.length > 0 && (
          <div>
            <h2 className="text-base font-bold uppercase tracking-wide mb-4" style={{ color: primaryColor }}>References</h2>
            <div className="grid grid-cols-2 gap-x-8 gap-y-4">
              {data.references.map((ref, idx) => (
                <div key={idx}>
                  <div className="font-bold text-[13px] text-black mb-0.5">{ref.name}</div>
                  <div className="text-[13px] text-gray-800">{ref.position} {ref.company ? `| ${ref.company}` : ''}</div>
                  <div className="text-[13px] text-gray-600">{ref.contact}</div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
