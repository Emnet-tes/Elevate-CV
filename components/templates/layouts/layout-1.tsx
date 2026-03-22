import React from 'react';
import { CVData } from '@/lib/mock-data';

interface Layout1Props {
  data: CVData;
  colorScheme?: { primary: string; secondary: string; accent: string };
  preview?: boolean;
}

export function Layout1({ data, colorScheme, preview = false }: Layout1Props) {
  const primaryColor = colorScheme?.primary || '#000000';
  
  return (
    <div className={`w-full h-full bg-white p-12 font-sans ${preview ? 'overflow-hidden' : ''}`} style={{ color: '#000' }}>
      
      {/* Header */}
      <div className="flex justify-between items-baseline mb-10">
        <h1 className="text-4xl font-extrabold tracking-tight" style={{ color: primaryColor }}>
          {data.personalInfo.fullName}
        </h1>
        <div className="text-xl font-medium text-gray-800">
          {data.experience[0]?.position || 'Professional'}
        </div>
      </div>

      <div className="space-y-6">
        {/* Contact Gutter Layout */}
        <div className="flex border-t border-black pt-6">
          <div className="w-1/4 pr-4">
            <h2 className="text-sm font-bold uppercase tracking-wide">Contact</h2>
          </div>
          <div className="w-3/4 flex flex-row">
            <div className="w-1/2 space-y-1 text-sm text-gray-900 pr-4">
              {data.personalInfo.phone && <div><span className="font-bold mr-1">Phone:</span>{data.personalInfo.phone}</div>}
              {data.personalInfo.email && <div><span className="font-bold mr-1">Email:</span>{data.personalInfo.email}</div>}
            </div>
            <div className="w-1/2 space-y-1 text-sm text-gray-900">
              {data.personalInfo.location && <div><span className="font-bold mr-1">Address:</span>{data.personalInfo.location}</div>}
              {data.projects?.[0]?.link && <div><span className="font-bold mr-1">Portfolio:</span>{data.projects[0].link}</div>}
            </div>
          </div>
        </div>

        {/* Experience Gutter Layout */}
        <div className="flex border-t border-black pt-6">
          <div className="w-1/4 pr-4">
            <h2 className="text-sm font-bold uppercase tracking-wide">Professional<br/>Experience</h2>
          </div>
          <div className="w-3/4 space-y-8">
            {data.experience.map((exp) => (
              <div key={exp.id}>
                <div className="font-bold text-sm text-black mb-1">
                  {exp.position} | {exp.startDate}-{exp.currentlyWorking ? 'Present' : exp.endDate}
                </div>
                <div className="text-sm text-gray-800 mb-3">{exp.company}</div>
                <ul className="list-disc pl-5 text-sm text-gray-800 space-y-1.5 ml-1">
                  {exp.description.split('. ').filter(d => d.trim().length > 0).map((desc, i) => (
                    <li key={i}>{desc.trim()}{desc.endsWith('.') ? '' : '.'}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Education Gutter Layout */}
        <div className="flex border-t border-black pt-6">
          <div className="w-1/4 pr-4">
            <h2 className="text-sm font-bold uppercase tracking-wide">Education</h2>
          </div>
          <div className="w-3/4 space-y-6">
            {data.education.map((edu) => (
              <div key={edu.id}>
                <div className="font-bold text-sm text-black mb-1">
                  {edu.school} | {edu.startDate}-{edu.endDate || 'Present'}
                </div>
                <div className="text-sm text-gray-800 mb-3">{edu.degree} in {edu.field}</div>
                {edu.details && (
                  <ul className="list-disc pl-5 text-sm text-gray-800 space-y-1">
                    {edu.details.split(', ').map((det, i) => (
                      <li key={i}>{det}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Certificates Gutter Layout */}
        {data.skills && data.skills.length > 0 && (
          <div className="flex border-t border-black pt-6 pb-6">
            <div className="w-1/4 pr-4">
              <h2 className="text-sm font-bold uppercase tracking-wide">Skills &<br/>Certificates</h2>
            </div>
            <div className="w-3/4 grid grid-cols-2 gap-y-6 gap-x-4">
              {data.skills.map((skillGroup, idx) => (
                <div key={idx} className="pr-4">
                  <div className="font-bold text-sm text-black mb-1">{skillGroup.category}</div>
                  <div className="text-sm text-gray-800">{skillGroup.items.join(', ')}</div>
                </div>
              ))}
            </div>
          </div>
        )}
        {/* References */}
        {data.references && data.references.length > 0 && (
          <div className="flex border-t border-black pt-6 pb-6">
            <div className="w-1/4 pr-4">
              <h2 className="text-sm font-bold uppercase tracking-wide">References</h2>
            </div>
            <div className="w-3/4 grid grid-cols-2 gap-y-6 gap-x-4">
              {data.references.map((ref, idx) => (
                <div key={idx} className="pr-4">
                  <div className="font-bold text-sm text-black mb-1">{ref.name}</div>
                  <div className="text-sm text-gray-800">{ref.position}{ref.company ? `, ${ref.company}` : ''}</div>
                  <div className="text-sm text-gray-600 mt-1">{ref.contact}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
