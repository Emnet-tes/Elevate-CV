import React from 'react';
import { CVData } from '@/lib/mock-data';

interface Layout19Props {
  data: CVData;
  colorScheme?: { primary: string; secondary: string; accent: string };
  preview?: boolean;
}

export function Layout19({ data, colorScheme, preview = false }: Layout19Props) {
  const primaryColor = colorScheme?.primary || '#333333'; // Dark Gray
  const accentColor = colorScheme?.accent || '#8C8C8C'; // Softer gray

  return (
    <div className={`w-full h-full bg-white font-sans flex ${preview ? 'overflow-hidden' : ''}`} style={{ color: '#333' }}>
      
      {/* Left Sidebar (35%) */}
      <div className="w-[35%] flex flex-col pt-12 pb-10" style={{ backgroundColor: '#F3F3F3' }}>
        
        {/* Photo */}
        <div className="flex justify-center mb-10">
          <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-white shadow-sm">
            {data.personalInfo.photo ? (
              <img src={data.personalInfo.photo} alt="Profile" className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full bg-gray-300 flex items-center justify-center text-5xl text-gray-500 font-bold">
                {data.personalInfo.fullName.charAt(0)}
              </div>
            )}
          </div>
        </div>

        <div className="px-10 flex-1 overflow-y-auto space-y-10">
          
          {/* About Me */}
          {data.personalInfo.summary && (
            <div>
              <h2 className="text-lg font-bold uppercase tracking-widest text-[#1A1A1A] mb-3">About Me</h2>
              <hr className="border-t-[3px] border-[#8C8C8C] mb-4" />
              <p className="text-[14px] leading-relaxed text-gray-700 text-justify">
                {data.personalInfo.summary}
              </p>
            </div>
          )}

          {/* Dynamic Skills */}
          {data.skills?.map((skillGroup, idx) => (
            <div key={idx}>
              <h2 className="text-lg font-bold uppercase tracking-widest text-[#1A1A1A] mb-3">{skillGroup.category}</h2>
              <hr className="border-t-[3px] border-[#8C8C8C] mb-4" />
              <ul className="space-y-2">
                {skillGroup.items.map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-[14px] font-medium text-gray-800">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1A1A1A] shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Reference */}
          {data.references && data.references.length > 0 && (
            <div>
              <h2 className="text-lg font-bold uppercase tracking-widest text-[#1A1A1A] mb-3">Reference</h2>
              <hr className="border-t-[3px] border-[#8C8C8C] mb-4" />
              <div className="space-y-4">
                {data.references.map((ref, i) => (
                  <div key={i} className="text-[13.5px]">
                    <div className="font-bold text-[#1A1A1A] uppercase tracking-wide">{ref.name}</div>
                    <div className="text-gray-700 italic mb-1">{ref.position} / {ref.company}</div>
                    <div className="text-gray-600 font-medium">{ref.contact}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>

      {/* Right Column (65%) */}
      <div className="w-[65%] flex flex-col pt-12 px-12 pb-10 bg-white overflow-y-auto">
        
        {/* Header: Name, Title, Contact */}
        <div className="mb-12">
          <h1 className="text-[44px] leading-tight font-black uppercase tracking-wider mb-2 text-black">
            {data.personalInfo.fullName}
          </h1>
          <div className="text-[18px] font-bold uppercase tracking-[0.2em] text-[#8C8C8C] mb-6">
            {data.experience[0]?.position || 'Professional'}
          </div>
          
          {/* Horizontal Contact Info */}
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-[14.5px] font-semibold text-gray-600">
            {data.personalInfo.phone && <span>{data.personalInfo.phone}</span>}
            {data.personalInfo.email && <span className="break-all">{data.personalInfo.email}</span>}
            {data.personalInfo.location && <span>{data.personalInfo.location}</span>}
            {data.projects?.[0]?.link && <span className="break-all">{data.projects[0].link}</span>}
          </div>
        </div>

        <div className="space-y-12">
          
          {/* Experience */}
          <div>
            <h2 className="text-[22px] font-bold uppercase tracking-[0.15em] text-[#1A1A1A] mb-3">Experience</h2>
            <hr className="border-t-[3px] border-[#8C8C8C] mb-8" />
            <div className="space-y-10">
              {data.experience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-start mb-1.5">
                    <div>
                      <h3 className="text-[16px] font-bold text-[#1A1A1A] uppercase tracking-wide">{exp.position}</h3>
                      <div className="text-[15.5px] italic text-gray-700 mb-2">{exp.company}</div>
                    </div>
                    {/* Right-aligned dates as specified */}
                    <div className="text-[14px] font-bold text-[#8C8C8C] uppercase tracking-wider whitespace-nowrap pt-0.5">
                      {exp.startDate} - {exp.currentlyWorking ? 'Present' : exp.endDate}
                    </div>
                  </div>
                  <ul className="space-y-1.5 list-disc list-outside pl-4 text-[14.5px] leading-relaxed text-gray-700">
                    {exp.description.split('\n').filter(d => d.trim()).map((bullet, i) => (
                      <li key={i}>{bullet.replace(/^[•-]\s*/, '')}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <h2 className="text-[22px] font-bold uppercase tracking-[0.15em] text-[#1A1A1A] mb-3">Education</h2>
            <hr className="border-t-[3px] border-[#8C8C8C] mb-8" />
            <div className="space-y-8">
              {data.education.map((edu) => (
                <div key={edu.id}>
                  <div className="flex justify-between items-start mb-1.5">
                    <div>
                      <h3 className="text-[15.5px] font-bold text-[#1A1A1A] uppercase tracking-wide">{edu.degree}</h3>
                      <div className="text-[15px] italic text-gray-700">{edu.school} {edu.field ? `| ${edu.field}` : ''}</div>
                    </div>
                    {/* Right-aligned dates */}
                    <div className="text-[14px] font-bold text-[#8C8C8C] uppercase tracking-wider whitespace-nowrap pt-0.5">
                      {edu.startDate} - {edu.endDate || 'Present'}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
