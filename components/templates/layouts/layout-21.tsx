import React from 'react';
import { CVData } from '@/lib/mock-data';
import { Phone, Mail, MapPin, Briefcase, GraduationCap, Lightbulb, MessageSquare, UserSquare2 } from 'lucide-react';

interface Layout21Props {
  data: CVData;
  colorScheme?: { primary: string; secondary: string; accent: string };
  preview?: boolean;
}

export function Layout21({ data, colorScheme, preview = false }: Layout21Props) {
  // Light grey background from the image
  const primaryBg = colorScheme?.primary || '#e6e6e6'; 
  const textColor = '#333333';

  return (
    <div className={`w-full h-full bg-white font-sans flex flex-col ${preview ? 'overflow-hidden' : ''}`} style={{ color: textColor }}>
      
      {/* Header Area */}
      <header className="pt-20 pb-12 px-10 text-center shrink-0" style={{ backgroundColor: primaryBg }}>
        <h1 className="text-[56px] leading-none font-extrabold tracking-[0.1em] uppercase mb-4 text-black">
          {data.personalInfo.fullName}
        </h1>
        <h2 className="text-[22px] font-normal tracking-wide text-gray-800 mb-10">
          {data.experience[0]?.position || 'Marketing Manager'}
        </h2>
        
        <div className="flex flex-wrap justify-center gap-x-10 gap-y-3 text-[14px] font-medium text-gray-700">
          {data.personalInfo.phone && (
            <div className="flex items-center gap-3">
              <div className="bg-[#b3b3b3] rounded-full p-2 shadow-sm text-white"><Phone size={14} fill="currentColor" /></div>
              {data.personalInfo.phone}
            </div>
          )}
          {data.personalInfo.email && (
            <div className="flex items-center gap-3">
              <div className="bg-[#b3b3b3] rounded-full p-2 shadow-sm text-white"><Mail size={14} fill="currentColor" /></div>
              {data.personalInfo.email}
            </div>
          )}
          {data.personalInfo.location && (
            <div className="flex items-center gap-3">
              <div className="bg-[#b3b3b3] rounded-full p-2 shadow-sm text-white"><MapPin size={14} fill="currentColor" /></div>
              {data.personalInfo.location}
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full p-10 overflow-y-auto space-y-12">
        
        {/* Work Experience Section (Full Width) */}
        <section>
          <div className="relative h-10 flex items-center justify-center mb-8" style={{ backgroundColor: primaryBg }}>
            <h3 className="font-bold tracking-[0.2em] text-[18px] uppercase text-black">Work Experience</h3>
            <div className="absolute -right-2 top-1/2 -translate-y-1/2 bg-white border border-gray-300 rounded-full p-2 text-gray-700 shadow-md">
              <Briefcase size={24} />
            </div>
          </div>
          
          <div className="space-y-10 px-6">
            {data.experience.map((exp) => (
              <div key={exp.id}>
                <h4 className="font-bold text-[18px] text-black">
                  {exp.position} | {exp.company}
                </h4>
                <p className="text-[15px] font-bold text-gray-800 mb-2">
                  {exp.startDate} – {exp.currentlyWorking ? 'present' : exp.endDate}
                </p>
                <p className="text-[14px] leading-relaxed text-gray-700 text-justify">
                  {exp.description || "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-2 gap-x-16 gap-y-12">
          
          {/* Education */}
          <section>
            <div className="relative h-10 flex items-center justify-center mb-8" style={{ backgroundColor: primaryBg }}>
              <h3 className="font-bold tracking-[0.2em] text-[18px] uppercase text-black">Education</h3>
              <div className="absolute -right-2 top-1/2 -translate-y-1/2 bg-white border border-gray-300 rounded-full p-2 text-gray-700 shadow-md">
                <GraduationCap size={24} />
              </div>
            </div>
            <div className="space-y-8 px-6">
              {data.education.map((edu) => (
                <div key={edu.id}>
                  <h4 className="font-bold text-[16px] text-black mb-1">{edu.degree}</h4>
                  <p className="text-[14px] font-bold text-gray-800">{edu.school}</p>
                  <p className="text-[14px] text-gray-600">{edu.startDate} – {edu.endDate || 'Present'}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Dynamic Skills & Languages */}
          {data.skills?.map((skillGroup, idx) => (
            <section key={idx}>
              <div className="relative h-10 flex items-center justify-center mb-8" style={{ backgroundColor: primaryBg }}>
                <h3 className="font-bold tracking-[0.2em] text-[18px] uppercase text-black">{skillGroup.category}</h3>
                <div className={`absolute top-1/2 -translate-y-1/2 bg-white border border-gray-300 rounded-full p-2 text-gray-700 shadow-md ${idx % 2 === 0 ? '-left-2' : '-right-2'}`}>
                  {idx % 2 === 0 ? <Lightbulb size={24} /> : <MessageSquare size={24} />}
                </div>
              </div>
              
              {skillGroup.category.toLowerCase().includes('language') ? (
                <div className="grid grid-cols-2 gap-y-6 px-6">
                  {skillGroup.items.map((lang, i) => (
                    <div key={i}>
                      <p className="font-bold text-[16px] text-black">{lang.split(' ')[0]}</p>
                      <p className="text-[14px] text-gray-600">{lang.includes('(') ? lang.split('(')[1].replace(')', '') : 'Fluent'}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <ul className="space-y-2 px-10 list-disc marker:text-black">
                  {skillGroup.items.map((skill, i) => (
                    <li key={i} className="text-[15px] font-medium text-gray-800">
                      {skill}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          {/* Reference */}
          <section>
            <div className="relative h-10 flex items-center justify-center mb-8" style={{ backgroundColor: primaryBg }}>
              <h3 className="font-bold tracking-[0.2em] text-[18px] uppercase text-black">Reference</h3>
              <div className="absolute -left-2 top-1/2 -translate-y-1/2 bg-white border border-gray-300 rounded-full p-2 text-gray-700 shadow-md">
                <UserSquare2 size={24} />
              </div>
            </div>
            <div className="px-6 space-y-4">
              {data.references?.map((ref, i) => (
                <div key={i}>
                  <h4 className="font-bold text-[16px] text-black mb-0.5">{ref.name}</h4>
                  <p className="text-[14px] font-bold text-gray-700">{ref.company} | {ref.position}</p>
                  <p className="text-[14px] text-gray-600">Phone: {ref.contact.split(',')[0]}</p>
                  <p className="text-[14px] text-gray-600">Email: {data.personalInfo.email}</p>
                </div>
              )) || (
                <div>
                  <h4 className="font-bold text-[16px] text-black mb-0.5">Murad Naser</h4>
                  <p className="text-[14px] font-bold text-gray-700">Ginyard International Co. | CEO</p>
                  <p className="text-[14px] text-gray-600">Phone: 123-456-7890</p>
                  <p className="text-[14px] text-gray-600">Email: hello@reallygreatsite.com</p>
                </div>
              )}
            </div>
          </section>

        </div>
      </main>
    </div>
  );
}