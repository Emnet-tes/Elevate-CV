import React from 'react';
import { CVData } from '@/lib/mock-data';
import { Phone, Mail, MapPin } from 'lucide-react';

interface Layout29Props {
  data: CVData;
  colorScheme?: { primary: string; secondary: string; accent: string };
  preview?: boolean;
}

export function Layout29({ data, colorScheme, preview = false }: Layout29Props) {
  const primaryColor = colorScheme?.primary || '#1D232E'; // Dark Slate Blue from image

  return (
    <div className={`w-full h-full bg-white font-sans text-[#1D232E] flex flex-col items-center p-10 ${preview ? 'overflow-hidden' : ''}`}>
      
      {/* Outer Border (Paper Edge) */}
      <div className="w-full h-full flex flex-col border border-gray-300 p-12 bg-white shadow-sm overflow-y-auto">
        
        {/* Header Block */}
        <header className="flex flex-col items-center mb-4 shrink-0">
          <h1 className="text-[58px] font-bold tracking-[0.1em] uppercase leading-none mb-3">
            {data.personalInfo.fullName}
          </h1>
          <h2 className="text-[20px] tracking-[0.2em] font-medium text-gray-700 uppercase mb-8">
            {data.experience[0]?.position || 'Professional'}
          </h2>
          
          {/* Header Contact Bar */}
          <div className="w-full border-y-[2px] py-4 flex justify-center gap-x-12 text-[14px] font-medium tracking-tight" style={{ borderColor: primaryColor }}>
            {data.personalInfo.phone && (
              <span className="flex items-center gap-3">
                <Phone size={18} fill="currentColor" className="text-gray-900" /> {data.personalInfo.phone}
              </span>
            )}
            {data.personalInfo.location && (
              <span className="flex items-center gap-3">
                <MapPin size={18} fill="currentColor" className="text-gray-900" /> {data.personalInfo.location}
              </span>
            )}
            {data.personalInfo.email && (
              <span className="flex items-center gap-3">
                <Mail size={18} fill="currentColor" className="text-gray-900" /> {data.personalInfo.email}
              </span>
            )}
          </div>
        </header>

        {/* Content Body */}
        <div className="space-y-10 mt-10">
          
          {/* About Me Section */}
          <section>
            <h3 className="text-[22px] font-bold uppercase tracking-widest mb-1">About Me</h3>
            <hr className="border-t-[2px] mb-5" style={{ borderColor: primaryColor }} />
            <p className="text-[14px] leading-relaxed text-gray-700">
              {data.personalInfo.summary || "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."}
            </p>
          </section>

          {/* Education Section */}
          <section>
            <h3 className="text-[22px] font-bold uppercase tracking-widest mb-1">Education</h3>
            <hr className="border-t-[2px] mb-6" style={{ borderColor: primaryColor }} />
            
            <div className="space-y-8">
              {data.education.map((edu) => (
                <div key={edu.id} className="grid grid-cols-[1fr_3fr] gap-4">
                  <div>
                    <p className="font-bold text-[15px]">{edu.startDate} - {edu.endDate || 'Present'}</p>
                    <p className="text-[14px] text-gray-600">{edu.school}</p>
                  </div>
                  <div>
                    <p className="font-bold text-[16px] uppercase">{edu.degree}</p>
                    <p className="text-[14px] text-gray-700 leading-relaxed mt-2">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc sit amet sem nec risus egestas accumsan. In enim nunc, tincidunt ut quam eget.
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Experience Section */}
          <section>
            <h3 className="text-[22px] font-bold uppercase tracking-widest mb-1">Experience</h3>
            <hr className="border-t-[2px] mb-6" style={{ borderColor: primaryColor }} />
            
            <div className="space-y-8">
              {data.experience.map((exp) => (
                <div key={exp.id} className="grid grid-cols-[1fr_3fr] gap-4">
                  <div>
                    <p className="font-bold text-[15px]">{exp.startDate} - {exp.currentlyWorking ? 'NOW' : exp.endDate}</p>
                    <p className="text-[14px] text-gray-600 uppercase">{exp.company}</p>
                  </div>
                  <div>
                    <p className="font-bold text-[16px] uppercase">{exp.position}</p>
                    <p className="text-[14px] text-gray-700 leading-relaxed mt-2">
                      {exp.description || "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc sit amet sem nec risus egestas accumsan. In enim nunc, tincidunt ut quam eget."}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Skills Section */}
          {data.skills && data.skills.length > 0 && data.skills.map((skillGroup, idx) => (
            <section key={idx}>
              <h3 className="text-[22px] font-bold uppercase tracking-widest mb-1">{skillGroup.category}</h3>
              <hr className="border-t-[2px] mb-6" style={{ borderColor: primaryColor }} />
              <div className="grid grid-cols-4 gap-y-3 px-2">
                {skillGroup.items.map((skill, i) => (
                  <div key={i} className="flex items-center gap-3 text-[14px] font-medium text-gray-800">
                    <div className="w-1 h-1 rounded-full bg-black shrink-0" />
                    {skill}
                  </div>
                ))}
              </div>
            </section>
          ))}

          {/* References Section */}
          <section>
            <h3 className="text-[22px] font-bold uppercase tracking-widest mb-1">References</h3>
            <hr className="border-t-[2px] mb-6" style={{ borderColor: primaryColor }} />
            
            <div className="grid grid-cols-2 gap-x-16 gap-y-8">
              {data.references?.map((ref, i) => (
                <div key={i} className="flex flex-col">
                  <h4 className="font-bold text-[18px] mb-1">{ref.name}</h4>
                  <p className="text-[13px] text-gray-600 font-medium mb-3">{ref.position} of {ref.company}</p>
                  
                  <div className="grid grid-cols-[80px_1fr] text-[13px] gap-y-1">
                    <span className="font-bold">Phone:</span>
                    <span>{ref.contact.split(',')[0]}</span>
                    <span className="font-bold">Social:</span>
                    <span className="italic text-gray-500">@reallygreatsite</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}