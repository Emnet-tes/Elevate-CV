import React from 'react';
import { CVData } from '@/lib/mock-data';
import { Phone, Mail, MapPin, Globe } from 'lucide-react';

interface Layout28Props {
  data: CVData;
  colorScheme?: { primary: string; secondary: string; accent: string };
  preview?: boolean;
}

export function Layout28({ data, colorScheme, preview = false }: Layout28Props) {
  const sidebarBg = '#FFFFFF'; // The image uses white for both sides but a subtle gray for markers
  const accentGray = '#D9D9D9'; 

  return (
    <div className={`flex flex-col w-full h-full bg-white font-sans text-black ${preview ? 'overflow-hidden' : ''}`}>
      
      {/* HEADER SECTION */}
      <header className="pt-12 px-10 flex flex-row items-center shrink-0 gap-12">
        {/* Profile Photo */}
        <div className="mb-6 relative">
          <div className="w-52 h-52 rounded-full border-4 border-black overflow-hidden shadow-sm flex items-center justify-center bg-gray-100">
            {data.personalInfo.photo ? (
              <img src={data.personalInfo.photo} alt="Profile" className="w-full h-full object-cover" />
            ) : (
              <div className="text-6xl font-bold text-gray-300">{data.personalInfo.fullName.charAt(0)}</div>
            )}
          </div>
        </div>
        
        {/* Name and Title */}
        <div className="text-start">
          <h1 className="text-[54px] font-black uppercase tracking-tight leading-none mb-2">
            {data.personalInfo.fullName}
          </h1>
          <p className="text-[22px] font-normal text-gray-700 tracking-widest uppercase">
            {data.experience[0]?.position || 'Real Estate Agent'}
          </p>
        </div>
      </header>
      
      {/* BODY SECTION */}
      <div className="flex-1 flex relative border-gray-100">
        
        {/* Timeline dots (Centered between columns) */}
        <div className="absolute left-[38%] top-0 bottom-0 w-[1px] bg-gray-200 z-0">
          {/* PROFILE DOT */}
          <div className="absolute top-8 -left-[7px] w-4 h-4 rounded-full bg-[#D9D9D9] border-2 border-white z-10" />
          {/* WORK EXP DOT */}
          <div className="absolute top-[300px] -left-[7px] w-4 h-4 rounded-full bg-[#D9D9D9] border-2 border-white z-10" />
        </div>

        {/* LEFT COLUMN (Sidebar - 38%) */}
        <aside className="w-[38%] pt-8 pb-10 pr-10 overflow-y-auto z-10">
          
          {/* Contact Section */}
          <section className="mb-12 relative">
            <div className="absolute -left-4 top-[10px] w-12 h-4 bg-[#D9D9D9] rounded-r-full" />
            <h2 className="text-[19px] font-black uppercase tracking-widest pl-12 mb-8">Contact</h2>
            
            <ul className="space-y-4 pl-12">
              <li className="flex items-center gap-3 text-[14px] font-bold">
                <div className="w-7 h-7 bg-black rounded-full flex items-center justify-center text-white shrink-0">
                  <Phone size={14} fill="white" />
                </div>
                {data.personalInfo.phone}
              </li>
              <li className="flex items-center gap-3 text-[14px] font-bold">
                <div className="w-7 h-7 bg-black rounded-full flex items-center justify-center text-white shrink-0">
                  <Mail size={14} fill="white" />
                </div>
                <span className="break-all">{data.personalInfo.email}</span>
              </li>
              <li className="flex items-center gap-3 text-[14px] font-bold">
                <div className="w-7 h-7 bg-black rounded-full flex items-center justify-center text-white shrink-0">
                  <MapPin size={14} fill="white" />
                </div>
                {data.personalInfo.location}
              </li>
              <li className="flex items-center gap-3 text-[14px] font-bold">
                <div className="w-7 h-7 bg-black rounded-full flex items-center justify-center text-white shrink-0">
                  <Globe size={14} />
                </div>
                www.reallygreatsite.com
              </li>
            </ul>
          </section>

          {/* Education Section */}
          <section className="mb-12 relative">
            <div className="absolute -left-4 top-[10px] w-12 h-4 bg-[#D9D9D9] rounded-r-full" />
            <h2 className="text-[19px] font-black uppercase tracking-widest pl-12 mb-6">Education</h2>
            <div className="pl-12 space-y-1">
              {data.education.map((edu, i) => (
                <div key={i} className="mb-4">
                  <p className="font-black text-[15px]">{edu.school || 'University'}</p>
                  <p className="text-[14px] text-gray-500 font-medium">{edu.startDate} - {edu.endDate}</p>
                  <p className="text-[14px] text-gray-600 font-medium">{edu.degree}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Awards Section */}
          <section className="mb-12 relative">
            <div className="absolute -left-4 top-[10px] w-12 h-4 bg-[#D9D9D9] rounded-r-full" />
            <h2 className="text-[19px] font-black uppercase tracking-widest pl-12 mb-6 leading-tight">Awards &<br/>Certifications</h2>
            <ul className="pl-12 space-y-2">
              <li className="text-[14px] font-medium flex gap-2 items-start">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-black shrink-0" />
                Licensed Real Estate Agent
              </li>
              <li className="text-[14px] font-medium flex gap-2 items-start">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-black shrink-0" />
                Certified Real Estate Negotiator
              </li>
              <li className="text-[14px] font-medium flex gap-2 items-start">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-black shrink-0" />
                Top Sales Agent Award 2016
              </li>
            </ul>
          </section>

          {/* Dynamic Skills Sections */}
          {data.skills?.map((skillGroup, idx) => (
            <section key={idx} className="relative mb-12">
              <div className="absolute -left-4 top-[10px] w-12 h-4 bg-[#D9D9D9] rounded-r-full" />
              <h2 className="text-[19px] font-black uppercase tracking-widest pl-12 mb-6">{skillGroup.category}</h2>
              <ul className="pl-12 space-y-2">
                {skillGroup.items.map((skill, i) => (
                  <li key={i} className="text-[14px] font-medium flex gap-2 items-start">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-black shrink-0" />
                    {skill}
                  </li>
                ))}
              </ul>
            </section>
          ))}

          {/* References Section */}
          {data.references && data.references.length > 0 && (
            <section className="mb-12 relative">
              <div className="absolute -left-4 top-[10px] w-12 h-4 bg-[#D9D9D9] rounded-r-full" />
              <h2 className="text-[19px] font-black uppercase tracking-widest pl-12 mb-6">References</h2>
              <div className="pl-12 space-y-4">
                {data.references.map((ref, idx) => (
                  <div key={idx} className="mb-4">
                    <p className="font-black text-[15px]">{ref.name}</p>
                    <p className="text-[14px] text-gray-500 font-medium">{ref.position} - {ref.company}</p>
                    <p className="text-[14px] text-gray-600 font-medium italic mt-1">{ref.contact}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

        </aside>
        
        {/* RIGHT COLUMN (Main Content - 62%) */}
        <main className="flex-1 pt-8 pb-10 pl-16 pr-12 overflow-y-auto">
          
          {/* Profile Section */}
          <section className="mb-16">
            <h2 className="text-[20px] font-black uppercase tracking-[0.2em] mb-8">Profile</h2>
            <p className="text-[15px] leading-relaxed text-gray-600 text-justify">
              {data.personalInfo.summary || "I am an experienced Real Estate Agent with a passion for helping clients find their dream homes..."}
            </p>
          </section>

          {/* Experience Section */}
          <section>
            <h2 className="text-[20px] font-black uppercase tracking-[0.2em] mb-10">Work Experience</h2>
            
            <div className="space-y-12">
              {data.experience.map((exp, index) => (
                <div key={index}>
                  <p className="text-[14px] uppercase text-gray-500 font-bold mb-1 tracking-widest">{exp.position}</p>
                  <h3 className="font-black text-[18px] text-black mb-1">{exp.company}</h3>
                  <p className="text-[14px] italic text-gray-500 mb-4">{exp.startDate} - {exp.currentlyWorking ? 'Present' : exp.endDate}</p>
                  
                  <ul className="space-y-2">
                    {exp.description.split('\n').filter(d => d.trim()).map((bullet, i) => (
                      <li key={i} className="text-[14px] text-gray-600 flex gap-3 items-start leading-relaxed">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-black shrink-0" />
                        {bullet.replace(/^[•-]\s*/, '')}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

        </main>

      </div>
    </div>
  );
}