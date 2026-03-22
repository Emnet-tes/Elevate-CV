import React from 'react';
import { CVData } from '@/lib/mock-data';
import { Phone, Mail, Globe, Briefcase, NotebookTabs } from 'lucide-react';

interface Layout20Props {
  data: CVData;
  colorScheme?: { primary: string; secondary: string; accent: string };
  preview?: boolean;
}

export function Layout20({ data, colorScheme, preview = false }: Layout20Props) {
  const primaryColor = colorScheme?.primary || '#212529'; // Dark Charcoal

  return (
    <div className={`w-full h-full bg-white font-sans flex flex-col ${preview ? 'overflow-hidden' : ''}`} style={{ color: '#333' }}>
      
      {/* HEADER SECTION */}
      <div className="relative w-full pt-12 flex flex-col items-center shrink-0">
        
        {/* Dark Background Banner (Stripe) */}
        <div 
          className="absolute inset-x-0 top-20 h-20 z-0" 
          style={{ backgroundColor: primaryColor }} 
        />
        
        {/* Profile Image - Centered and Overlapping Banner */}
        <div className="relative z-10">
          <div className="w-44 h-44 rounded-full border-[6px] border-white shadow-md overflow-hidden bg-gray-100 flex justify-center items-center">
            {data.personalInfo.photo ? (
              <img src={data.personalInfo.photo} alt="Profile" className="w-full h-full object-cover" />
            ) : (
              <div className="text-5xl text-gray-400 font-bold">{data.personalInfo.fullName.charAt(0)}</div>
            )}
          </div>
        </div>
        
        {/* Name and Title - Centered */}
        <div className="text-center z-10 mt-6 px-10">
          <h1 className="text-[44px] font-black tracking-[0.15em] uppercase mb-1 text-[#212529]">
            {data.personalInfo.fullName}
          </h1>
          <p className="text-[18px] font-medium tracking-[0.25em] uppercase text-gray-500 mb-6">
            {data.experience[0]?.position || 'Professional'}
          </p>
        </div>
        
        {/* Contact Icons Row - Centered */}
        <div className="flex flex-wrap justify-center gap-10 mb-8 z-10 px-10">
          {data.personalInfo.phone && (
            <div className="flex items-center gap-3 text-[13px] font-bold text-gray-700">
              <div className="w-7 h-7 bg-[#212529] text-white flex items-center justify-center rounded-[4px]">
                <Phone size={14} fill="currentColor" />
              </div>
              <span>{data.personalInfo.phone}</span>
            </div>
          )}
          {data.personalInfo.email && (
            <div className="flex items-center gap-3 text-[13px] font-bold text-gray-700">
              <div className="w-7 h-7 bg-[#212529] text-white flex items-center justify-center rounded-[4px]">
                <Mail size={14} fill="currentColor" />
              </div>
              <span className="break-all">{data.personalInfo.email}</span>
            </div>
          )}
          <div className="flex items-center gap-3 text-[13px] font-bold text-gray-700">
            <div className="w-7 h-7 bg-[#212529] text-white flex items-center justify-center rounded-[4px]">
              <Globe size={14} />
            </div>
            <span>www.reallygreatsite.com</span>
          </div>
        </div>

        {/* Profile Summary - Centered */}
        {data.personalInfo.summary && (
          <div className="max-w-4xl text-center mb-10 px-20 z-10">
            <h2 className="text-[17px] font-black uppercase tracking-[0.3em] text-[#212529] mb-4">Profile</h2>
            <p className="text-[14px] leading-relaxed text-gray-600 font-normal">
              {data.personalInfo.summary}
            </p>
          </div>
        )}
      </div>

      {/* Main Divider Line */}
      <hr className="mx-12 border-t-[1.5px] border-gray-300 shrink-0" />

      {/* TWO COLUMN BODY */}
      <div className="flex flex-1 overflow-hidden relative">
        {/* Thin Vertical Splitter */}
        <div className="absolute left-[33%] top-0 bottom-0 w-[1px] bg-gray-300" />

        {/* Sidebar Column (33%) */}
        <aside className="w-[33%] pl-12 pr-10 py-10 overflow-y-auto space-y-12">
          <div>
            <h2 className="text-[18px] font-black uppercase tracking-widest text-[#212529] mb-6">Education</h2>
            <div className="space-y-6">
              {data.education.map((edu) => (
                <div key={edu.id}>
                  <div className="text-[15px] font-black text-[#212529] mb-0.5">{edu.degree}</div>
                  <div className="text-[14px] text-gray-800 font-bold">{edu.school}</div>
                  <div className="text-[13px] font-bold text-gray-500 mt-1">
                    {edu.startDate} - {edu.endDate || 'Present'}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dynamic Skills */}
          {data.skills?.map((skillGroup, idx) => (
            <div key={idx}>
              <h2 className="text-[18px] font-black uppercase tracking-widest text-[#212529] mb-6">{skillGroup.category}</h2>
              <ul className="space-y-3">
                {skillGroup.items.map((item, i) => (
                  <li key={i} className="text-[14px] font-bold text-gray-700 flex items-center gap-3">
                    <span className="w-1.5 h-1.5 bg-[#212529] rounded-full shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </aside>

        {/* Main Content Column (67%) */}
        <main className="w-[67%] pl-10 pr-12 py-10 overflow-y-auto space-y-12">
          
          {/* Work Experience */}
          <section>
            <div className="flex items-center gap-3 mb-10">
              <div className="w-8 h-8 flex items-center justify-center border-2 border-[#212529] rounded-[4px]">
                <Briefcase size={18} className="text-[#212529]" />
              </div>
              <h2 className="text-[20px] font-black uppercase tracking-widest text-[#212529]">Work Experience</h2>
            </div>
            
            <div className="space-y-10">
              {data.experience.map((exp) => (
                <div key={exp.id} className="flex gap-6 items-stretch">
                  <div className="w-12 text-center font-black text-[#212529] text-[13px] shrink-0 flex flex-col items-center">
                    <span>{exp.startDate}</span>
                    <span className="my-1">-</span>
                    <span>{exp.currentlyWorking ? 'Present' : exp.endDate}</span>
                  </div>
                  <div className="w-[1.5px] bg-gray-950 shrink-0" />
                  <div className="flex-1 pb-2">
                    <h3 className="text-[17px] font-black text-[#212529] mb-0.5">{exp.company}</h3>
                    <p className="text-[14px] font-bold text-gray-500 mb-3">{exp.position}</p>
                    <ul className="list-disc pl-4 text-[13px] font-medium leading-relaxed text-gray-600 space-y-2">
                      {exp.description.split('\n').filter(d => d.trim()).map((bullet, i) => (
                        <li key={i} className="pl-1">{bullet.replace(/^[•-]\s*/, '')}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* References Grid */}
          {data.references && data.references.length > 0 && (
            <section>
              <div className="flex items-center gap-3 mb-8">
                <div className="w-8 h-8 flex items-center justify-center border-2 border-[#212529] rounded-[4px]">
                  <NotebookTabs size={18} className="text-[#212529]" />
                </div>
                <h2 className="text-[20px] font-black uppercase tracking-widest text-[#212529]">References</h2>
              </div>
              
              <div className="grid grid-cols-2 gap-x-12 gap-y-8">
                {data.references.map((ref, i) => (
                  <div key={i} className="space-y-1">
                    <h3 className="text-[17px] font-black text-[#212529]">{ref.name}</h3>
                    <p className="text-[14px] font-bold text-gray-500">{ref.position} / {ref.company}</p>
                    <div className="pt-2 text-[12.5px] font-bold text-gray-700 space-y-0.5">
                      <p>Phone: {ref.contact.split(' ')[0]}</p>
                      <p>Email: <span className="font-normal italic text-gray-500 lowercase break-all">hello@reallygreatsite.com</span></p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

        </main>
      </div>
    </div>
  );
}