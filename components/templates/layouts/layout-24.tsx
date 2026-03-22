import React from 'react';
import { CVData } from '@/lib/mock-data';
import { Phone, Mail, MapPin, Globe } from 'lucide-react';

interface Layout24Props {
  data: CVData;
  colorScheme?: { primary: string; secondary: string; accent: string };
  preview?: boolean;
}

export function Layout24({ data, colorScheme, preview = false }: Layout24Props) {
  const primaryColor = colorScheme?.primary || '#343434'; // Dark gray

  return (
    <div className={`w-full h-full bg-white font-sans flex flex-col ${preview ? 'overflow-hidden' : ''}`} style={{ color: '#333' }}>
      
      {/* Header */}
      <div className="flex justify-between items-center px-14 pt-14 pb-8 shrink-0">
        <div>
          <h1 className="text-[48px] font-black tracking-tight text-black uppercase mb-1" style={{ color: primaryColor }}>
            {data.personalInfo.fullName}
          </h1>
          <p className="text-[22px] font-medium tracking-[0.2em] text-gray-500 uppercase">
            {data.experience[0]?.position || 'Professional'}
          </p>
        </div>
        
        {/* Photo */}
        <div className="w-[150px] h-[150px] rounded-full overflow-hidden bg-gray-100 shrink-0 shadow-sm border-[4px] border-white">
          {data.personalInfo.photo ? (
            <img src={data.personalInfo.photo} alt="Profile" className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-4xl text-gray-400 font-bold">
              {data.personalInfo.fullName.charAt(0)}
            </div>
          )}
        </div>
      </div>

      {/* Contact Bar */}
      <div className="bg-[#F4F4F4] border-y-[1.5px] border-[#D1D1D1] py-4 px-8 flex justify-center flex-wrap gap-x-12 gap-y-3 text-[13.5px] font-bold text-gray-700 tracking-wide shrink-0">
        {data.personalInfo.phone && (
          <div className="flex items-center gap-2"><Phone size={15} className="text-gray-500" fill="currentColor" /> {data.personalInfo.phone}</div>
        )}
        {data.personalInfo.email && (
          <div className="flex items-center gap-2 break-all"><Mail size={15} className="text-gray-500" fill="currentColor" /> {data.personalInfo.email}</div>
        )}
        {data.personalInfo.location && (
          <div className="flex items-center gap-2"><MapPin size={15} className="text-gray-500" fill="currentColor" /> {data.personalInfo.location}</div>
        )}
        {data.projects?.[0]?.link && (
          <div className="flex items-center gap-2 break-all"><Globe size={15} className="text-gray-500" /> {data.projects[0].link}</div>
        )}
      </div>

      {/* Main Body */}
      <div className="grid grid-cols-3 gap-16 p-14 pb-12 overflow-y-auto flex-1">
        
        {/* Left Col (2/3) */}
        <div className="col-span-2 space-y-12">
          
          {/* Work Experience */}
          <section>
            <h2 className="text-[20px] font-bold uppercase tracking-widest mb-8" style={{ color: primaryColor }}>Work Experience</h2>
            <div className="space-y-10">
              {data.experience.map((exp) => (
                <div key={exp.id} className="grid grid-cols-4 gap-6">
                  {/* Left block: Company/Dates */}
                  <div className="col-span-1 pt-1 text-right">
                    <div className="font-bold text-[14px] text-gray-800 uppercase tracking-wide leading-snug">{exp.company}</div>
                    <div className="text-[13px] font-bold text-gray-500 mt-1">{exp.startDate} - {exp.currentlyWorking ? 'Present' : exp.endDate}</div>
                  </div>
                  {/* Right block: Title/Desc */}
                  <div className="col-span-3 border-l-[1.5px] border-gray-200 pl-6">
                    <h3 className="font-black text-[16.5px] uppercase tracking-wide mb-3" style={{ color: primaryColor }}>{exp.position}</h3>
                    <ul className="list-disc list-outside pl-4 text-[14px] leading-relaxed text-gray-600 font-medium space-y-1.5">
                      {exp.description.split('\n').filter(d => d.trim()).map((bullet, i) => (
                        <li key={i}>{bullet.replace(/^[•-]\s*/, '')}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Education */}
          <section>
            <h2 className="text-[20px] font-bold uppercase tracking-widest mb-8" style={{ color: primaryColor }}>Education</h2>
            <div className="space-y-8">
              {data.education.map((edu) => (
                <div key={edu.id} className="grid grid-cols-4 gap-6">
                  <div className="col-span-1 pt-1 text-right">
                    <div className="font-bold text-[14px] text-gray-800 uppercase tracking-wide leading-snug">{edu.school}</div>
                    <div className="text-[13px] font-bold text-gray-500 mt-1">{edu.startDate} - {edu.endDate || 'Present'}</div>
                  </div>
                  <div className="col-span-3 border-l-[1.5px] border-gray-200 pl-6 flex flex-col justify-center">
                    <h3 className="font-black text-[15.5px] uppercase tracking-wide mb-1" style={{ color: primaryColor }}>{edu.degree}</h3>
                    {edu.field && <p className="text-[14px] text-gray-600 font-medium">{edu.field}</p>}
                  </div>
                </div>
              ))}
            </div>
          </section>

        </div>
        
        {/* Right Col (1/3) */}
        <div className="space-y-12">
          
          {/* Profile */}
          {data.personalInfo.summary && (
            <section>
              <h2 className="text-[19px] font-bold uppercase tracking-widest mb-5" style={{ color: primaryColor }}>Profile</h2>
              <p className="text-[14px] leading-relaxed text-gray-600 text-justify font-medium">
                {data.personalInfo.summary}
              </p>
            </section>
          )}

          {/* Dynamic Skills */}
          {data.skills?.map((skillGroup, idx) => (
            <section key={idx}>
              <h2 className="text-[19px] font-bold uppercase tracking-widest mb-5" style={{ color: primaryColor }}>{skillGroup.category}</h2>
              <ul className="space-y-3">
                {skillGroup.items.map((skill, i) => (
                  <li key={i} className="flex items-center gap-3 text-[14px] font-bold text-gray-700">
                    <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: primaryColor }} />
                    {skill}
                  </li>
                ))}
              </ul>
            </section>
          ))}

          {/* References */}
          {data.references && data.references.length > 0 && (
            <section>
              <h2 className="text-[19px] font-bold uppercase tracking-widest mb-5" style={{ color: primaryColor }}>References</h2>
              <div className="space-y-6">
                {data.references.map((ref, i) => (
                  <div key={i}>
                    <h3 className="font-black text-[14.5px] tracking-wide uppercase mb-0.5" style={{ color: primaryColor }}>{ref.name}</h3>
                    <p className="text-[13.5px] text-gray-600 italic font-medium mb-1">{ref.position} {ref.company ? `/ ${ref.company}` : ''}</p>
                    <p className="text-[13px] text-gray-600 font-bold">{ref.contact}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

        </div>

      </div>
    </div>
  );
}
