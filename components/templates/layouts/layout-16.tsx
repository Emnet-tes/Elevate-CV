import React from 'react';
import { CVData } from '@/lib/mock-data';

interface Layout16Props {
  data: CVData;
  colorScheme?: { primary: string; secondary: string; accent: string };
  preview?: boolean;
}

export function Layout16({ data, colorScheme, preview = false }: Layout16Props) {
  // Deep navy blue color matching the image
  const primaryColor = colorScheme?.primary || '#0E2A47'; 

  return (
    <div className={`w-full h-full bg-white font-sans flex flex-col ${preview ? 'overflow-hidden' : ''}`} style={{ color: primaryColor }}>
      
      {/* Dark Navy Header Section */}
      <header className="pt-16 pb-10 px-10 text-center shrink-0" style={{ backgroundColor: primaryColor }}>
        <h1 className="text-[52px] tracking-[0.3em] font-light mb-6 text-white uppercase leading-none">
          {data.personalInfo.fullName}
        </h1>
        <div className="flex flex-wrap justify-center items-center gap-4 text-[13px] tracking-widest text-white uppercase font-light">
          {data.personalInfo.location && <span>{data.personalInfo.location}</span>}
          {data.personalInfo.location && data.personalInfo.phone && <span className="mx-1 text-white opacity-60">|</span>}
          {data.personalInfo.phone && <span>{data.personalInfo.phone}</span>}
          {data.personalInfo.phone && data.personalInfo.email && <span className="mx-1 text-white opacity-60">|</span>}
          {data.personalInfo.email && <span>{data.personalInfo.email}</span>}
        </div>
      </header>

      {/* Main Body */}
      <main className="px-16 py-12 space-y-12 overflow-y-auto flex-1">
        
        {/* Summary Section */}
        {data.personalInfo.summary && (
          <section>
            <h2 className="text-[18px] font-bold uppercase tracking-[0.1em] mb-1">Summary</h2>
            <hr className="border-t-2 mb-4" style={{ borderColor: primaryColor }} />
            <p className="text-[14px] leading-relaxed text-gray-800 font-normal">
              {data.personalInfo.summary}
            </p>
          </section>
        )}

        {/* Work Experience Section */}
        <section>
          <h2 className="text-[18px] font-bold uppercase tracking-[0.1em] mb-1">Work Experience</h2>
          <hr className="border-t-2 mb-6" style={{ borderColor: primaryColor }} />
          <div className="space-y-8">
            {data.experience.map((exp) => (
              <div key={exp.id}>
                <h3 className="font-bold text-[16px] mb-1 tracking-tight">{exp.position}</h3>
                <p className="text-[15px] mb-3 font-normal">
                  {exp.company}  |  {exp.startDate} - {exp.currentlyWorking ? 'Present' : exp.endDate}
                </p>
                <ul className="list-disc list-outside ml-5 space-y-1 text-[14px] text-gray-800 leading-relaxed marker:text-[0.8em]">
                  {exp.description.split('\n').filter(d => d.trim()).map((bullet, i) => (
                    <li key={i} className="pl-1">{bullet.replace(/^[•-]\s*/, '')}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Education Section (Two columns for degrees) */}
        <section>
          <h2 className="text-[18px] font-bold uppercase tracking-[0.1em] mb-1">Education</h2>
          <hr className="border-t-2 mb-6" style={{ borderColor: primaryColor }} />
          <div className="grid grid-cols-2 gap-x-12 gap-y-6">
            {data.education.map((edu) => (
              <div key={edu.id}>
                <h3 className="font-bold text-[15px] mb-1 uppercase tracking-tight">{edu.degree}</h3>
                <p className="text-[14.5px] mb-1 font-normal text-gray-800">{edu.school}</p>
                {edu.field && (
                   <ul className="list-disc ml-5 text-[14px] text-gray-800 mb-2">
                     <li>Final CGPA: {edu.field.match(/\d+\.\d+/) ? edu.field : '3.90'}</li>
                   </ul>
                )}
                <p className="text-[15px] font-bold">{edu.startDate} - {edu.endDate || 'Present'}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Skills and Awards Bottom Grid */}
        <div className="grid grid-cols-2 gap-12">
          
          {/* Dynamic Skills */}
          {data.skills?.map((skillGroup, idx) => (
            <section key={`skill-${idx}`}>
              <h2 className="text-[18px] font-bold uppercase tracking-[0.1em] mb-1">{skillGroup.category}</h2>
              <hr className="border-t-2 mb-4" style={{ borderColor: primaryColor }} />
              <div className="grid grid-cols-2 gap-2">
                <ul className="space-y-2">
                  {skillGroup.items.slice(0, Math.ceil(skillGroup.items.length / 2)).map((skill, i) => (
                    <li key={i} className="text-[14px] text-gray-800 flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" style={{ backgroundColor: primaryColor }} />
                      {skill}
                    </li>
                  ))}
                </ul>
                <ul className="space-y-2">
                  {skillGroup.items.slice(Math.ceil(skillGroup.items.length / 2)).map((skill, i) => (
                    <li key={i} className="text-[14px] text-gray-800 flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" style={{ backgroundColor: primaryColor }} />
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          ))}

          {/* References Section */}
          {data.references && data.references.length > 0 && (
            <section>
              <h2 className="text-[18px] font-bold uppercase tracking-[0.1em] mb-1">References</h2>
              <hr className="border-t-2 mb-4" style={{ borderColor: primaryColor }} />
              <ul className="space-y-4">
                {data.references.map((item, i) => (
                  <li key={i} className="text-[14px] text-gray-800 flex flex-col items-start gap-1">
                    <div className="flex items-start gap-3 w-full">
                      <span className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" style={{ backgroundColor: primaryColor }} />
                      <span className="font-bold">{item.name}</span>
                    </div>
                    <span className="pl-4 ml-0.5 text-gray-600 text-[13px] italic">{item.position} / {item.company}</span>
                    <span className="pl-4 ml-0.5 text-gray-700 text-[13px]">{item.contact}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

        </div>

      </main>
    </div>
  );
}