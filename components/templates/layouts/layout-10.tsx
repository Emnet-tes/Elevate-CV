import React from 'react';
import { CVData } from '@/lib/mock-data';

export const Layout10 = ({ data, colorScheme }: { data: CVData; colorScheme: any }) => {
  return (
    <div className="flex bg-white text-slate-900 w-full h-full font-sans mx-auto max-w-[800px] shadow-sm">
      
      {/* LEFT COLUMN - Dark Blue/Gray */}
      <div className="w-[35%] bg-[#364153] text-[#e2e8f0] flex flex-col py-10 px-8 items-center shrink-0">
        
        {/* Photo Container */}
        {data.personalInfo.photo ? (
          <div className="w-[170px] h-[170px] rounded-full overflow-hidden border-2 border-slate-500 mb-10 shadow-lg">
            <img src={data.personalInfo.photo} className="w-full h-full object-cover" alt="Profile" />
          </div>
        ) : (
          <div className="w-[170px] h-[170px] rounded-full overflow-hidden border-2 border-slate-500 bg-slate-700 flex items-center justify-center shadow-lg mb-10">
            <span className="text-slate-400">Photo</span>
          </div>
        )}

        <div className="w-full flex flex-col gap-8">
          
          {/* Contact */}
          <section>
            <h3 className="text-[18px] font-bold mb-4">Contact</h3>
            <div className="h-px w-full bg-slate-600 mb-4"></div>
            
            <div className="space-y-4 text-[12px]">
              {data.personalInfo.phone && (
                <div>
                  <div className="font-bold mb-0.5">Phone</div>
                  <div className="text-slate-300">{data.personalInfo.phone}</div>
                </div>
              )}
              {data.personalInfo.email && (
                <div>
                  <div className="font-bold mb-0.5">Email</div>
                  <div className="text-slate-300 break-all">{data.personalInfo.email}</div>
                </div>
              )}
              {data.personalInfo.location && (
                <div>
                  <div className="font-bold mb-0.5">Address</div>
                  <div className="text-slate-300">{data.personalInfo.location}</div>
                </div>
              )}
            </div>
          </section>

          {/* Education */}
          <section>
            <h3 className="text-[18px] font-bold mb-4">Education</h3>
            <div className="h-px w-full bg-slate-600 mb-4"></div>
            <div className="space-y-4">
              {data.education.map(edu => (
                <div key={edu.id} className="text-[12px]">
                  <div className="text-slate-400 mb-0.5">{edu.startDate} - {edu.endDate}</div>
                  <div className="font-bold mb-1 leading-tight">{edu.degree}</div>
                  <div className="text-slate-300">{edu.school}</div>
                </div>
              ))}
            </div>
          </section>

          {/* Dynamic Skills */}
          {data.skills?.map((skillGroup, idx) => (
            <section key={idx}>
              <h3 className="text-[18px] font-bold mb-4">{skillGroup.category}</h3>
              <div className="h-px w-full bg-slate-600 mb-4"></div>
              <ul className="space-y-3 text-[12px] text-slate-300">
                {skillGroup.items.map((skill, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 bg-white rounded-full shrink-0"></span>
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}

        </div>
      </div>

      {/* RIGHT COLUMN */}
      <div className="flex-1 flex flex-col bg-white px-10 py-12">
        
        {/* Name and Title */}
        <div className="mb-6">
          <h1 className="text-[42px] font-black tracking-wide text-[#364153] leading-none mb-3">
            {data.personalInfo.fullName}
          </h1>
          <h2 className="text-[18px] font-normal tracking-[0.2em] text-[#364153] uppercase">
            {data.experience[0]?.position || "Professional Title"}
          </h2>
        </div>

        {/* Summary */}
        <p className="text-[12px] leading-relaxed text-slate-500 mb-10 text-justify">
          {data.personalInfo.summary}
        </p>

        {/* Experience Timeline */}
        <section className="mb-10">
          <h3 className="text-[24px] font-bold text-[#364153] mb-6 flex items-center">
            Experience
            <div className="flex-1 h-px bg-slate-300 ml-4"></div>
          </h3>
          
          <div className="relative border-l border-[#364153] ml-[5px] space-y-8 pb-2">
            {data.experience.map(exp => (
              <div key={exp.id} className="relative pl-6">
                <div className="absolute -left-[6.5px] top-1.5 w-[12px] h-[12px] rounded-full border-2 border-[#364153] bg-white ring-4 ring-white"></div>
                
                <div className="text-[13px] font-bold text-slate-600 mb-1 tracking-wider">
                  {exp.startDate} - {exp.currentlyWorking ? 'Present' : exp.endDate}
                </div>
                
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="text-[14px] text-slate-500">{exp.company}</span>
                </div>
                
                <h4 className="font-bold text-[15px] text-[#364153] mb-2">{exp.position}</h4>
                
                {exp.description && (
                  <p className="text-[12px] text-slate-500 leading-relaxed text-justify">
                    {exp.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Reference */}
        {data.references && data.references.length > 0 && (
          <section>
            <h3 className="text-[24px] font-bold text-[#364153] mb-6 flex items-center">
              Reference
              <div className="flex-1 h-px bg-slate-300 ml-4"></div>
            </h3>
            
            <div className="grid grid-cols-2 gap-8">
              {data.references.map(ref => (
                <div key={ref.id} className="text-[12px] text-slate-700">
                  <div className="font-bold text-[15px] text-[#364153] mb-1">{ref.name}</div>
                  <div className="mb-2 text-slate-500">{ref.company} / {ref.position}</div>
                  <div><span className="font-medium">Phone:</span> {ref.contact?.split('@')[0]}</div>
                  <div><span className="font-medium">Email:</span> {ref.contact}</div>
                </div>
              ))}
            </div>
          </section>
        )}

      </div>
    </div>
  );
};
