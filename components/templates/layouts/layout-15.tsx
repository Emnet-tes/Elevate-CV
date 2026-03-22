import React from 'react';
import { CVData } from '@/lib/mock-data';
import { Phone, Mail, MapPin, Globe, User, Briefcase, GraduationCap } from 'lucide-react';

interface Layout15Props {
  data: CVData;
  colorScheme?: { primary: string; secondary: string; accent: string };
  preview?: boolean;
}

export function Layout15({ data, colorScheme, preview = false }: Layout15Props) {
  // Colors matched to the image
  const primaryColor = colorScheme?.primary || '#313a48'; // Dark Slate Blue
  const sidebarBg = '#d9dee2'; // Light bluish-grey sidebar
  const textColor = '#374151';

  return (
    <div className={`w-full h-full bg-white font-sans flex ${preview ? 'overflow-hidden' : ''}`} style={{ color: textColor }}>
      
      {/* LEFT COLUMN (Sidebar) */}
      <div className="w-[32%] flex flex-col" style={{ backgroundColor: sidebarBg }}>
        
        {/* Photo Section */}
        <div className="relative flex justify-center pt-10 pb-6 w-full">
          <div className="absolute top-0 left-0 w-full h-[65%]" style={{ backgroundColor: primaryColor }}></div>
          <div className="relative z-10">
             <div className="w-52 h-52 rounded-full border-[10px] border-white overflow-hidden shadow-sm">
                {data.personalInfo.photo ? (
                    <img src={data.personalInfo.photo} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                    <div className="w-full h-full bg-gray-300 flex items-center justify-center text-5xl text-gray-500 font-bold">
                        {data.personalInfo.fullName.charAt(0)}
                    </div>
                )}
             </div>
          </div>
        </div>

        {/* Contact Section */}
        <div className="px-8 mt-4">
          <h2 className="text-xl font-bold uppercase tracking-widest text-gray-800 border-b-2 border-gray-400 pb-1 mb-4">
            Contact
          </h2>
          <div className="space-y-4 text-[13px]">
            {data.personalInfo.phone && (
              <div className="flex items-center gap-3">
                <Phone size={16} className="text-gray-700" fill="currentColor" />
                <span>{data.personalInfo.phone}</span>
              </div>
            )}
            {data.personalInfo.email && (
              <div className="flex items-center gap-3">
                <Mail size={16} className="text-gray-700" fill="currentColor" />
                <span className="break-all">{data.personalInfo.email}</span>
              </div>
            )}
            {data.personalInfo.location && (
              <div className="flex items-center gap-3">
                <MapPin size={16} className="text-gray-700" fill="currentColor" />
                <span>{data.personalInfo.location}</span>
              </div>
            )}
            <div className="flex items-center gap-3">
              <Globe size={16} className="text-gray-700" />
              <span>www.reallygreatsite.com</span>
            </div>
          </div>
        </div>

        {/* Dynamic Skills */}
        <div className="px-8 mt-10">
          {data.skills?.map((skillGroup, idx) => (
            <div key={idx} className="mb-10">
              <h2 className="text-xl font-bold uppercase tracking-widest text-gray-800 border-b-2 border-gray-400 pb-1 mb-4">
                {skillGroup.category}
              </h2>
              <ul className="space-y-2 text-[14px]">
                {skillGroup.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gray-700 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Reference Section */}
        <div className="px-8 mt-10 pb-10">
          <h2 className="text-xl font-bold uppercase tracking-widest text-gray-800 border-b-2 border-gray-400 pb-1 mb-4">
            Reference
          </h2>
          {data.references && data.references.length > 0 ? (
            <div className="space-y-4 text-[13px]">
              {data.references.slice(0, 1).map((ref, i) => (
                <div key={i}>
                  <div className="font-bold text-gray-900 text-[15px]">{ref.name}</div>
                  <div className="text-gray-700 mb-1">{ref.position} / {ref.company}</div>
                  <div className="flex flex-col">
                    <span className="font-bold">Phone: <span className="font-normal">{ref.contact.split(' ')[0]}</span></span>
                    <span className="font-bold">Email: <span className="font-normal italic">{data.personalInfo.email}</span></span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-[13px]">
                <div className="font-bold text-gray-900 text-[15px]">Estelle Darcy</div>
                <div className="text-gray-700 mb-1">Wardiere Inc. / CTO</div>
                <div className="flex flex-col">
                    <span className="font-bold">Phone: <span className="font-normal">123-456-7890</span></span>
                    <span className="font-bold">Email: <span className="font-normal italic">hello@reallygreatsite.com</span></span>
                </div>
            </div>
          )}
        </div>
      </div>

      {/* RIGHT COLUMN */}
      <div className="flex-1 flex flex-col bg-white">
        
        {/* Header */}
        <div className="py-16 flex flex-col justify-center px-12 bg-white">
          <h1 className="text-5xl font-bold uppercase tracking-[0.1em] mb-2" style={{ color: primaryColor }}>
            {data.personalInfo.fullName}
          </h1>
          <div className="text-xl font-normal text-gray-700 uppercase tracking-[0.25em] opacity-90">
            {data.experience[0]?.position || 'Marketing Manager'}
          </div>
        </div>

        {/* Main Content Area with Timeline */}
        <div className="flex-1 px-12 pt-12 pb-10 overflow-y-auto">
          <div className="relative pl-12 border-l-2 border-gray-300 ml-4">
            
            {/* PROFILE SECTION */}
            <div className="mb-14 relative">
              {/* Section Icon */}
              <div className="absolute -left-[72px] top-0 w-12 h-12 rounded-full flex items-center justify-center z-10" style={{ backgroundColor: primaryColor }}>
                <User size={24} className="text-white" />
              </div>
              
              <div className="flex items-center gap-4 mb-4">
                <h2 className="text-2xl font-bold uppercase tracking-widest" style={{ color: primaryColor }}>Profile</h2>
                <div className="flex-1 h-px bg-gray-300"></div>
              </div>
              <p className="text-[14px] leading-relaxed text-gray-600 text-justify">
                {data.personalInfo.summary || "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation."}
              </p>
            </div>

            {/* WORK EXPERIENCE SECTION */}
            <div className="mb-14 relative">
              {/* Section Icon */}
              <div className="absolute -left-[72px] top-0 w-12 h-12 rounded-full flex items-center justify-center z-10" style={{ backgroundColor: primaryColor }}>
                <Briefcase size={24} className="text-white" />
              </div>

              <div className="flex items-center gap-4 mb-6">
                <h2 className="text-2xl font-bold uppercase tracking-widest" style={{ color: primaryColor }}>Work Experience</h2>
                <div className="flex-1 h-px bg-gray-300"></div>
              </div>

              <div className="space-y-10">
                {data.experience.map((exp) => (
                  <div key={exp.id} className="relative">
                    {/* Small Timeline Circle */}
                    <div className="absolute -left-[56px] top-1.5 w-3.5 h-3.5 rounded-full border-2 border-gray-400 bg-white z-10" />
                    
                    <div className="flex justify-between items-start mb-1">
                      <div className="text-lg font-bold text-gray-800">{exp.company}</div>
                      <div className="text-sm font-bold text-gray-500 uppercase tracking-tighter">
                        {exp.startDate} - {exp.currentlyWorking ? 'Present' : exp.endDate}
                      </div>
                    </div>
                    <div className="text-[15px] italic text-gray-700 mb-3">{exp.position}</div>
                    <ul className="space-y-2">
                      {exp.description.split('\n').filter(d => d.trim()).map((bullet, i) => (
                        <li key={i} className="text-[14px] text-gray-600 flex gap-2">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gray-800 shrink-0" />
                          <span>{bullet.replace(/^[•-]\s*/, '')}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* EDUCATION SECTION */}
            <div className="relative">
              {/* Section Icon */}
              <div className="absolute -left-[72px] top-0 w-12 h-12 rounded-full flex items-center justify-center z-10" style={{ backgroundColor: primaryColor }}>
                <GraduationCap size={24} className="text-white" />
              </div>

              <div className="flex items-center gap-4 mb-6">
                <h2 className="text-2xl font-bold uppercase tracking-widest" style={{ color: primaryColor }}>Education</h2>
                <div className="flex-1 h-px bg-gray-300"></div>
              </div>

              <div className="space-y-8">
                {data.education.map((edu) => (
                  <div key={edu.id} className="relative">
                    {/* Small Timeline Circle */}
                    <div className="absolute -left-[56px] top-1.5 w-3.5 h-3.5 rounded-full border-2 border-gray-400 bg-white z-10" />
                    
                    <div className="flex justify-between items-start mb-1">
                      <div className="text-lg font-bold text-gray-800">{edu.degree}</div>
                      <div className="text-sm font-bold text-gray-500 uppercase tracking-tighter">
                        {edu.startDate} - {edu.endDate}
                      </div>
                    </div>
                    <div className="text-[14px] text-gray-700">
                      {edu.school} | {edu.field}
                    </div>
                    <div className="text-[14px] font-bold text-gray-700 mt-1">
                        GPA: 3.8 / 4.0
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}