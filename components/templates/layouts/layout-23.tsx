import React from 'react';
import { CVData } from '@/lib/mock-data';
import { Phone, Mail, MapPin, Globe, Briefcase, GraduationCap } from 'lucide-react';

interface Layout23Props {
  data: CVData;
  colorScheme?: { primary: string; secondary: string; accent: string };
  preview?: boolean;
}

export function Layout23({ data, colorScheme, preview = false }: Layout23Props) {
  const primaryColor = colorScheme?.primary || '#2878AB'; // Deep medical blue
  const sidebarBg = colorScheme?.accent || '#E9FAF9';     // Pale mint

  return (
    <div className={`w-full h-full bg-white shadow-xl flex flex-col font-sans ${preview ? 'overflow-hidden' : ''}`} style={{ color: '#333' }}>
      
      {/* Header Area */}
      <header className="text-white p-12 pr-14 flex justify-between items-center shrink-0" style={{ backgroundColor: primaryColor }}>
        <div className="max-w-[70%]">
          <h1 className="text-[46px] font-bold mb-1 leading-tight tracking-wide">
            {data.personalInfo.fullName}
          </h1>
          <h2 className="text-[20px] font-medium opacity-90 border-b-[1.5px] border-white/30 pb-5 uppercase tracking-wider">
            {data.experience[0]?.position || 'Professional'}
          </h2>
          
          <div className="grid grid-cols-2 gap-x-12 gap-y-3 mt-6 text-[13.5px] font-medium tracking-wide">
            {data.personalInfo.phone && (
              <div className="flex items-center gap-2.5">
                <Phone size={15} fill="currentColor" className="opacity-80" /> {data.personalInfo.phone}
              </div>
            )}
            {data.personalInfo.email && (
              <div className="flex items-center gap-2.5 break-all">
                <Mail size={15} fill="currentColor" className="opacity-80" /> {data.personalInfo.email}
              </div>
            )}
            {data.personalInfo.location && (
              <div className="flex items-center gap-2.5">
                <MapPin size={15} fill="currentColor" className="opacity-80" /> {data.personalInfo.location}
              </div>
            )}
            {data.projects?.[0]?.link && (
              <div className="flex items-center gap-2.5 break-all">
                <Globe size={15} className="opacity-80" /> {data.projects[0].link}
              </div>
            )}
          </div>
        </div>
        
        {/* Photo */}
        <div className="w-[160px] h-[160px] rounded-full border-[5px] border-white overflow-hidden shadow-sm bg-white/10 shrink-0 flex justify-center items-center">
          {data.personalInfo.photo ? (
            <img src={data.personalInfo.photo} alt="Profile" className="w-full h-full object-cover" />
          ) : (
            <div className="text-5xl font-bold text-white/50">{data.personalInfo.fullName.charAt(0)}</div>
          )}
        </div>
      </header>

      {/* Main Body Split */}
      <div className="flex flex-1 overflow-hidden">
        
        {/* Main Column (60%) */}
        <main className="w-[60%] p-12 pr-10 overflow-y-auto space-y-12 bg-white">
          
          {/* Profile */}
          {data.personalInfo.summary && (
            <section>
              <div className="flex items-center gap-4 mb-6">
                <div className="p-2.5 rounded-full text-white shadow-sm shrink-0" style={{ backgroundColor: primaryColor }}>
                  <Briefcase size={20} />
                </div>
                <h3 className="text-[22px] font-bold tracking-wide" style={{ color: primaryColor }}>Professional Summary</h3>
              </div>
              <p className="text-[14.5px] leading-relaxed text-gray-700 text-justify">
                {data.personalInfo.summary}
              </p>
            </section>
          )}

          {/* Work Experience */}
          <section>
            <div className="flex items-center gap-4 mb-8">
              <div className="p-2.5 rounded-full text-white shadow-sm shrink-0" style={{ backgroundColor: primaryColor }}>
                <Briefcase size={20} />
              </div>
              <h3 className="text-[22px] font-bold tracking-wide" style={{ color: primaryColor }}>Work Experience</h3>
            </div>
            
            <div className="space-y-8 pl-1">
              {data.experience.map((exp) => (
                <div key={exp.id}>
                  <h4 className="font-bold text-[17.5px] text-gray-900 tracking-wide mb-0.5">{exp.position}</h4>
                  <p className="text-[14px] text-gray-600 font-bold italic mb-3">
                    <span style={{ color: primaryColor }}>{exp.company}</span> <span className="mx-1 font-normal text-gray-400">|</span> {exp.startDate} - {exp.currentlyWorking ? 'Present' : exp.endDate}
                  </p>
                  <ul className="list-disc list-outside pl-5 text-[14px] leading-relaxed text-gray-700 space-y-1.5 font-medium">
                    {exp.description.split('\n').filter(d => d.trim()).map((bullet, i) => (
                      <li key={i}>{bullet.replace(/^[•-]\s*/, '')}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Education */}
          <section>
            <div className="flex items-center gap-4 mb-8">
              <div className="p-2.5 rounded-full text-white shadow-sm shrink-0" style={{ backgroundColor: primaryColor }}>
                <GraduationCap size={20} />
              </div>
              <h3 className="text-[22px] font-bold tracking-wide" style={{ color: primaryColor }}>Education</h3>
            </div>
            
            <div className="space-y-6 pl-1">
              {data.education.map((edu) => (
                <div key={edu.id}>
                  <h4 className="font-bold text-[16px] text-gray-900 tracking-wide mb-0.5">{edu.degree}</h4>
                  <p className="text-[14px] text-gray-600 font-bold italic mb-1">
                    <span style={{ color: primaryColor }}>{edu.school}</span> {edu.field ? `| ${edu.field}` : ''}
                  </p>
                  <p className="text-[13.5px] font-bold text-gray-500">
                    {edu.startDate} - {edu.endDate || 'Present'}
                  </p>
                </div>
              ))}
            </div>
          </section>
          
        </main>
        
        {/* Sidebar Column (40%) */}
        <aside className="w-[40%] p-12 pl-10 overflow-y-auto space-y-12" style={{ backgroundColor: sidebarBg }}>
          
          {/* Dynamic Skills */}
          {data.skills?.map((skillGroup, idx) => (
            <section key={idx}>
              <h3 className="text-[20px] font-bold uppercase tracking-wider mb-6" style={{ color: primaryColor }}>{skillGroup.category}</h3>
              <ul className="space-y-3.5 pl-1">
                {skillGroup.items.map((skill, i) => (
                  <li key={i} className="flex items-center gap-3 text-[14.5px] text-gray-800 font-semibold tracking-wide">
                    <span className="w-2 h-2 rounded-full shrink-0 shadow-sm" style={{ backgroundColor: primaryColor }} /> 
                    {skill}
                  </li>
                ))}
              </ul>
            </section>
          ))}

          {/* References */}
          {data.references && data.references.length > 0 && (
            <section>
              <h3 className="text-[20px] font-bold uppercase tracking-wider mb-6" style={{ color: primaryColor }}>References</h3>
              <div className="space-y-6 pl-1">
                {data.references.map((ref, i) => (
                  <div key={i}>
                    <h4 className="font-bold text-[15px] tracking-wide text-gray-900 mb-0.5">{ref.name}</h4>
                    <p className="text-[14px] text-gray-700 italic mb-1 font-medium">{ref.position} {ref.company ? `| ${ref.company}` : ''}</p>
                    <p className="text-[13.5px] text-gray-800 font-bold">{ref.contact}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

        </aside>

      </div>
    </div>
  );
}
