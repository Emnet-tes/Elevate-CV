import React from 'react';
import { CVData } from '@/lib/mock-data';
import { Mail, Phone, MapPin } from 'lucide-react';

interface Layout22Props {
  data: CVData;
  colorScheme?: { primary: string; secondary: string; accent: string };
  preview?: boolean;
}

export function Layout22({ data, colorScheme, preview = false }: Layout22Props) {
  const primaryColor = colorScheme?.primary || '#000000'; 

  const firstName = data.personalInfo.fullName.split(' ')[0];
  const lastName = data.personalInfo.fullName.split(' ').slice(1).join(' ');

  return (
    <div className={`w-full h-full bg-white font-sans flex flex-col p-8 pt-16 ${preview ? 'overflow-hidden' : ''}`} style={{ color: '#1a1a1a' }}>
      
      {/* Header: Name and Contacts */}
      <header className="flex justify-between items-start mb-12">
        {/* Left Side: Name and Title */}
        <div className="flex gap-4">
          <div className="w-12 h-32 bg-black shrink-0" style={{ backgroundColor: primaryColor }} />
          <div className="pt-2">
            <h1 className="text-[48px] font-light leading-none tracking-tight uppercase">
              {firstName}
            </h1>
            <h1 className="text-[48px] font-bold leading-none tracking-tight uppercase mb-2">
              {lastName}
            </h1>
            <h2 className="text-[18px] font-medium tracking-[0.4em] uppercase text-gray-800">
              {data.experience[0]?.position || 'Graphic Designer'}
            </h2>
          </div>
        </div>

        {/* Right Side: Contact Details */}
        <div className="w-[30%] pt-2">
          <div className="space-y-3">
            {data.personalInfo.email && (
              <div className="flex items-center justify-end gap-3 pb-2 border-b border-gray-200">
                <span className="text-[13px] font-medium">{data.personalInfo.email}</span>
                <Mail size={16} />
              </div>
            )}
            {data.personalInfo.phone && (
              <div className="flex items-center justify-end gap-3 pb-2 border-b border-gray-200">
                <span className="text-[13px] font-medium">{data.personalInfo.phone}</span>
                <Phone size={16} />
              </div>
            )}
            {data.personalInfo.location && (
              <div className="flex items-center justify-end gap-3 pb-2 border-b border-gray-200">
                <span className="text-[13px] font-medium text-right">{data.personalInfo.location}</span>
                <MapPin size={16} />
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content Body */}
      <div className="flex-1 grid grid-cols-[1.8fr_1fr] gap-12 overflow-y-auto">
        
        {/* Left Column */}
        <div className="space-y-10">
          
          {/* About Me */}
          {data.personalInfo.summary && (
            <section className="border-t border-gray-400 pt-4">
              <h3 className="text-[20px] tracking-[0.3em] font-medium mb-6 uppercase">ABOUT ME</h3>
              <p className="text-[14px] leading-relaxed text-gray-700">
                {data.personalInfo.summary}
              </p>
            </section>
          )}

          {/* Experience */}
          <section className="border-t border-gray-400 pt-4">
            <h3 className="text-[20px] tracking-[0.3em] font-medium mb-8 uppercase">EXPERIENCE</h3>
            <div className="space-y-10">
              {data.experience.map((exp) => (
                <div key={exp.id} className="flex gap-4">
                  <div className="w-1.5 min-h-[40px] bg-black shrink-0" style={{ backgroundColor: primaryColor }} />
                  <div className="flex-1">
                    <div className="flex justify-between items-baseline mb-1">
                      <div>
                        <div className="text-[15px] font-medium text-gray-600 uppercase leading-none mb-1">{exp.position}</div>
                        <div className="text-[16px] font-bold uppercase tracking-wide">{exp.company}</div>
                      </div>
                      <span className="text-[14px] font-medium text-gray-600 tracking-wide">
                        {exp.startDate} - {exp.currentlyWorking ? 'Present' : exp.endDate}
                      </span>
                    </div>
                    <ul className="list-disc list-outside ml-4 mt-3 text-[14px] text-gray-700 space-y-2 leading-relaxed">
                      {exp.description.split('\n').filter(d => d.trim()).map((bullet, i) => (
                        <li key={i}>{bullet.replace(/^[•-]\s*/, '')}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Education */}
          <section className="border-t border-gray-400 pt-4">
            <h3 className="text-[20px] tracking-[0.3em] font-medium mb-8 uppercase">EDUCATION</h3>
            <div className="space-y-8">
              {data.education.map((edu) => (
                <div key={edu.id} className="flex gap-4">
                  <div className="w-1.5 min-h-[40px] bg-black shrink-0" style={{ backgroundColor: primaryColor }} />
                  <div className="flex-1">
                    <div className="flex justify-between items-baseline">
                      <div>
                        <div className="text-[16px] font-bold uppercase mb-1">{edu.degree}</div>
                        <div className="text-[15px] font-medium text-gray-600 uppercase">{edu.school}</div>
                      </div>
                      <span className="text-[14px] font-medium text-gray-600">{edu.startDate}-{edu.endDate || 'Present'}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Column */}
        <div className="space-y-10">
          
          {/* Dynamic Skills Sections */}
          {data.skills?.map((skillGroup, idx) => (
            <section key={idx} className="border-t border-gray-400 pt-4">
              <h3 className="text-[20px] tracking-[0.3em] font-medium mb-6 uppercase">{skillGroup.category}</h3>
              <ul className="space-y-4">
                {skillGroup.items.map((skill, i) => (
                  <li key={i} className="flex items-center gap-4 text-[15px] font-medium">
                    <span className="w-1.5 h-1.5 bg-black rounded-full shrink-0" />
                    {skill}
                  </li>
                ))}
              </ul>
            </section>
          ))}

          {/* References */}
          {data.references && data.references.length > 0 && (
            <section className="border-t border-gray-400 pt-4">
              <h3 className="text-[20px] tracking-[0.3em] font-medium mb-6 uppercase">REFERENCES</h3>
              <div className="space-y-8">
                {data.references.map((ref, i) => (
                  <div key={i} className="text-[15px]">
                    <div className="font-bold text-[16px] mb-1">{ref.name}</div>
                    <div className="text-gray-600 mb-2 uppercase text-[13px] tracking-wide">
                      {ref.position} / {ref.company}
                    </div>
                    <div className="text-gray-800">
                      <span className="font-bold">Phone:</span> {ref.contact.split(',')[0]}
                    </div>
                    <div className="text-gray-800">
                      <span className="font-bold">Email:</span> hello@reallygreatsite.com
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}