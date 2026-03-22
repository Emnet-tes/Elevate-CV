import React from 'react';
import { CVData } from '@/lib/mock-data';
import { Phone, Mail, MapPin, Globe, ChevronRight } from 'lucide-react';

interface Layout27Props {
  data: CVData;
  colorScheme?: { primary: string; secondary: string; accent: string };
  preview?: boolean;
}

export function Layout27({ data, colorScheme, preview = false }: Layout27Props) {
  const sidebarColor = colorScheme?.primary || '#A58E8E';    // Mauve
  const headerBlockColor = colorScheme?.secondary || '#E6DBDB'; // Light Blush

  return (
    <div className={`flex w-full h-full bg-white ${preview ? 'overflow-hidden' : ''}`} style={{ color: '#333' }}>
      
      {/* 34% Left Sidebar */}
      <aside className="relative w-[34%] pt-64 p-10 text-white shrink-0 overflow-visible" style={{ backgroundColor: sidebarColor }}>
        
        {/* Overlapping Photo */}
        <div className="absolute  top-5 h-[200px] w-[200px] rounded-full border-[8px] border-white z-20 overflow-hidden shadow-sm bg-white/20 flex items-center justify-center">
          {data.personalInfo.photo ? (
            <img src={data.personalInfo.photo} alt="Profile" className="w-full h-full object-cover" />
          ) : (
            <div className="text-7xl font-bold text-white/60 font-serif">{data.personalInfo.fullName.charAt(0)}</div>
          )}
        </div>
        
        <div className="space-y-12">
          {/* Profile */}
          {data.personalInfo.summary && (
            <section>
              <h2 className="mb-4 text-[17px] font-bold uppercase tracking-widest border-b-[1.5px] border-white/40 pb-2.5">Profile</h2>
              <p className="text-[14px] leading-relaxed text-white/90 text-justify font-serif">
                {data.personalInfo.summary}
              </p>
            </section>
          )}

           {/* Contacts */}
          <section>
            <h2 className="mb-4 text-[17px] font-bold uppercase tracking-widest border-b-[1.5px] border-white/40 pb-2.5">Contact</h2>
            <ul className="space-y-4 text-[13.5px] font-semibold text-white/90 tracking-wide break-all">
              {data.personalInfo.phone && <li className="flex items-center gap-3"><Phone size={15} /> {data.personalInfo.phone}</li>}
              {data.personalInfo.email && <li className="flex items-center gap-3"><Mail size={15} /> {data.personalInfo.email}</li>}
              {data.personalInfo.location && <li className="flex items-center gap-3"><MapPin size={15} /> {data.personalInfo.location}</li>}
              {data.projects?.[0]?.link && <li className="flex items-center gap-3"><Globe size={15} /> {data.projects[0].link}</li>}
            </ul>
          </section>

          {/* Skills & Categories */}
          {data.skills && data.skills.length > 0 && (
            <div className="space-y-12">
              {data.skills.map((skillGroup, idx) => (
                <section key={idx}>
                  <h2 className="mb-4 text-[17px] font-bold uppercase tracking-widest border-b-[1.5px] border-white/40 pb-2.5">{skillGroup.category}</h2>
                  <ul className="space-y-3">
                    {skillGroup.items.map((skill, i) => (
                      <li key={i} className="text-[14px] font-semibold text-white/90 tracking-wide flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-white/60 shrink-0" /> {skill}
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          )}

          {/* References */}
          {data.references && data.references.length > 0 && (
            <section>
              <h2 className="mb-4 text-[17px] font-bold uppercase tracking-widest border-b-[1.5px] border-white/40 pb-2.5">References</h2>
              <ul className="space-y-4">
                {data.references.map((ref, idx) => (
                  <li key={idx}>
                    <h3 className="text-[14.5px] font-bold text-white/90 mb-0.5">{ref.name}</h3>
                    <p className="text-[13px] text-white/70 italic mb-1">{ref.position} @ {ref.company}</p>
                    <p className="text-[13px] text-white/90">{ref.contact}</p>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </aside>

      {/* 66% Main Body */}
      <main className="w-[66%] flex flex-col bg-white overflow-y-auto">
        
        {/* Header Block overlapping */}
        <header className="h-[280px] pl-32 pr-12 pt-24 shrink-0 flex flex-col justify-center" style={{ backgroundColor: headerBlockColor }}>
          <h1 className="text-[60px] font-black uppercase leading-[0.85] tracking-tight text-gray-900 drop-shadow-sm mb-2">
            {data.personalInfo.fullName.split(' ')[0]}<br/>
            {data.personalInfo.fullName.split(' ').slice(1).join(' ')}
          </h1>
          <p className="mt-4 text-[26px] font-serif italic text-gray-700 font-medium">
            {data.experience[0]?.position || 'Professional'}
          </p>
        </header>

        {/* Content */}
        <div className="p-12 pl-24 space-y-12">
          
          {/* Education */}
          <section>
            <div className="relative mb-8">
              <div className="absolute -left-12 top-0.5 w-[30px] h-[22px] bg-[#E8E8E8] flex items-center justify-center rounded-sm text-gray-400">
                <ChevronRight size={16} strokeWidth={4} />
              </div>
              <h2 className="text-[20px] font-bold uppercase tracking-[0.2em] text-gray-900">Education</h2>
            </div>
            
            <div className="space-y-8">
              {data.education.map((edu) => (
                <div key={edu.id}>
                  <h3 className="font-black text-[16px] text-gray-900 uppercase tracking-wide mb-0.5">{edu.school}</h3>
                  <p className="text-[14px] font-serif italic text-gray-700 font-medium mb-1.5">
                    {edu.degree} {edu.field ? `| ${edu.field}` : ''}
                  </p>
                  <p className="text-[13px] font-bold text-gray-500 uppercase tracking-wider">{edu.startDate} - {edu.endDate || 'Present'}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Work Experience */}
          <section>
            <div className="relative mb-8">
              <div className="absolute -left-12 top-0.5 w-[30px] h-[22px] bg-[#E8E8E8] flex items-center justify-center rounded-sm text-gray-400">
                <ChevronRight size={16} strokeWidth={4} />
              </div>
              <h2 className="text-[20px] font-bold uppercase tracking-[0.2em] text-gray-900">Experience</h2>
            </div>
            
            <div className="space-y-10">
              {data.experience.map((exp) => (
                <div key={exp.id}>
                  <h3 className="font-black text-[16.5px] text-gray-900 uppercase tracking-wide mb-0.5">{exp.position}</h3>
                  <p className="text-[14.5px] font-serif italic text-gray-700 font-medium mb-1.5">{exp.company}</p>
                  <p className="text-[13px] font-bold text-gray-500 uppercase tracking-wider mb-4">{exp.startDate} - {exp.currentlyWorking ? 'Present' : exp.endDate}</p>
                  
                  <ul className="list-disc list-outside pl-4 text-[14px] leading-relaxed text-gray-600 font-medium space-y-1.5">
                    {exp.description.split('\n').filter(d => d.trim()).map((bullet, i) => (
                      <li key={i}>{bullet.replace(/^[•-]\s*/, '')}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

        </div>
      </main>

    </div>
  );
}
