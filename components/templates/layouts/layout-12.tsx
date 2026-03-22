import React from 'react';
import { CVData } from '@/lib/mock-data';

interface Layout12Props {
  data: CVData;
  colorScheme?: { primary: string; secondary: string; accent: string };
  preview?: boolean;
}

export function Layout12({ data, colorScheme, preview = false }: Layout12Props) {
  const primaryColor = colorScheme?.primary || '#333333';
  
  return (
    <div className={`w-full h-full bg-white p-12 font-sans flex flex-col gap-6 ${preview ? 'overflow-hidden' : ''}`} style={{ color: '#000' }}>
      
      {/* Header */}
      <div className="mb-8 w-full">
        <h1 className="text-5xl font-light tracking-[0.15em] uppercase text-gray-800 mb-4">
          {data.personalInfo.fullName}
        </h1>
        <div className="text-lg tracking-[0.15em] text-gray-600 uppercase">
          {data.experience[0]?.position || 'Professional'}
        </div>
        
        {data.personalInfo.summary && (
          <p className="mt-8 text-[15px] leading-[1.8] text-gray-700 font-light pr-12">
            {data.personalInfo.summary}
          </p>
        )}
      </div>

      {/* Horizontal Divider */}
      <hr className="border-t border-black mb-2" />

      {/* Dynamic Skills */}
      {data.skills?.map((skillGroup, idx) => (
        <React.Fragment key={idx}>
          <div className="flex mt-2">
            <div className="w-[30%] text-sm tracking-[0.15em] uppercase text-gray-600 pt-1">
              {skillGroup.category}
            </div>
            <div className="w-[70%]">
              <ul className="list-inside list-disc text-[15px] text-gray-700 space-y-1">
                {skillGroup.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
          <hr className="border-t border-black mt-6 mb-2" />
        </React.Fragment>
      ))}

      {/* Education */}
      <div className="flex mt-2">
        <div className="w-[30%] text-sm tracking-[0.15em] uppercase text-gray-600 pt-1">
          Education
        </div>
        <div className="w-[70%] space-y-8">
          {data.education.map((edu) => (
            <div key={edu.id}>
              <div className="text-base tracking-[0.1em] uppercase text-gray-800 mb-1">{edu.degree}</div>
              <div className="text-[15px] text-gray-700 mb-1">{edu.field}{edu.school ? `, ${edu.school}` : ''}</div>
              <div className="text-[15px] text-gray-700">{edu.school} | {edu.startDate} - {edu.endDate || 'Present'}</div>
            </div>
          ))}
        </div>
      </div>
      <hr className="border-t border-black mt-6 mb-2" />

      {/* Experience */}
      <div className="flex mt-2">
        <div className="w-[30%] text-sm tracking-[0.15em] uppercase text-gray-600 pt-1">
          Experience
        </div>
        <div className="w-[70%] space-y-8">
          {data.experience.map((exp) => (
            <div key={exp.id}>
              <div className="text-base tracking-[0.1em] uppercase text-gray-800 mb-1">{exp.position}</div>
              <div className="text-[15px] text-gray-700 mb-3">{exp.company} {exp.startDate}-{exp.currentlyWorking ? 'PRESENT' : exp.endDate}</div>
              
              <ul className="list-inside text-[15px] text-gray-700 space-y-1">
                {exp.description.split('. ').filter(d => d.trim().length > 0).map((desc, i) => (
                  <li key={i}>{desc.trim()}{desc.endsWith('.') ? '' : '.'}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <hr className="border-t border-black mt-6 mb-2" />

      {/* References */}
      {data.references && data.references.length > 0 && (
        <>
          <div className="flex mt-2">
            <div className="w-[30%] text-sm tracking-[0.15em] uppercase text-gray-600 pt-1">
              References
            </div>
            <div className="w-[70%] grid grid-cols-2 gap-8">
              {data.references.map((ref, idx) => (
                <div key={idx}>
                  <div className="text-base tracking-[0.1em] uppercase text-gray-800 mb-1">{ref.name}</div>
                  <div className="text-[15px] text-gray-700 mb-1">{ref.position} {ref.company ? `— ${ref.company}` : ''}</div>
                  <div className="text-[15px] text-gray-700">{ref.contact}</div>
                </div>
              ))}
            </div>
          </div>
          <hr className="border-t border-black mt-6 mb-2" />
        </>
      )}

      {/* Contact */}
      <div className="flex mt-2 pb-6">
        <div className="w-[30%] text-sm tracking-[0.15em] uppercase text-gray-600 pt-1">
          Contact
        </div>
        <div className="w-[70%] flex flex-col space-y-1 text-[15px] text-gray-700">
          {data.personalInfo.email && <div>{data.personalInfo.email}</div>}
          {data.projects?.[0]?.link && <div>{data.projects[0].link}</div>}
          {data.personalInfo.phone && <div>{data.personalInfo.phone}</div>}
          {data.personalInfo.location && <div>{data.personalInfo.location}</div>}
        </div>
      </div>

    </div>
  );
}
