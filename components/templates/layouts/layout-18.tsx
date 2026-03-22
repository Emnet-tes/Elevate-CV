import React from 'react';
import { CVData } from '@/lib/mock-data';
import { Phone, Mail, MapPin, Globe } from 'lucide-react';

interface Layout18Props {
  data: CVData;
  colorScheme?: { primary: string; secondary: string; accent: string };
  preview?: boolean;
}

export function Layout18({ data, colorScheme, preview = false }: Layout18Props) {
  const primaryColor = colorScheme?.primary || '#000000'; // Black

  return (
    <div className={`w-full h-full bg-white font-sans flex ${preview ? 'overflow-hidden' : ''}`} style={{ color: '#333' }}>
      
      {/* Left Sidebar (35%) */}
      <div className="w-[35%] flex flex-col pt-12" style={{ backgroundColor: '#f4f4f4' }}>
        
        {/* Profile Photo */}
        <div className="flex justify-center mb-8">
          <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-white shadow-sm">
            {data.personalInfo.photo ? (
              <img src={data.personalInfo.photo} alt="Profile" className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full bg-gray-300 flex items-center justify-center text-5xl text-gray-500 font-bold">
                {data.personalInfo.fullName.charAt(0)}
              </div>
            )}
          </div>
        </div>

        <div className="px-10 flex-1 overflow-y-auto pb-10">
          {/* Contact */}
          <div className="mb-10">
            <h2 className="text-sm font-bold uppercase tracking-[0.3em] mb-5 text-gray-900">
              C o n t a c t
            </h2>
            <div className="space-y-4 text-[13px] text-gray-700">
              {data.personalInfo.phone && (
                <div className="flex items-center gap-3">
                  <Phone size={14} className="text-gray-900" />
                  <span>{data.personalInfo.phone}</span>
                </div>
              )}
              {data.personalInfo.email && (
                <div className="flex items-center gap-3">
                  <Mail size={14} className="text-gray-900" />
                  <span className="break-all">{data.personalInfo.email}</span>
                </div>
              )}
              {data.personalInfo.location && (
                <div className="flex items-center gap-3">
                  <MapPin size={14} className="text-gray-900" />
                  <span>{data.personalInfo.location}</span>
                </div>
              )}
              {data.projects?.[0]?.link && (
                <div className="flex items-center gap-3">
                  <Globe size={14} className="text-gray-900" />
                  <span className="break-all">{data.projects[0].link}</span>
                </div>
              )}
            </div>
          </div>

          {/* Education */}
          <div className="mb-10">
            <h2 className="text-sm font-bold uppercase tracking-[0.3em] mb-5 text-gray-900">
              E d u c a t i o n
            </h2>
            <div className="space-y-6">
              {data.education.map((edu) => (
                <div key={edu.id}>
                  <div className="font-bold text-[13px] text-gray-900 uppercase tracking-widest mb-0.5">{edu.degree}</div>
                  <div className="text-[13px] text-gray-600 mb-1">{edu.school}</div>
                  <div className="text-[12px] font-bold text-gray-400">
                    {edu.startDate} - {edu.endDate || 'PRESENT'}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dynamic Non-Language Skills */}
          {data.skills?.filter(s => !s.category.toLowerCase().includes('language')).map((skillGroup, idx) => (
            <div key={idx} className="mb-10">
              <h2 className="text-sm font-bold uppercase tracking-[0.3em] mb-5 text-gray-900">
                {skillGroup.category.split('').join(' ')}
              </h2>
              <div className="space-y-3">
                {skillGroup.items.map((skill, i) => (
                  <div key={i} className="text-[13px] font-medium text-gray-800">
                    <div className="mb-1.5">{skill}</div>
                    {/* Fake progress bar */}
                    <div className="w-full bg-gray-300 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-gray-800 h-full rounded-full" style={{ width: `${Math.random() * 30 + 70}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}

        </div>
      </div>

      {/* Right Main Column (65%) */}
      <div className="w-[65%] flex flex-col pt-16 px-12 pb-10 bg-white overflow-y-auto">
        
        {/* Header Block */}
        <div className="mb-12">
          <h1 className="text-5xl font-bold uppercase tracking-[0.15em] text-gray-900 mb-2 leading-tight">
            {data.personalInfo.fullName.split(' ')[0]}<br/>
            {data.personalInfo.fullName.split(' ').slice(1).join(' ')}
          </h1>
          <div className="text-[15px] font-bold uppercase tracking-[0.4em] text-gray-500 mt-4">
            {data.experience[0]?.position || 'Professional'}
          </div>
        </div>

        {/* Profile */}
        {data.personalInfo.summary && (
          <div className="mb-10">
            <h2 className="text-sm font-bold uppercase tracking-[0.3em] mb-5 text-gray-900 border-b-2 border-gray-900 pb-2 inline-block">
              P r o f i l e
            </h2>
            <p className="text-[14px] leading-relaxed text-gray-600 text-justify">
              {data.personalInfo.summary}
            </p>
          </div>
        )}

        {/* Work Experience */}
        <div className="mb-10">
          <h2 className="text-sm font-bold uppercase tracking-[0.3em] mb-6 text-gray-900 border-b-2 border-gray-900 pb-2 inline-block">
            E x p e r i e n c e
          </h2>
          <div className="space-y-8">
            {data.experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline mb-1">
                  <div className="text-[15px] font-bold uppercase tracking-widest text-gray-900">{exp.position}</div>
                  <div className="text-[12px] font-bold text-gray-500">
                    {exp.startDate} - {exp.currentlyWorking ? 'PRESENT' : exp.endDate}
                  </div>
                </div>
                <div className="text-[14px] font-medium text-gray-700 mb-2">{exp.company}</div>
                <ul className="space-y-1.5 list-disc list-outside pl-4">
                  {exp.description.split('\n').filter(d => d.trim()).map((bullet, i) => (
                    <li key={i} className="text-[13.5px] leading-relaxed text-gray-600">
                      {bullet.replace(/^[•-]\s*/, '')}
                    </li>
                  ))}
                  {!exp.description && <li>Led comprehensive initiatives demonstrating significant value.</li>}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Split (Languages / Reference) */}
        <div className="grid grid-cols-2 gap-10 mt-auto pt-4 border-t border-gray-100">
          
          {/* Dynamic Language Skills */}
          {data.skills?.filter(s => s.category.toLowerCase().includes('language')).map((skillGroup, idx) => (
            <div key={idx}>
              <h2 className="text-sm font-bold uppercase tracking-[0.3em] mb-5 text-gray-900 border-b-2 border-gray-900 pb-2 inline-block">
                {skillGroup.category.split('').join(' ')}
              </h2>
              <div className="space-y-4">
                {skillGroup.items.map((lang, i) => (
                  <div key={i} className="flex justify-between items-center text-[13px] text-gray-700">
                    <span className="font-bold tracking-widest uppercase text-gray-800">{lang}</span>
                    <div className="flex gap-1">
                      {/* Dots rating */}
                      {[1,2,3,4,5].map(dot => (
                        <div key={dot} className={`w-2.5 h-2.5 rounded-full ${dot <= (5 - (i % 2)) ? 'bg-gray-800' : 'bg-gray-300'}`} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Reference */}
          {data.references && data.references.length > 0 && (
            <div>
              <h2 className="text-sm font-bold uppercase tracking-[0.3em] mb-5 text-gray-900 border-b-2 border-gray-900 pb-2 inline-block">
                R e f e r e n c e
              </h2>
              <div className="space-y-4">
                {data.references.map((ref, i) => (
                  <div key={i} className="text-[13px]">
                    <div className="font-bold text-gray-900 uppercase tracking-widest">{ref.name}</div>
                    <div className="text-gray-600 mb-1 italic">{ref.position} {ref.company ? `| ${ref.company}` : ''}</div>
                    <div className="text-gray-600">{ref.contact}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
