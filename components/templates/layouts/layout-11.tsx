import React from 'react';
import { CVData } from '@/lib/mock-data';

interface Layout11Props {
  data: CVData;
  colorScheme?: { primary: string; secondary: string; accent: string };
  preview?: boolean;
}

export function Layout11({ data, colorScheme, preview = false }: Layout11Props) {
  const primaryColor = colorScheme?.primary || '#000000';
  
  return (
    <div className={`w-full h-full bg-white p-12 font-sans flex flex-col ${preview ? 'overflow-hidden' : ''}`} style={{ color: '#000' }}>
      
      {/* Header */}
      <div className="mb-10 w-full flex flex-col items-start gap-2">
        <h1 className="text-5xl font-extrabold tracking-[0.2em] uppercase text-black">
          {data.personalInfo.fullName}
        </h1>
        <div className="text-xl italic tracking-wider text-black">
          {data.experience[0]?.position || 'Professional'}
        </div>
      </div>

      <div className="flex flex-1 mt-4">
        {/* Left Column */}
        <div className="w-[35%] pr-8 flex flex-col gap-8">
          
          {/* Contact */}
          <div>
            <h2 className="text-lg font-bold tracking-[0.15em] mb-4 uppercase">Contact</h2>
            <div className="space-y-3 text-sm font-semibold">
              {data.personalInfo.phone && <div className="flex items-center gap-3"><span className="text-lg">📞</span> {data.personalInfo.phone}</div>}
              {data.personalInfo.email && <div className="flex items-center gap-3"><span className="text-lg">✉️</span> {data.personalInfo.email}</div>}
              {data.personalInfo.location && <div className="flex items-center gap-3"><span className="text-lg">📍</span> {data.personalInfo.location}</div>}
              {data.projects?.[0]?.link && <div className="flex items-center gap-3"><span className="text-lg">🌐</span> {data.projects[0].link}</div>}
            </div>
          </div>

          {/* Education */}
          <div>
            <h2 className="text-lg font-bold tracking-[0.15em] mb-4 uppercase">Education</h2>
            <div className="space-y-4">
              {data.education.map((edu) => (
                <div key={edu.id}>
                  <div className="font-bold text-base mb-1">{edu.school}</div>
                  <div className="text-gray-600 text-sm mb-1">{edu.startDate} - {edu.endDate || 'Present'}</div>
                  <div className="text-sm text-gray-800">{edu.degree} in {edu.field}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Dynamic Skills */}
          {data.skills?.map((skillGroup, idx) => (
            <div key={idx}>
              <h2 className="text-lg font-bold tracking-[0.15em] mb-4 uppercase">{skillGroup.category}</h2>
              <ul className="list-disc pl-5 space-y-2 text-sm text-gray-800">
                {skillGroup.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          ))}

        </div>

        {/* Right Column */}
        <div className="w-[65%] pl-8 border-l border-gray-300 flex flex-col gap-8">
          
          {/* Profile */}
          {data.personalInfo.summary && (
            <div>
              <h2 className="text-lg font-bold tracking-[0.15em] mb-4 uppercase">Profile</h2>
              <p className="text-[15px] leading-[1.8] text-gray-800 font-light">
                {data.personalInfo.summary}
              </p>
            </div>
          )}

          {/* Work Experience */}
          <div>
            <h2 className="text-lg font-bold tracking-[0.15em] mb-6 uppercase">Work Experience</h2>
            <div className="space-y-6">
              {data.experience.map((exp) => (
                <div key={exp.id}>
                  <div className="text-sm text-gray-500 uppercase tracking-widest mb-1">
                    {data.experience[0]?.position || 'Professional'}
                  </div>
                  <div className="font-bold text-lg text-black mb-1">
                    {exp.company}
                  </div>
                  <div className="italic text-sm text-gray-800 mb-3">
                    {exp.startDate} - {exp.currentlyWorking ? 'Present' : exp.endDate}
                  </div>
                  <ul className="list-disc pl-5 text-[15px] text-gray-800 space-y-2 font-light">
                    {exp.description.split('. ').filter(d => d.trim().length > 0).map((desc, i) => (
                      <li key={i}>{desc.trim()}{desc.endsWith('.') ? '' : '.'}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* References */}
          {data.references && data.references.length > 0 && (
            <div>
              <h2 className="text-lg font-bold tracking-[0.15em] mb-6 uppercase">References</h2>
              <div className="grid grid-cols-2 gap-8">
                {data.references.map((ref, i) => (
                  <div key={i}>
                    <div className="font-bold text-base text-black mb-1">{ref.name}</div>
                    <div className="text-sm text-gray-500 uppercase tracking-widest mb-2">{ref.position} {ref.company ? `/ ${ref.company}` : ''}</div>
                    <div className="text-[15px] text-gray-800 font-light">{ref.contact}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
