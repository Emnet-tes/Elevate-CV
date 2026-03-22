import React from 'react';
import { CVData } from '@/lib/mock-data';

export const Layout6 = ({ data, colorScheme }: { data: CVData; colorScheme: any }) => {
  const primaryColor = colorScheme?.primary || '#7e57c2'; // Indigo/Purple default for 6
  
  return (
    <div className="bg-white text-slate-900 w-full h-full p-10 font-sans mx-auto max-w-[800px] shadow-sm">
      {/* HEADER */}
      <div className="text-center mb-8">
        <h1 
          className="text-[32px] font-bold tracking-wider mb-2"
          style={{ color: primaryColor }}
        >
          {data.personalInfo.fullName.toUpperCase()}
        </h1>
        <div className="text-[13px] text-slate-800 flex justify-center items-center gap-2">
          <span>{data.personalInfo.location || '123 Anywhere St., Any City'}</span>
          <span>•</span>
          <span>{data.personalInfo.phone}</span>
          <span>•</span>
          <span>{data.personalInfo.email}</span>
        </div>
      </div>

      <hr className="border-t border-slate-300 mb-6" />

      {/* SUMMARY */}
      <div className="mb-6">
        <h2 
          className="text-[16px] font-bold mb-3 uppercase tracking-widest"
          style={{ color: primaryColor }}
        >
          Summary
        </h2>
        <p className="text-[13px] leading-relaxed text-slate-800">
          {data.personalInfo.summary}
        </p>
      </div>

      <hr className="border-t border-slate-300 mb-6" />

      {/* WORK EXPERIENCE */}
      <div className="mb-6">
        <h2 
          className="text-[16px] font-bold mb-4 uppercase tracking-widest"
          style={{ color: primaryColor }}
        >
          Work Experience
        </h2>
        <div className="space-y-5">
          {data.experience.map((exp) => (
            <div key={exp.id}>
              <div className="flex justify-between items-baseline mb-2">
                <div className="text-[14px]">
                  <span className="font-bold">{exp.position}</span>
                  {exp.company && <span className="font-medium"> , {exp.company}</span>}
                </div>
                <div className="text-[14px] font-bold">
                  {exp.startDate} - {exp.currentlyWorking ? 'Present' : exp.endDate}
                </div>
              </div>
              {exp.description && (
                <ul className="list-inside text-[13px] leading-relaxed text-slate-800 space-y-1">
                  {exp.description.split('\n').filter(Boolean).map((line, i) => (
                    <li key={i} className="pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-slate-600">
                      {line.replace(/^[-•]\s*/, '')}
                    </li>
                  ))}
                  {exp.description.split('\n').filter(Boolean).length === 0 && (
                    <li className="pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-slate-600">
                      {exp.description}
                    </li>
                  )}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>

      <hr className="border-t border-slate-300 mb-6" />

      {/* EDUCATION */}
      <div className="mb-6">
        <h2 
          className="text-[16px] font-bold mb-4 uppercase tracking-widest"
          style={{ color: primaryColor }}
        >
          Education
        </h2>
        <div className="space-y-4">
          {data.education.map((edu) => (
            <div key={edu.id}>
              <div className="flex justify-between items-baseline mb-1">
                <div className="text-[14px] font-bold">{edu.degree} in {edu.field}</div>
                <div className="text-[14px] font-bold">{edu.startDate} - {edu.endDate}</div>
              </div>
              <div className="text-[13px] text-slate-800">{edu.school}</div>
            </div>
          ))}
        </div>
      </div>

      <hr className="border-t border-slate-300 mb-6" />

      {/* ADDITIONAL INFORMATION */}
      {(data.skills && data.skills.length > 0) && (
        <div className="mb-6">
          <h2 
            className="text-[16px] font-bold mb-4 uppercase tracking-widest"
            style={{ color: primaryColor }}
          >
            Additional Information
          </h2>
          <ul className="list-inside text-[13px] leading-relaxed text-slate-800 space-y-2">
            {data.skills.map(group => (
              <li key={group.id} className="pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-slate-600">
                <span className="font-bold">{group.category}:</span> {group.items.join(', ')}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* REFERENCES */}
      {data.references && data.references.length > 0 && (
        <>
          <hr className="border-t border-slate-300 mb-6" />
          <div className="mb-6">
            <h2 className="text-[16px] font-bold mb-4 uppercase tracking-widest" style={{ color: primaryColor }}>
              References
            </h2>
            <div className="grid grid-cols-2 gap-6">
              {data.references.map((ref, idx) => (
                <div key={idx} className="text-[13px] leading-relaxed text-slate-800">
                  <div className="font-bold">{ref.name}</div>
                  <div>{ref.position} {ref.company ? `, ${ref.company}` : ''}</div>
                  <div className="text-slate-600 mt-1">{ref.contact}</div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};
