import React from 'react';
import { CVData } from '@/lib/mock-data';
import { Phone, Mail, MapPin, Globe } from 'lucide-react';

interface Layout25Props {
  data: CVData;
  colorScheme?: { primary: string; secondary: string; accent: string };
  preview?: boolean;
}

export function Layout25({ data, colorScheme, preview = false }: Layout25Props) {
  const primaryColor = colorScheme?.primary || '#F85ABB'; // Magenta Pink
  const bgColor = colorScheme?.secondary || '#18170C';    // Dark Olive Charcoal

  return (
    <div className={`w-full h-full font-sans text-white p-14 flex flex-col ${preview ? 'overflow-hidden' : ''}`} style={{ backgroundColor: bgColor }}>
      
      {/* Centered Header */}
      <header className="text-center mb-14 shrink-0">
        <div className="w-[180px] h-[180px] rounded-full border-[5px] border-white mx-auto mb-10 overflow-hidden shadow-lg bg-white/10 flex items-center justify-center">
          {data.personalInfo.photo ? (
            <img src={data.personalInfo.photo} alt="Profile" className="w-full h-full object-cover" />
          ) : (
            <div className="text-6xl font-bold text-white/50">{data.personalInfo.fullName.charAt(0)}</div>
          )}
        </div>
        
        <h1 className="text-[48px] font-black tracking-[0.2em] mb-3 uppercase leading-none" style={{ color: primaryColor }}>
          {data.personalInfo.fullName}
        </h1>
        <p className="text-[17px] tracking-[0.4em] uppercase font-bold text-white/80 border-b border-white/20 pb-6 inline-block mb-6">
          {data.experience[0]?.position || 'Professional'}
        </p>

        {/* Contacts */}
        <div className="flex flex-wrap justify-center gap-x-10 gap-y-3 text-[13.5px] font-bold tracking-wider text-white/90">
          {data.personalInfo.phone && <div className="flex items-center gap-2"><Phone size={15} /> {data.personalInfo.phone}</div>}
          {data.personalInfo.email && <div className="flex items-center gap-2 break-all"><Mail size={15} /> {data.personalInfo.email}</div>}
          {data.personalInfo.location && <div className="flex items-center gap-2"><MapPin size={15} /> {data.personalInfo.location}</div>}
          {data.projects?.[0]?.link && <div className="flex items-center gap-2 break-all"><Globe size={15} /> {data.projects[0].link}</div>}
        </div>
      </header>

      {/* 2-Column Grid (50/50) */}
      <div className="flex flex-1 overflow-hidden gap-x-24">
        
        {/* Left Side -> Work Experience */}
        <div className="w-1/2 overflow-y-auto pr-2 space-y-12">
          
          <section>
            <div className="flex items-center gap-4 mb-10">
              <div className="w-3.5 h-3.5 shrink-0" style={{ backgroundColor: primaryColor }} />
              <h2 className="text-[20px] font-bold uppercase tracking-widest text-white">Work Experience</h2>
            </div>
            
            <div className="space-y-10">
              {data.experience.map((exp) => (
                <div key={exp.id}>
                  <h3 className="italic font-bold text-[16px] uppercase tracking-wide text-white mb-0.5">{exp.position}</h3>
                  <p className="font-bold text-[14.5px] text-white/90 uppercase tracking-widest mb-1">{exp.company}</p>
                  <p className="text-[13px] font-extrabold text-white/50 tracking-wider mb-4">{exp.startDate} - {exp.currentlyWorking ? 'Present' : exp.endDate}</p>
                  
                  <ul className="list-disc list-outside pl-4 text-[13.5px] leading-relaxed text-white/80 font-medium space-y-1.5 marker:text-white/40">
                    {exp.description.split('\n').filter(d => d.trim()).map((bullet, i) => (
                      <li key={i} className="pl-1">{bullet.replace(/^[•-]\s*/, '')}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

        </div>

        {/* Right Side -> Profile, Edu, Skills, Reference */}
        <div className="w-1/2 overflow-y-auto pl-2 space-y-12">
          
          {/* Profile */}
          {data.personalInfo.summary && (
            <section>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-3.5 h-3.5 shrink-0" style={{ backgroundColor: primaryColor }} />
                <h2 className="text-[20px] font-bold uppercase tracking-widest text-white">Profile</h2>
              </div>
              <p className="text-[14px] leading-relaxed text-white/80 text-justify font-medium">
                {data.personalInfo.summary}
              </p>
            </section>
          )}

          {/* Education */}
          <section>
            <div className="flex items-center gap-4 mb-8">
              <div className="w-3.5 h-3.5 shrink-0" style={{ backgroundColor: primaryColor }} />
              <h2 className="text-[20px] font-bold uppercase tracking-widest text-white">Education</h2>
            </div>
            
            <div className="space-y-8">
              {data.education.map((edu) => (
                <div key={edu.id}>
                  <p className="text-[12.5px] font-extrabold text-white/50 tracking-wider mb-1">{edu.startDate} - {edu.endDate || 'Present'}</p>
                  <h3 className="font-bold uppercase text-[15.5px] tracking-wide text-white mb-0.5">{edu.school}</h3>
                  <p className="text-[14px] text-white/80 font-medium italic">{edu.degree} {edu.field ? `| ${edu.field}` : ''}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Skills Grid */}
          <div className="grid grid-cols-2 gap-8">
            {data.skills?.map((skillGroup, idx) => (
              <section key={idx}>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-3.5 h-3.5 shrink-0" style={{ backgroundColor: primaryColor }} />
                  <h2 className="text-[17px] font-bold uppercase tracking-widest text-white">{skillGroup.category}</h2>
                </div>
                <ul className="space-y-3">
                  {skillGroup.items.map((skill, i) => (
                    <li key={i} className="flex items-start gap-3 text-[14px] font-medium text-white/90">
                      <span className="w-1.5 h-1.5 bg-white/60 rounded-full shrink-0 mt-1.5" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>

          {/* References */}
          {data.references && data.references.length > 0 && (
            <section>
              <div className="flex items-center gap-4 mb-8">
                <div className="w-3.5 h-3.5 shrink-0" style={{ backgroundColor: primaryColor }} />
                <h2 className="text-[17px] font-bold uppercase tracking-widest text-white">References</h2>
              </div>
              <div className="space-y-6">
                {data.references.map((ref, i) => (
                  <div key={i}>
                    <h3 className="font-bold text-[15px] tracking-wide uppercase text-white mb-0.5">{ref.name}</h3>
                    <p className="text-[14px] text-white/70 italic font-medium mb-1">{ref.position} {ref.company ? `/ ${ref.company}` : ''}</p>
                    <p className="text-[13.5px] text-white/90 font-bold">{ref.contact}</p>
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
