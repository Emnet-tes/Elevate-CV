import React from 'react';
import { CVData } from '@/lib/mock-data';
import { Briefcase, GraduationCap, Settings } from 'lucide-react';

interface Layout26Props {
  data: CVData;
  colorScheme?: { primary: string; secondary: string; accent: string };
  preview?: boolean;
}

export function Layout26({ data, colorScheme, preview = false }: Layout26Props) {
  const primaryColor = colorScheme?.primary || '#10355a'; // Deep Navy

  return (
    <div className={`flex w-full h-full bg-white font-sans ${preview ? 'overflow-hidden' : ''}`} style={{ color: '#333' }}>
      
      {/* 30% Left Sidebar */}
      <aside className="w-[32%] p-8 text-white flex flex-col shrink-0 overflow-y-auto" style={{ backgroundColor: primaryColor }}>
        
        {/* Photo Container */}
        <div className="mb-12 mt-4 flex justify-center">
          <div className="h-48 w-48 rounded-full border-[10px] border-white overflow-hidden shadow-xl">
            {data.personalInfo.photo ? (
              <img src={data.personalInfo.photo} alt="Profile" className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full bg-navy-800 flex items-center justify-center text-5xl font-bold text-white/30">
                {data.personalInfo.fullName.charAt(0)}
              </div>
            )}
          </div>
        </div>
        
        {/* Profile Info */}
        {data.personalInfo.summary && (
          <section className="mb-10">
            <h2 className="mb-3 text-[18px] font-bold uppercase tracking-[0.1em]">Profile Info</h2>
            <hr className="border-white/30 mb-4" />
            <p className="text-[13px] leading-relaxed text-white/90 text-justify">
              {data.personalInfo.summary}
            </p>
          </section>
        )}

        {/* Skills & Categories */}
        {data.skills?.map((skillGroup, idx) => (
          <section key={idx} className="mb-10">
            <h2 className="mb-3 text-[18px] font-bold uppercase tracking-[0.1em]">{skillGroup.category}</h2>
            <hr className="border-white/30 mb-4" />
            <ul className="space-y-2.5">
              {skillGroup.items.map((skill, i) => (
                <li key={i} className="text-[14px] font-medium text-white/90 flex items-center gap-3">
                  <span className="w-1.5 h-1.5 bg-white rounded-full shrink-0" />
                  {skill}
                </li>
              ))}
            </ul>
          </section>
        ))}

        {/* References */}
        {data.references && data.references.length > 0 && (
          <section className="mb-10">
            <h2 className="mb-3 text-[18px] font-bold uppercase tracking-[0.1em]">References</h2>
            <hr className="border-white/30 mb-4" />
            <div className="space-y-6 text-[14px] text-white/90">
              {data.references.map((ref, i) => (
                <div key={i}>
                  <p className="font-bold text-[15px]">{ref.name}</p>
                  <p className="text-[13px] opacity-80 mb-2">{ref.position} / {ref.company || 'Company'}</p>
                  <p className="text-[13px] flex flex-col">
                    <span className="font-bold">Phone: <span className="font-normal">{ref.contact.split(',')[0]}</span></span>
                    <span className="font-bold">Email: <span className="font-normal italic">{data.personalInfo.email}</span></span>
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}
      </aside>

      {/* 70% Main Body */}
      <main className="flex-1 p-14 bg-white flex flex-col pt-16 overflow-y-auto">
        
        {/* Header Block */}
        <header className="mb-14 shrink-0">
          <h1 className="text-[52px] font-bold uppercase leading-none tracking-tight mb-2" style={{ color: primaryColor }}>
            {data.personalInfo.fullName}
          </h1>
          <p className="text-[24px] uppercase tracking-[0.2em] font-light text-gray-700 mb-8">
            {data.experience[0]?.position || 'Marketing Manager'}
          </p>
          
          <hr className="border-gray-300 mb-6" />
          
          <div className="flex items-center justify-between text-[13px] font-medium text-gray-600 tracking-wide">
            <span className="break-all">{data.personalInfo.email}</span>
            <span className="text-gray-300">|</span>
            <span>{data.personalInfo.phone}</span>
            <span className="text-gray-300">|</span>
            <span>{data.personalInfo.location}</span>
          </div>
        </header>

        {/* Content with Timeline */}
        <div className="space-y-12">
          
          {/* Education Section */}
          <section className="relative">
            <div className="flex items-center gap-6 mb-10">
              <div className="h-12 w-12 rounded-full flex items-center justify-center text-white shrink-0 z-10" style={{ backgroundColor: primaryColor }}>
                <GraduationCap size={26} />
              </div>
              <h2 className="text-[24px] font-bold uppercase tracking-widest leading-none" style={{ color: primaryColor }}>Education</h2>
            </div>

            <div className="relative ml-6 border-l-[1.5px] border-navy-900 pb-2" style={{ borderColor: primaryColor }}>
              {data.education.map((edu, idx) => (
                <div key={idx} className="relative mb-10 pl-12">
                  {/* Years to the left of the line */}
                  <div className="absolute -left-[100px] top-0 w-[80px] text-right font-bold text-[14px]" style={{ color: primaryColor }}>
                    <p>{edu.startDate}</p>
                    <p>{edu.endDate || 'Present'}</p>
                  </div>
                  
                  <div className="pt-0">
                    <h3 className="font-bold text-[17px] text-gray-900 mb-1 leading-tight">{edu.degree}</h3>
                    <p className="font-bold text-[15px] text-navy-700 mb-3" style={{ color: primaryColor }}>{edu.school}</p>
                    <p className="text-[14px] text-gray-600 leading-relaxed max-w-[500px]">
                      Graduated with highest honors, recognizing academic excellence.
                    </p>
                    <p className="text-[14px] font-bold mt-2" style={{ color: primaryColor }}>GPA: 3.75/4.00</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Experience Section */}
          <section className="relative">
            <div className="flex items-center gap-6 mb-10">
              <div className="h-12 w-12 rounded-full flex items-center justify-center text-white shrink-0 z-10" style={{ backgroundColor: primaryColor }}>
                <Settings size={26} />
              </div>
              <h2 className="text-[24px] font-bold uppercase tracking-widest leading-none" style={{ color: primaryColor }}>Experience</h2>
            </div>

            <div className="relative ml-6 border-l-[1.5px] border-navy-900 pb-2" style={{ borderColor: primaryColor }}>
              {data.experience.map((exp, idx) => (
                <div key={idx} className="relative mb-10 pl-12">
                   {/* Years to the left of the line */}
                   <div className="absolute -left-[100px] top-0 w-[80px] text-right font-bold text-[14px]" style={{ color: primaryColor }}>
                    <p>{exp.startDate}</p>
                    <p className="uppercase">{exp.currentlyWorking ? 'Now' : exp.endDate}</p>
                  </div>

                  <div>
                    <h3 className="font-bold text-[17px] text-gray-900 mb-1 leading-tight">{exp.position}</h3>
                    <p className="font-bold text-[15px] text-navy-700 mb-4" style={{ color: primaryColor }}>{exp.company}</p>
                    <ul className="space-y-2 list-disc pl-4 text-[13.5px] text-gray-700 marker:text-navy-900">
                      {exp.description.split('\n').filter(d => d.trim()).map((bullet, i) => (
                        <li key={i}>{bullet.replace(/^[•-]\s*/, '')}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </section>

        </div>
      </main>

    </div>
  );
}