import React from 'react';
import { CVData } from '@/lib/mock-data';
import { Phone, Mail, MapPin, Globe, User, GraduationCap, FolderCode, Trophy } from 'lucide-react';

interface Layout30Props {
  data: CVData;
  colorScheme?: { primary: string; secondary: string; accent: string };
  preview?: boolean;
}

export function Layout30({ data, colorScheme, preview = false }: Layout30Props) {
  const sidebarBg = '#F0E9ED'; // Lavender Grey
  const plumAccent = '#542C4B'; // Deep Plum
  const textColor = '#1A1A1A';

  return (
    <div className={`flex w-full h-full bg-white font-sans ${preview ? 'overflow-hidden' : ''}`} style={{ color: textColor }}>
      
      {/* SIDEBAR PILLAR (Continuous from top to bottom) */}
      <aside className="w-[32%] flex flex-col shrink-0 overflow-y-auto z-10" style={{ backgroundColor: sidebarBg }}>
        
        {/* Photo Section - Offset vertically */}
        <div className="pt-16 pb-10 flex justify-center">
          <div className="w-52 h-52 rounded-full border-[6px] border-[#542C4B] shadow-sm overflow-hidden flex justify-center items-center bg-white">
            {data.personalInfo.photo ? (
              <img src={data.personalInfo.photo} alt="Profile" className="w-full h-full object-cover" />
            ) : (
              <div className="text-6xl font-black text-gray-300">{data.personalInfo.fullName.charAt(0)}</div>
            )}
          </div>
        </div>
        
        <div className="p-8 pt-4 space-y-12">
          {/* Contact Section */}
          <section>
            <h3 className="text-[19px] font-black uppercase tracking-widest pb-1.5 mb-6 border-b-2" style={{ color: plumAccent, borderColor: plumAccent }}>Contact</h3>
            <ul className="space-y-4 text-[13.5px] font-medium">
              {data.personalInfo.phone && (
                <li className="flex flex-col">
                  <span className="font-bold flex items-center gap-2" style={{ color: plumAccent }}><Phone size={14} fill="currentColor" /> Phone:</span>
                  <span className="text-gray-700 mt-1">{data.personalInfo.phone}</span>
                </li>
              )}
              {data.personalInfo.email && (
                <li className="flex flex-col">
                  <span className="font-bold flex items-center gap-2" style={{ color: plumAccent }}><Mail size={14} fill="currentColor" /> Email Address:</span>
                  <span className="text-gray-700 mt-1 break-all">{data.personalInfo.email}</span>
                </li>
              )}
              {data.personalInfo.location && (
                <li className="flex flex-col">
                  <span className="font-bold flex items-center gap-2" style={{ color: plumAccent }}><MapPin size={14} fill="currentColor" /> Address:</span>
                  <span className="text-gray-700 mt-1">{data.personalInfo.location}</span>
                </li>
              )}
              <li className="flex flex-col">
                <span className="font-bold flex items-center gap-2" style={{ color: plumAccent }}><Globe size={14} /> Website:</span>
                <span className="text-gray-700 mt-1 break-all uppercase text-[11px]">www.reallygreatsite.com</span>
              </li>
            </ul>
          </section>

          {/* Dynamic Skills */}
          {data.skills?.map((skillGroup, idx) => (
            <section key={idx} className={idx === data.skills!.length - 1 ? "pb-8" : ""}>
              <h3 className="text-[19px] font-black uppercase tracking-widest pb-1.5 mb-5 border-b-2" style={{ color: plumAccent, borderColor: plumAccent }}>
                {skillGroup.category}
              </h3>
              <ul className="space-y-2.5 text-[14px] font-medium">
                {skillGroup.items.map((skill, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: plumAccent }} />
                    {skill}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 flex flex-col bg-white overflow-y-auto">
        
        {/* Top White Spacer (Header starts below sidebar top) */}
        <div className="h-8 w-full bg-white shrink-0" />

        {/* Dark Plum Header Block */}
        <header className="py-10 px-12 flex flex-col justify-center shrink-0" style={{ backgroundColor: plumAccent, color: '#FFFFFF' }}>
          <h1 className="text-[52px] leading-none font-black tracking-tight uppercase">
            {data.personalInfo.fullName}
          </h1>
          <p className="text-[20px] font-medium tracking-[0.35em] uppercase opacity-90 mt-4">
            {data.experience[0]?.position || 'Computer Science Student'}
          </p>
        </header>

        {/* Timeline Content Section */}
        <div className="p-14 pl-20 relative flex-1 space-y-16">
          
          {/* Vertical Timeline Line */}
          <div className="absolute left-[44px] top-10 bottom-10 w-[2px] opacity-25" style={{ backgroundColor: plumAccent }} />

          {/* Profile Section */}
          <section className="relative">
            <div className="absolute -left-[54px] top-0 w-9 h-9 flex items-center justify-center rounded-sm z-10 text-white shadow-sm" style={{ backgroundColor: plumAccent }}>
              <User size={18} fill="white" />
            </div>
            <div className="flex items-center gap-5 mb-5">
              <h3 className="text-[24px] font-black uppercase tracking-widest" style={{ color: plumAccent }}>Profile</h3>
              <div className="flex-grow h-px bg-gray-300" />
            </div>
            <p className="text-[15px] leading-relaxed text-gray-700 text-justify font-medium">
              {data.personalInfo.summary || "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation."}
            </p>
          </section>

          {/* Education Section */}
          <section className="relative">
            <div className="absolute -left-[54px] top-0 w-9 h-9 flex items-center justify-center rounded-sm z-10 text-white shadow-sm" style={{ backgroundColor: plumAccent }}>
              <GraduationCap size={20} fill="white" />
            </div>
            <div className="flex items-center gap-5 mb-8">
              <h3 className="text-[24px] font-black uppercase tracking-widest" style={{ color: plumAccent }}>Education</h3>
              <div className="flex-grow h-px bg-gray-300" />
            </div>
            <div className="space-y-10">
              {data.education.map((edu) => (
                <div key={edu.id} className="relative">
                  <div className="absolute -left-[40px] top-2 w-2 h-2 rounded-full" style={{ backgroundColor: plumAccent }} />
                  <div className="flex justify-between items-baseline mb-1">
                    <h4 className="font-black text-[17px] text-gray-900 pr-4 uppercase tracking-tight">{edu.degree}</h4>
                    <span className="text-[14px] text-gray-500 font-bold whitespace-nowrap">{edu.startDate} - {edu.endDate}</span>
                  </div>
                  <p className="text-[15px] font-bold text-gray-700">{edu.school} | {edu.field}</p>
                  <p className="text-[14px] font-bold mt-1" style={{ color: plumAccent }}>GPA: 3.8 / 4.0</p>
                </div>
              ))}
            </div>
          </section>

          {/* Projects Section */}
          {data.projects && data.projects.length > 0 && (
            <section className="relative">
              <div className="absolute -left-[54px] top-0 w-9 h-9 flex items-center justify-center rounded-sm z-10 text-white shadow-sm" style={{ backgroundColor: plumAccent }}>
                <FolderCode size={18} fill="white" />
              </div>
              <div className="flex items-center gap-5 mb-8">
                <h3 className="text-[24px] font-black uppercase tracking-widest" style={{ color: plumAccent }}>Projects</h3>
                <div className="flex-grow h-px bg-gray-300" />
              </div>
              <div className="space-y-10">
                {data.projects.map((proj) => (
                  <div key={proj.id} className="relative">
                    <div className="absolute -left-[40px] top-2 w-2 h-2" style={{ backgroundColor: plumAccent }} />
                    <div className="flex justify-between items-baseline mb-2">
                      <h4 className="font-black text-[17px] text-gray-900 pr-4 uppercase tracking-tight">{proj.name}</h4>
                      <span className="text-[12px] text-gray-500 font-bold uppercase">{proj.technologies.join(' • ')}</span>
                    </div>
                    <p className="text-[14.5px] leading-relaxed text-gray-600 mb-2 font-medium">
                      {proj.description}
                    </p>
                    {proj.link && (
                      <p className="text-[13px] font-bold" style={{ color: plumAccent }}>
                        Link: {proj.link}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* References Section Tracker */}
          {data.references && data.references.length > 0 && (
            <section className="relative pb-10">
              <div className="absolute -left-[54px] top-0 w-9 h-9 flex items-center justify-center rounded-sm z-10 text-white shadow-sm " style={{ backgroundColor: plumAccent }}>
                <Trophy size={18} fill="white" />
              </div>
              <div className="flex items-center gap-5 mb-8">
                <h3 className="text-[24px] font-black uppercase tracking-widest" style={{ color: plumAccent }}>References</h3>
                <div className="flex-grow h-px bg-gray-300" />
              </div>
              <ul className="space-y-6">
                {data.references.map((ref, i) => (
                  <li key={i} className="relative pl-2 text-[15px] leading-relaxed text-gray-700 font-medium">
                    <div className="absolute -left-[40px] top-2 w-2 h-2 rounded-full" style={{ backgroundColor: plumAccent }} />
                    <span className="font-bold text-gray-900">{ref.name}</span> — {ref.position} @ {ref.company} 
                    <br />
                    <span className="text-[13px] italic opacity-80">{ref.contact}</span>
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