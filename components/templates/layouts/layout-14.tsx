import React from 'react';
import { CVData } from '@/lib/mock-data';

interface Layout14Props {
  data: CVData;
  colorScheme?: { primary: string; secondary: string; accent: string };
  preview?: boolean;
}

export function Layout14({ data, colorScheme, preview = false }: Layout14Props) {
  const primaryColor = colorScheme?.primary || '#000000';
  
  return (
    <div className={`w-full h-full bg-white p-14 font-sans text-gray-900 ${preview ? 'overflow-hidden' : ''}`} style={{ color: '#000' }}>
      
      {/* Header */}
      <div className="flex justify-between items-start mb-10">
        <div className="w-[60%]">
          <h1 className="text-4xl font-black uppercase mb-3 tracking-wide text-black">
            {data.personalInfo.fullName}
          </h1>
          <div className="text-2xl font-light">
            {data.experience[0]?.position || 'Professional'}
          </div>
        </div>
        
        <div className="w-[40%] flex flex-col items-end text-sm space-y-1 text-gray-600 font-light">
          {data.personalInfo.phone && <div>{data.personalInfo.phone}</div>}
          {data.personalInfo.email && <div>{data.personalInfo.email}</div>}
          {data.personalInfo.location && <div>{data.personalInfo.location}</div>}
          {data.projects?.[0]?.link && <div>{data.projects[0].link}</div>}
        </div>
      </div>

      {data.personalInfo.summary && (
        <div className="flex">
          <div className="w-[30%]"></div>
          <div className="w-[70%] text-[15px] leading-relaxed text-gray-700 font-light mb-10">
            {data.personalInfo.summary}
          </div>
        </div>
      )}

      {/* Divider */}
      <hr className="border-t-[1.5px] border-black mb-10" />

      {/* Sections */}
      <div className="space-y-10">
        
        {/* Employment */}
        <div className="flex">
          <div className="w-[30%]"></div>
          <div className="w-[70%] font-black uppercase tracking-widest text-sm mb-6">
            Employment
          </div>
        </div>
        
        <div className="space-y-6">
          {data.experience.map((exp) => (
            <div key={exp.id} className="flex">
              <div className="w-[30%] text-[15px] font-medium text-black">
                {exp.startDate} - {exp.currentlyWorking ? 'Present' : exp.endDate}
              </div>
              <div className="w-[70%] text-[15px] text-gray-800 font-light">
                {exp.position}, {exp.company}
                {exp.description && (
                  <div className="mt-2 text-sm text-gray-600">
                    <ul className="list-disc pl-5 space-y-1">
                      {exp.description.split('. ').filter(d => d.trim().length > 0).map((desc, i) => (
                        <li key={i}>{desc.trim()}{desc.endsWith('.') ? '' : '.'}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Education */}
        <div className="flex pt-6">
          <div className="w-[30%]"></div>
          <div className="w-[70%] font-black uppercase tracking-widest text-sm mb-6">
            Education
          </div>
        </div>
        
        <div className="space-y-6">
          {data.education.map((edu) => (
            <div key={edu.id} className="flex">
              <div className="w-[30%] text-[15px] font-medium text-black">
                {edu.startDate} - {edu.endDate || 'Present'}
              </div>
              <div className="w-[70%] text-[15px] text-gray-800 font-light">
                {edu.degree} in {edu.field}, {edu.school}
              </div>
            </div>
          ))}
        </div>

        {/* Skills */}
        {data.skills && data.skills.length > 0 && (
          <>
            <div className="flex pt-6">
              <div className="w-[30%]"></div>
              <div className="w-[70%] font-black uppercase tracking-widest text-sm mb-6">
                Skills & Expertise
              </div>
            </div>
            
            <div className="space-y-6">
              {data.skills.map((skillGroup, idx) => (
                <div key={idx} className="flex">
                  <div className="w-[30%] text-[15px] font-medium text-black">
                    {skillGroup.category}
                  </div>
                  <div className="w-[70%] text-[15px] text-gray-800 font-light lg:w-3/4">
                    {skillGroup.items.join(', ')}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* References */}
        {data.references && data.references.length > 0 && (
          <>
            <div className="flex pt-6">
              <div className="w-[30%]"></div>
              <div className="w-[70%] font-black uppercase tracking-widest text-sm mb-6">
                References
              </div>
            </div>
            
            <div className="space-y-6">
              {data.references.map((ref, idx) => (
                <div key={idx} className="flex">
                  <div className="w-[30%] text-[15px] font-medium text-black">
                    {ref.name}
                  </div>
                  <div className="w-[70%] text-[15px] text-gray-800 font-light lg:w-3/4">
                    <div className="font-bold mb-1">{ref.position} {ref.company ? `| ${ref.company}` : ''}</div>
                    <div>{ref.contact}</div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

      </div>
    </div>
  );
}
