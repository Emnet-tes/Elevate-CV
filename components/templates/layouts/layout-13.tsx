import React from 'react';
import { CVData } from '@/lib/mock-data';

interface Layout13Props {
  data: CVData;
  colorScheme?: { primary: string; secondary: string; accent: string };
  preview?: boolean;
}

export function Layout13({ data, colorScheme, preview = false }: Layout13Props) {
  const primaryColor = colorScheme?.primary || '#3b3d4f';
  
  return (
    <div className={`w-full h-full bg-white font-sans flex flex-col ${preview ? 'overflow-hidden' : ''}`} style={{ color: '#000' }}>
      
      {/* Top Header Section */}
      <div className="p-10 flex border-b border-gray-200">
        <div className="w-[55%]">
          <h1 className="text-[2.75rem] leading-tight font-light tracking-[0.15em] uppercase text-black">
            {data.personalInfo.fullName.split(' ').map((n, i) => <div key={i}>{n}</div>)}
          </h1>
          <div className="mt-4 text-[0.85rem] tracking-[0.3em] uppercase text-gray-600">
            {data.experience[0]?.position || 'Professional'}
          </div>
        </div>
        
        <div className="w-[45%] flex flex-col gap-3 justify-center items-end text-sm text-gray-600 border-l border-gray-200 pl-8">
          {data.personalInfo.phone && <div className="flex items-center gap-2"><span className="text-lg">📞</span> {data.personalInfo.phone}</div>}
          {data.personalInfo.email && <div className="flex items-center gap-2"><span className="text-lg">✉️</span> {data.personalInfo.email}</div>}
          {data.personalInfo.location && <div className="flex items-center gap-2"><span className="text-lg">📍</span> {data.personalInfo.location}</div>}
          {data.projects?.[0]?.link && <div className="flex items-center gap-2"><span className="text-lg">🌐</span> {data.projects[0].link}</div>}
        </div>
      </div>

      {/* Main Grid Section */}
      <div className="flex flex-1">
        
        {/* Left Column */}
        <div className="w-[55%] border-r border-gray-200">
          
          {/* Section Header */}
          <div className="bg-gray-50 py-3 px-10 border-b border-gray-200 text-sm font-bold tracking-[0.3em] uppercase text-gray-700">
            Profile
          </div>
          <div className="p-10 text-[15px] leading-[1.8] font-light text-gray-600">
            {data.personalInfo.summary}
          </div>

          <div className="bg-gray-50 py-3 px-10 border-t border-b border-gray-200 text-sm font-bold tracking-[0.3em] uppercase text-gray-700">
            Work Experience
          </div>
          <div className="p-10 bg-white">
            <div className="space-y-6">
              {data.experience.map((exp) => (
                <div key={exp.id} className="relative pl-6">
                  {/* Custom Bullet */}
                  <div className="absolute left-0 top-1.5 w-2 h-2 bg-gray-600 rounded-none"></div>
                  
                  <div className="text-[13px] font-bold tracking-widest text-gray-700 uppercase mb-1">
                    {exp.startDate} - {exp.currentlyWorking ? 'PRESENT' : exp.endDate}
                  </div>
                  <div className="text-base text-gray-600 mb-1">{exp.company}</div>
                  <div className="font-bold text-gray-800 text-base mb-3">{exp.position}</div>
                  
                  <ul className="list-disc pl-5 text-[14px] text-gray-600 space-y-2 font-light">
                    {exp.description.split('. ').filter(d => d.trim().length > 0).map((desc, i) => (
                      <li key={i}>{desc.trim()}{desc.endsWith('.') ? '' : '.'}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="w-[45%]">
          
          <div className="bg-gray-50 py-3 px-10 border-b border-gray-200 text-sm font-bold tracking-[0.3em] uppercase text-gray-700">
            Education
          </div>
          <div className="p-10 space-y-8 bg-white">
            {data.education.map((edu) => (
              <div key={edu.id}>
                <div className="text-[13px] font-bold tracking-widest text-gray-700 uppercase mb-1">
                  {edu.startDate} - {edu.endDate || 'Present'}
                </div>
                <div className="font-bold text-gray-800 text-base mb-2 uppercase tracking-wide">{edu.school}</div>
                <ul className="list-disc pl-5 text-[14px] text-gray-600 space-y-1">
                  <li>{edu.degree}</li>
                  <li>{edu.field}</li>
                </ul>
              </div>
            ))}
          </div>

          {/* Dynamic Skills */}
          {data.skills?.map((skillGroup, idx) => (
            <React.Fragment key={idx}>
              <div className="bg-gray-50 py-3 px-10 border-t border-b border-gray-200 text-sm font-bold tracking-[0.3em] uppercase text-gray-700">
                {skillGroup.category}
              </div>
              <div className="p-10 bg-white">
                <ul className="list-disc pl-5 space-y-3 text-[15px] font-light text-gray-600">
                  {skillGroup.items.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            </React.Fragment>
          ))}

          {/* References Section */}
          {data.references && data.references.length > 0 && (
            <>
              <div className="bg-gray-50 py-3 px-10 border-t border-b border-gray-200 text-sm font-bold tracking-[0.3em] uppercase text-gray-700">
                References
              </div>
              <div className="p-10 bg-white border-b border-gray-200 h-full">
                 <div className="space-y-6">
                    {data.references.map((ref, i) => (
                      <div key={i}>
                        <div className="font-bold text-gray-800 text-base uppercase tracking-wide mb-1">{ref.name}</div>
                        <div className="text-[13px] font-bold tracking-widest text-gray-700 uppercase mb-1">{ref.position} {ref.company ? `— ${ref.company}` : ''}</div>
                        <div className="text-[14px] text-gray-600 font-light">{ref.contact}</div>
                      </div>
                    ))}
                 </div>
              </div>
            </>
          )}

        </div>
      </div>
    </div>
  );
}
