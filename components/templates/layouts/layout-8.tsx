import React from 'react';
import { CVData } from '@/lib/mock-data';
import { Phone, Mail, Globe } from 'lucide-react';

export const Layout8 = ({ data, colorScheme }: { data: CVData; colorScheme: any }) => {
  return (
    <div className="bg-white text-slate-900 w-full h-full p-10 font-sans mx-auto max-w-[800px] shadow-sm">
      
      {/* HEADER */}
      <div className="flex gap-8 mb-8 items-center">
        {data.personalInfo.photo ? (
          <div className="w-[180px] h-[180px] shrink-0 rounded-full p-2 border border-slate-200 shadow-sm flex items-center justify-center">
             <img src={data.personalInfo.photo} alt="Profile" className="w-[160px] h-[160px] object-cover rounded-full" />
          </div>
        ) : (
          <div className="w-[180px] h-[180px] shrink-0 rounded-full border border-slate-200 bg-slate-50 flex items-center justify-center shadow-sm">
            <span className="text-slate-400 text-sm">Photo</span>
          </div>
        )}
        
        <div className="flex-1 pt-4">
          <h1 className="text-[42px] font-black tracking-tight text-slate-800 uppercase leading-none mb-2">
            {data.personalInfo.fullName}
          </h1>
          <h2 className="text-[20px] font-light tracking-widest text-slate-600 mb-6 uppercase">
            {data.experience[0]?.position || "Professional Title"}
          </h2>
          
          <div className="flex gap-8 text-[12px] text-slate-700 font-medium">
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4" />
              <span>{data.personalInfo.phone}</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4" />
              <span>{data.personalInfo.email}</span>
            </div>
          </div>
        </div>
      </div>

      <hr className="border-t-[1.5px] border-slate-400 mb-10 w-full" />

      {/* BODY */}
      <div className="flex gap-8">
        
        {/* LEFT COLUMN */}
        <div className="w-[30%] flex flex-col gap-10">
          
          {/* Education */}
          <section>
            <h3 className="text-[18px] font-black uppercase tracking-wider mb-6">Education</h3>
            <div className="space-y-5">
              {data.education.map(edu => (
                <div key={edu.id}>
                  <div className="font-bold text-[14px] leading-tight mb-1">{edu.degree}</div>
                  <div className="text-[13px] text-slate-800 font-semibold">{edu.school}</div>
                  <div className="text-[12px] text-slate-500 mt-1">{edu.startDate} - {edu.endDate}</div>
                </div>
              ))}
            </div>
          </section>

          {/* Dynamic Skills */}
          {data.skills?.map((skillGroup, idx) => (
            <section key={idx}>
              <h3 className="text-[18px] font-black uppercase tracking-wider mb-6">{skillGroup.category}</h3>
              <ul className="space-y-4 text-[13px] text-slate-800">
                {skillGroup.items.map((skill, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-700 shrink-0"></span>
                    <span className="leading-snug">{skill}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
          
        </div>
        
        <div className="w-[1px] bg-slate-400 shrink-0 self-stretch"></div>

        {/* RIGHT COLUMN */}
        <div className="flex-1 flex flex-col gap-10">
          
          {/* Profile */}
          <section>
            <h3 className="text-[18px] font-black uppercase tracking-wider mb-4">Profile</h3>
            <p className="text-[13px] leading-relaxed text-slate-600">
              {data.personalInfo.summary}
            </p>
          </section>

          {/* Work Exp */}
          <section>
            <h3 className="text-[18px] font-black uppercase tracking-wider mb-6">Work Experience</h3>
            <div className="space-y-6">
              {data.experience.map(exp => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline mb-1">
                    <h4 className="font-bold text-[15px]">{exp.company}</h4>
                    <span className="text-[12px] font-bold tracking-wider">{exp.startDate} - {exp.currentlyWorking ? 'Present' : exp.endDate}</span>
                  </div>
                  <div className="text-[13px] text-slate-600 mb-2">{exp.position}</div>
                  
                  {exp.description && (
                    <ul className="list-disc list-outside ml-4 text-[12px] leading-relaxed text-slate-700 space-y-1">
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
              <h3 className="text-[18px] font-black uppercase tracking-wider mb-6">References</h3>
              <div className="grid grid-cols-2 gap-6">
                {data.references.map(ref => (
                  <div key={ref.id} className="text-[12px]">
                    <div className="font-bold text-[14px] mb-1">{ref.name}</div>
                    <div className="text-slate-600 mb-2">{ref.company} / {ref.position}</div>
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
