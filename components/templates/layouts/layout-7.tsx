import React from 'react';
import { CVData } from '@/lib/mock-data';
import { Phone, Mail, MapPin, Globe } from 'lucide-react';

export const Layout7 = ({ data, colorScheme }: { data: CVData; colorScheme: any }) => {
  return (
    <div className="bg-white text-slate-900 w-full h-full p-12 font-sans mx-auto max-w-[800px] flex flex-col shadow-sm">
      {/* HEADER ROW - Right Aligned block */}
      <div className="flex justify-end w-full mb-8">
        <div className="text-right tracking-[0.2em]">
          <h1 className="text-[38px] font-light leading-snug">
            {data.personalInfo.fullName.split(' ').map((namePart, idx) => (
              <React.Fragment key={idx}>
                {namePart.toUpperCase()} <br/>
              </React.Fragment>
            ))}
          </h1>
        </div>
      </div>

      <hr className="border-t-2 border-slate-900 mb-10" />

      {/* Main Grid: Left rail, Right body */}
      <div className="flex gap-10 flex-1 relative">
        
        {/* LEFT RAIL */}
        <div className="w-[30%] flex flex-col gap-10 border-r border-slate-300 pr-8">
          
          {/* Contact */}
          <div className="space-y-4">
            {data.personalInfo.phone && (
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-slate-800" strokeWidth={1.5}/>
                <span className="text-[12px]">{data.personalInfo.phone}</span>
              </div>
            )}
            {data.personalInfo.email && (
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-slate-800" strokeWidth={1.5}/>
                <span className="text-[12px] break-all">{data.personalInfo.email}</span>
              </div>
            )}
            {data.personalInfo.location && (
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-slate-800" strokeWidth={1.5}/>
                <span className="text-[12px] leading-snug">{data.personalInfo.location}</span>
              </div>
            )}
          </div>

          {/* Education */}
          <div>
            <h2 className="text-[18px] font-normal tracking-[0.1em] uppercase mb-6">Education</h2>
            <div className="space-y-6">
              {data.education.map(edu => (
                <div key={edu.id} className="text-[12px]">
                  <div className="font-semibold uppercase tracking-wide">{edu.school}</div>
                  <div className="text-slate-600 mt-1">{edu.degree}</div>
                  <div className="text-slate-500 mt-1">{edu.startDate} - {edu.endDate}</div>
                </div>
              ))}
            </div>
            <hr className="border-t border-slate-900 mt-8 mb-4 w-3/4" />
          </div>

          {/* Dynamic Skills */}
          {data.skills?.map((skillGroup, idx) => (
            <div key={idx}>
              <h2 className="text-[18px] font-normal tracking-[0.1em] uppercase mb-6">{skillGroup.category}</h2>
              <ul className="space-y-4 text-[13px] text-slate-700">
                {skillGroup.items.map((skill, i) => (
                  <li key={i} className="tracking-wide">{skill}</li>
                ))}
              </ul>
              <hr className="border-t border-slate-900 mt-8 w-3/4" />
            </div>
          ))}
        </div>

        {/* RIGHT BODY */}
        <div className="flex-1 flex flex-col gap-10 pt-2">
          
          {/* Profile */}
          <section>
            <h2 className="text-[20px] font-normal tracking-[0.15em] uppercase mb-6">Profile</h2>
            <p className="text-[13px] leading-relaxed text-slate-800">
              {data.personalInfo.summary}
            </p>
          </section>

          {/* Work Experience */}
          <section>
            <h2 className="text-[20px] font-normal tracking-[0.15em] uppercase mb-6">Work Experience</h2>
            <div className="space-y-8">
              {data.experience.map(exp => (
                <div key={exp.id}>
                  <h3 className="text-[14px] font-bold tracking-wide uppercase mb-1">
                    {exp.position}
                  </h3>
                  <div className="text-[13px] text-slate-600 mb-2">
                    {exp.company} | {exp.startDate} - {exp.currentlyWorking ? 'Present' : exp.endDate}
                  </div>
                  {exp.description && (
                    <ul className="list-disc list-inside text-[13px] leading-relaxed text-slate-800 space-y-1 mt-3">
                      {exp.description.split('\n').filter(Boolean).map((line, i) => (
                        <li key={i}>{line.replace(/^[-•]\s*/, '')}</li>
                      ))}
                      {exp.description.split('\n').filter(Boolean).length === 0 && (
                        <li>{exp.description}</li>
                      )}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* References */}
          {data.references && data.references.length > 0 && (
            <section>
              <h2 className="text-[20px] font-normal tracking-[0.15em] uppercase mb-6">References</h2>
              <div className="grid grid-cols-2 gap-6">
                {data.references.map((ref, idx) => (
                  <div key={idx}>
                    <h3 className="text-[14px] font-bold tracking-wide uppercase mb-1">{ref.name}</h3>
                    <div className="text-[13px] text-slate-600 mb-2">{ref.position} {ref.company ? `| ${ref.company}` : ''}</div>
                    <div className="text-[13px] text-slate-800 leading-relaxed">{ref.contact}</div>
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
