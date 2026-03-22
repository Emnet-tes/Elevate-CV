import React from 'react';
import { CVData } from '@/lib/mock-data';
import { Phone, Mail, MapPin, Globe } from 'lucide-react';

export const Layout9 = ({ data, colorScheme }: { data: CVData; colorScheme: any }) => {
  return (
    <div className="flex bg-white text-slate-900 w-full h-full font-sans mx-auto max-w-[800px] shadow-sm">
      
      {/* LEFT COLUMN - Gray Background */}
      <div className="w-[35%] bg-slate-100 flex flex-col py-10 px-6 items-center shrink-0 border-r border-slate-200">
        
        {/* Photo Container */}
        {data.personalInfo.photo ? (
          <div className="w-[180px] h-[180px] rounded-full overflow-hidden border-[6px] border-white shadow-sm mb-10 z-10 -mr-16 relative">
            <img src={data.personalInfo.photo} className="w-full h-full object-cover" alt="Profile" />
          </div>
        ) : (
          <div className="w-[180px] h-[180px] rounded-full overflow-hidden border-[6px] border-white bg-slate-200 flex items-center justify-center shadow-sm mb-10 z-10 -mr-16 relative">
            <span className="text-slate-400">Photo</span>
          </div>
        )}

        <div className="w-full self-start flex flex-col gap-8">
          
          {/* About Me */}
          <section>
            <h3 className="text-[16px] font-black tracking-[0.15em] mb-4 uppercase">About Me</h3>
            <div className="h-px w-full bg-slate-300 mb-4"></div>
            <p className="text-[12px] leading-relaxed text-slate-700">
              {data.personalInfo.summary}
            </p>
          </section>

          {/* Education */}
          <section>
            <h3 className="text-[16px] font-black tracking-[0.15em] mb-4 uppercase">Education</h3>
            <div className="h-px w-full bg-slate-300 mb-4"></div>
            <div className="space-y-4">
              {data.education.map(edu => (
                <div key={edu.id}>
                  <div className="font-bold text-[13px]">{edu.degree}</div>
                  <div className="text-[12px] text-slate-700 mb-1">{edu.school}</div>
                  <div className="text-[11px] text-slate-500">{edu.startDate} - {edu.endDate}</div>
                </div>
              ))}
            </div>
          </section>

          {/* Skills */}
          {/* Dynamic Skills */}
          {data.skills?.map((skillGroup, idx) => (
            <section key={idx}>
              <h3 className="text-[16px] font-black tracking-[0.15em] mb-4 uppercase">{skillGroup.category}</h3>
              <div className="h-px w-full bg-slate-300 mb-4"></div>
              <ul className="space-y-3">
                {skillGroup.items.map((skill, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <span className="text-[13px] text-slate-700 flex-1">{skill}</span>
                    <div className="w-16 h-1.5 bg-slate-300 rounded-full overflow-hidden">
                      <div className="w-4/5 h-full bg-slate-800"></div>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}

        </div>
      </div>

      {/* RIGHT COLUMN */}
      <div className="flex-1 flex flex-col bg-white">
        
        {/* Top Header Dark Bar */}
        <div className="bg-[#24262b] text-white pt-10 pb-8 pl-[4.5rem] pr-8 shadow-sm">
          <h1 className="text-[36px] font-black tracking-widest uppercase leading-tight mb-2">
            {data.personalInfo.fullName}
          </h1>
          <h2 className="text-[18px] font-light tracking-[0.2em] uppercase opacity-90">
            {data.experience[0]?.position || "Professional Title"}
          </h2>
        </div>

        {/* Right Content Body */}
        <div className="p-8 flex flex-col gap-10">
          
          {/* Contact Icons Row */}
          <div className="grid grid-cols-2 gap-y-4 text-[12px] text-slate-700 font-medium">
            {data.personalInfo.phone && (
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-md bg-[#24262b] flex items-center justify-center text-white shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <span>{data.personalInfo.phone}</span>
              </div>
            )}
            {data.personalInfo.email && (
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-md bg-[#24262b] flex items-center justify-center text-white shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <span className="break-all">{data.personalInfo.email}</span>
              </div>
            )}
            {data.personalInfo.location && (
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-md bg-[#24262b] flex items-center justify-center text-white shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <span>{data.personalInfo.location}</span>
              </div>
            )}
          </div>

          {/* Experience Timeline */}
          <section>
            <h3 className="text-[20px] font-black tracking-[0.15em] mb-6 uppercase flex items-center">
              Experience
              <div className="flex-1 h-px bg-slate-800 ml-4"></div>
            </h3>
            
            <div className="relative border-l border-slate-300 ml-3 space-y-8 pb-4">
              {data.experience.map(exp => (
                <div key={exp.id} className="relative pl-8">
                  <div className="absolute -left-[5.5px] top-1.5 w-[10px] h-[10px] rounded-full border-2 border-[#24262b] bg-white ring-4 ring-white"></div>
                  
                  <div className="flex justify-between items-baseline mb-1">
                    <h4 className="font-bold text-[15px]">{exp.position}</h4>
                    <span className="text-[12px] text-slate-500 italic">{exp.startDate} - {exp.currentlyWorking ? 'Present' : exp.endDate}</span>
                  </div>
                  <div className="text-[13px] text-slate-600 mb-2">{exp.company}</div>
                  
                  {exp.description && (
                    <p className="text-[12px] text-slate-600 leading-relaxed">
                      {exp.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* References */}
          {data.references && data.references.length > 0 && (
            <section>
              <h3 className="text-[20px] font-black tracking-[0.15em] mb-6 uppercase flex items-center">
                References
                <div className="flex-1 h-px bg-slate-800 ml-4"></div>
              </h3>
              <div className="grid grid-cols-2 gap-6">
                {data.references.map(ref => (
                  <div key={ref.id} className="text-[12px] text-slate-700">
                    <div className="font-bold text-[14px] text-slate-900 mb-1">{ref.name}</div>
                    <div className="mb-2">{ref.company} / {ref.position}</div>
                    <div><span className="font-bold">Phone:</span> {ref.contact?.split('@')[0]}</div>
                    <div><span className="font-bold">Email:</span> {ref.contact}</div>
                  </div>
                ))}
              </div>
            </section>
          )}

        </div>
      </div>
    </div>
  );
};
