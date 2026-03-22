import React from 'react';
import { CVData } from '@/lib/mock-data';
import { Phone, Mail, MapPin, Globe, User, Briefcase, GraduationCap } from 'lucide-react';

interface Layout17Props {
  data: CVData;
  colorScheme?: { primary: string; secondary: string; accent: string };
  preview?: boolean;
}

export function Layout17({ data, colorScheme, preview = false }: Layout17Props) {
  const primaryColor = colorScheme?.primary || '#313a48'; // Deep Slate Charcoal

  return (
    <div className={`w-full h-full bg-white p-12 font-sans flex flex-col ${preview ? 'overflow-hidden' : ''}`} style={{ color: primaryColor }}>
      
      {/* Header Section */}
      <header className="mb-8 shrink-0">
        <h1 className="text-[52px] leading-tight font-black tracking-tight mb-1 uppercase" style={{ color: primaryColor }}>
          {data.personalInfo.fullName}
        </h1>
        <p className="text-[20px] tracking-[0.2em] font-light text-gray-700 uppercase">
          {data.experience[0]?.position || 'Marketing Manager'}
        </p>
        <div className="w-full border-b-[2px] mt-4" style={{ borderColor: primaryColor }} />
      </header>

      {/* Main Content Split */}
      <div className="flex gap-14 flex-1 overflow-y-auto w-full">
        
        {/* Left Column (Sidebar) */}
        <aside className="w-[32%] shrink-0">
          
          {/* Contact Section */}
          <div className="mb-12">
            <h2 className="text-[20px] font-extrabold uppercase tracking-widest mb-3 border-b-2 pb-1" style={{ borderColor: primaryColor }}>Contact</h2>
            <div className="space-y-4 text-[14px] text-gray-700 font-medium pt-2">
              {data.personalInfo.phone && (
                <div className="flex items-start gap-4">
                  <Phone size={18} className="shrink-0 mt-0.5" fill="currentColor" />
                  <span>{data.personalInfo.phone}</span>
                </div>
              )}
              {data.personalInfo.email && (
                <div className="flex items-start gap-4">
                  <Mail size={18} className="shrink-0 mt-0.5" fill="currentColor" />
                  <span className="break-all">{data.personalInfo.email}</span>
                </div>
              )}
              {data.personalInfo.location && (
                <div className="flex items-start gap-4">
                  <MapPin size={18} className="shrink-0 mt-0.5" fill="currentColor" />
                  <span>{data.personalInfo.location}</span>
                </div>
              )}
              <div className="flex items-start gap-4">
                <Globe size={18} className="shrink-0 mt-0.5" />
                <span className="break-all">www.{data.personalInfo.fullName.toLowerCase().replace(/\s/g, '')}.com</span>
              </div>
            </div>
          </div>

          {/* Dynamic Skills */}
          {data.skills?.map((skillGroup, idx) => (
            <div key={idx} className="mb-12">
              <h2 className="text-[20px] font-extrabold uppercase tracking-widest mb-4 border-b-2 pb-1" style={{ borderColor: primaryColor }}>{skillGroup.category}</h2>
              <ul className="space-y-3 text-[14px] text-gray-700 font-medium list-disc pl-5">
                {skillGroup.items.map((item, i) => (
                  <li key={i} className="pl-1">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Reference Section */}
          <div>
            <h2 className="text-[20px] font-extrabold uppercase tracking-widest mb-4 border-b-2 pb-1" style={{ borderColor: primaryColor }}>Reference</h2>
            {data.references && data.references.length > 0 ? (
              <div className="space-y-6">
                {data.references.slice(0, 1).map((ref, i) => (
                  <div key={i} className="text-[14px] text-gray-700 font-medium">
                    <div className="font-extrabold text-[16px] mb-1" style={{ color: primaryColor }}>{ref.name}</div>
                    <div className="mb-2">{ref.position} / {ref.company}</div>
                    <div><span className="font-bold">Phone:</span> {ref.contact.split(' ')[0]}</div>
                    <div><span className="font-bold">Email:</span> {data.personalInfo.email}</div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-[14px] text-gray-700 font-medium">
                <div className="font-extrabold text-[16px] mb-1" style={{ color: primaryColor }}>Estelle Darcy</div>
                <div className="mb-2">Wardiere Inc. / CTO</div>
                <div><span className="font-bold">Phone:</span> +123-456-7890</div>
                <div><span className="font-bold">Email:</span> hello@reallygreatsite.com</div>
              </div>
            )}
          </div>
        </aside>

        {/* Right Column (Main Content with Timeline) */}
        <main className="flex-1 relative pb-10">
          {/* Vertical Timeline Line */}
          <div className="absolute left-[16px] top-4 bottom-10 w-[1.5px] bg-gray-400" />
          
          <div className="space-y-12">
            
            {/* Profile Section */}
            <section className="relative pl-14">
              <div className="absolute left-0 top-0 w-8 h-8 rounded-full flex items-center justify-center text-white z-10" style={{ backgroundColor: primaryColor }}>
                <User size={18} fill="white" />
              </div>
              <div className="flex items-center gap-4 mb-4">
                <h2 className="text-[22px] font-extrabold uppercase tracking-[0.1em]" style={{ color: primaryColor }}>Profile</h2>
                <div className="flex-1 border-b-2" style={{ borderColor: primaryColor }} />
              </div>
              <div className="relative">
                {/* Entry Circle */}
                <div className="absolute -left-[45px] top-2 w-3.5 h-3.5 rounded-full border-2 border-gray-600 bg-white z-10" />
                <p className="text-[14px] leading-relaxed text-gray-700 font-medium italic">
                  "{data.personalInfo.summary || "Neimo ensiont est atem Aham ipsum, finifam imbo sido. Intum lumina parco regia Aham extra mola idis. Commodo Aham antepor yumo finiam carius, domus serim lacur Aham."}"
                </p>
              </div>
            </section>

            {/* Work Experience Section */}
            <section className="relative pl-14">
              <div className="absolute left-0 top-0 w-8 h-8 rounded-full flex items-center justify-center text-white z-10" style={{ backgroundColor: primaryColor }}>
                <Briefcase size={18} fill="white" />
              </div>
              <div className="flex items-center gap-4 mb-6">
                <h2 className="text-[22px] font-extrabold uppercase tracking-[0.1em]" style={{ color: primaryColor }}>Work Experience</h2>
                <div className="flex-1 border-b-2" style={{ borderColor: primaryColor }} />
              </div>
              
              <div className="space-y-10">
                {data.experience.map((exp) => (
                  <div key={exp.id} className="relative">
                    {/* Entry Circle */}
                    <div className="absolute -left-[45px] top-1.5 w-3.5 h-3.5 rounded-full border-2 border-gray-600 bg-white z-10" />
                    
                    <div className="flex justify-between items-baseline mb-1">
                      <div className="font-extrabold text-[17px] tracking-tight">{exp.company}</div>
                      <div className="font-bold text-[13px] text-gray-500 uppercase">
                        {exp.startDate} - {exp.currentlyWorking ? 'PRESENT' : exp.endDate}
                      </div>
                    </div>
                    <div className="text-[15px] font-bold text-gray-600 mb-3">{exp.position}</div>
                    
                    <ul className="space-y-2 text-[14px] text-gray-700 leading-relaxed font-medium list-disc pl-5">
                      {exp.description.split('\n').filter(d => d.trim()).map((bullet, i) => (
                        <li key={i}>{bullet.replace(/^[•-]\s*/, '')}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Education Section */}
            <section className="relative pl-14">
              <div className="absolute left-0 top-0 w-8 h-8 rounded-full flex items-center justify-center text-white z-10" style={{ backgroundColor: primaryColor }}>
                <GraduationCap size={18} fill="white" />
              </div>
              <div className="flex items-center gap-4 mb-6">
                <h2 className="text-[22px] font-extrabold uppercase tracking-[0.1em]" style={{ color: primaryColor }}>Education</h2>
                <div className="flex-1 border-b-2" style={{ borderColor: primaryColor }} />
              </div>
              
              <div className="space-y-8">
                {data.education.map((edu) => (
                  <div key={edu.id} className="relative">
                    {/* Entry Circle */}
                    <div className="absolute -left-[45px] top-1.5 w-3.5 h-3.5 rounded-full border-2 border-gray-600 bg-white z-10" />
                    
                    <div className="flex justify-between items-baseline mb-1">
                      <div className="font-extrabold text-[17px] tracking-tight uppercase">{edu.degree}</div>
                      <div className="font-bold text-[13px] text-gray-500 uppercase">
                        {edu.startDate} - {edu.endDate || 'Present'}
                      </div>
                    </div>
                    <div className="text-[15px] font-bold text-gray-600">{edu.school}</div>
                  </div>
                ))}
              </div>
            </section>

          </div>
        </main>
      </div>
    </div>
  );
}