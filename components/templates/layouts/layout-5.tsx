import React from 'react';
import { CVData } from '@/lib/mock-data';

interface Layout5Props {
  data: CVData;
  colorScheme?: { primary: string; secondary: string; accent: string };
  preview?: boolean;
}

export function Layout5({ data, colorScheme, preview = false }: Layout5Props) {
  const primaryColor = colorScheme?.primary || '#000000'; // Pure black/monochrome theme

  return (
    <div className={`w-full h-full bg-white p-12 font-sans text-black ${preview ? 'overflow-hidden' : ''}`} style={{ color: '#000' }}>
      
      {/* Centered Header */}
      <div className="flex flex-col items-center mb-8">
        <h1 className="text-4xl font-extrabold uppercase tracking-[0.2em] mb-3 text-center" style={{ color: primaryColor }}>
          {data.personalInfo.fullName}
        </h1>
        <div className="text-lg font-bold tracking-[0.1em] text-black mb-6">
          {data.experience[0]?.position || 'Professional'}
        </div>
        
        <div className="flex space-x-3 text-[13px] italic font-serif text-gray-700">
          {data.personalInfo.phone && <span>{data.personalInfo.phone}</span>}
          {data.personalInfo.phone && data.personalInfo.email && <span className="text-gray-400">|</span>}
          {data.personalInfo.email && <span>{data.personalInfo.email}</span>}
          {data.personalInfo.email && data.personalInfo.location && <span className="text-gray-400">|</span>}
          {data.personalInfo.location && <span>{data.personalInfo.location}</span>}
        </div>
      </div>

      <div className="border-t border-gray-300 w-full mb-6"></div>

      <div className="space-y-6">
        
        {/* Profile */}
        {data.personalInfo.summary && (
          <div>
            <h2 className="text-[15px] font-extrabold uppercase tracking-[0.15em] mb-4" style={{ color: primaryColor }}>Profile</h2>
            <p className="text-[13px] leading-relaxed text-gray-700 text-justify font-serif">
              {data.personalInfo.summary}
            </p>
          </div>
        )}

        <div className="border-t border-gray-300 w-full my-6"></div>

        {/* Work Experience */}
        <div>
          <h2 className="text-[15px] font-extrabold uppercase tracking-[0.15em] mb-4" style={{ color: primaryColor }}>Work Experience</h2>
          
          <div className="text-[13px] uppercase tracking-widest text-gray-500 mb-2">
            {data.experience[0]?.position || 'Professional'}
          </div>
          
          <div className="space-y-6">
            {data.experience.map((exp) => (
              <div key={exp.id}>
                <div className="font-bold text-[15px] text-black mb-1 tracking-wide">
                  {exp.company}
                </div>
                <div className="italic text-[13px] font-serif text-gray-600 mb-3">
                  {exp.startDate} - {exp.currentlyWorking ? 'Present' : exp.endDate}
                </div>
                <ul className="list-disc pl-5 text-[13px] text-gray-700 space-y-2 ml-1 font-serif leading-relaxed">
                  {exp.description.split('. ').filter(d => d.trim().length > 0).map((desc, i) => (
                    <li key={i}>{desc.trim()}{desc.endsWith('.') ? '' : '.'}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-gray-300 w-full my-6"></div>

        {/* Footer Grid: Education, Certs, Skills */}
        <div className="grid grid-cols-2 gap-8">
          
          {/* Left Column */}
          <div className="space-y-6">
            <div>
              <h2 className="text-[15px] font-extrabold uppercase tracking-[0.15em] mb-4" style={{ color: primaryColor }}>Education</h2>
              <div className="space-y-4">
                {data.education.map((edu) => (
                  <div key={edu.id}>
                    <div className="font-bold text-[14px] text-black mb-1">{edu.school}</div>
                    <div className="text-[13px] font-serif text-gray-600 mb-1">
                      {edu.startDate} - {edu.endDate || 'Present'}
                    </div>
                    <div className="text-[13px] font-serif text-gray-800">{edu.degree} in {edu.field}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Dynamic Skills */}
          <div className="space-y-6">
            {data.skills?.map((skillGroup, idx) => (
              <div key={idx}>
                <h2 className="text-[15px] font-extrabold uppercase tracking-[0.15em] mb-4" style={{ color: primaryColor }}>{skillGroup.category}</h2>
                <ul className="list-disc pl-5 text-[13px] font-serif tracking-wide text-gray-700 space-y-3 leading-relaxed">
                  {skillGroup.items.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          
        </div>

        {data.references && data.references.length > 0 && (
          <>
            <div className="border-t border-gray-300 w-full my-6"></div>
            <div>
              <h2 className="text-[15px] font-extrabold uppercase tracking-[0.15em] mb-4" style={{ color: primaryColor }}>References</h2>
              <div className="grid grid-cols-2 gap-8">
                {data.references.map((ref, idx) => (
                  <div key={idx}>
                    <div className="font-bold text-[14px] text-black mb-1">{ref.name}</div>
                    <div className="text-[13px] font-serif text-gray-600 mb-1">{ref.position} {ref.company ? `— ${ref.company}` : ''}</div>
                    <div className="text-[13px] font-serif text-gray-800">{ref.contact}</div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

      </div>
    </div>
  );
}
