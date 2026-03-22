import React from 'react';
import { CVData } from '@/lib/mock-data';

interface Layout3Props {
  data: CVData;
  colorScheme?: { primary: string; secondary: string; accent: string };
  preview?: boolean;
}

export function Layout3({ data, colorScheme, preview = false }: Layout3Props) {
  const primaryColor = colorScheme?.primary || '#5a84b5'; // Blue Accent
  const photoUrl = data.personalInfo.photo || '/placeholder-user.jpg';

  return (
    <div className={`w-full h-full flex bg-[#f8fafc] font-sans ${preview ? 'overflow-hidden' : ''}`}>
      
      {/* Left Sidebar */}
      <div className="w-[35%] h-full flex flex-col relative border-r border-[#e2e8f0]">
        {/* Blue Triangle/Shape Top */}
        <div className="absolute top-0 left-0 w-full h-[180px] z-0 overflow-hidden" style={{ backgroundColor: primaryColor }}>
          {/* Diagonal cut */}
          <div className="absolute -bottom-10 -right-10 w-full h-full bg-[#f8fafc] origin-bottom-left rotate-[15deg]"></div>
        </div>
        
        <div className="relative z-10 flex flex-col items-center pt-8 px-6 ">
          <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-md mb-6 bg-gray-200 ">
            <img src={photoUrl} alt="Profile" className="w-full h-full object-cover" />
          </div>
          
          <h1 className="text-3xl font-semibold text-center leading-tight tracking-wide" style={{ color: primaryColor }}>
            {data.personalInfo.fullName.split(' ').map((n, i) => <div key={i}>{n}</div>)}
          </h1>
          <div className="text-sm text-gray-600 mt-2 tracking-wide text-center">
            {data.experience[0]?.position || 'Professional'}
          </div>
        </div>

        <div className="mt-10 px-8 space-y-8 flex-1">
          {/* Contact */}
          <div>
            <h2 className="text-base font-bold text-gray-800 border-b-2 border-[#cbd5e1] pb-2 mb-4 flex items-center">
              <span className="mr-2 text-xl" style={{ color: primaryColor }}>📞</span> Contact
            </h2>
            <div className="space-y-3 text-xs text-gray-600">
              {data.personalInfo.phone && <div className="flex items-center"><span className="w-6 text-center text-[#94a3b8]">🕿</span> {data.personalInfo.phone}</div>}
              {data.personalInfo.email && <div className="flex items-center"><span className="w-6 text-center text-[#94a3b8]">@</span> <span className="break-all">{data.personalInfo.email}</span></div>}
              {data.personalInfo.location && <div className="flex items-center"><span className="w-6 text-center text-[#94a3b8]">⌂</span> {data.personalInfo.location}</div>}
            </div>
          </div>

          {/* About Me */}
          {data.personalInfo.summary && (
            <div>
              <h2 className="text-base font-bold text-gray-800 border-b-2 border-[#cbd5e1] pb-2 mb-4 flex items-center">
                <span className="mr-2 text-xl" style={{ color: primaryColor }}>👤</span> About Me
              </h2>
              <p className="text-xs text-gray-600 leading-relaxed text-justify">
                {data.personalInfo.summary}
              </p>
            </div>
          )}

          {/* Dynamic Skills */}
          {data.skills?.map((skillGroup, idx) => (
            <div key={idx}>
              <h2 className="text-base font-bold text-gray-800 border-b-2 border-[#cbd5e1] pb-2 mb-4 flex items-center">
                <span className="mr-2 text-xl" style={{ color: primaryColor }}>⚙</span> {skillGroup.category}
              </h2>
              <ul className="text-xs text-gray-600 space-y-3 pl-2">
                {skillGroup.items.map((item, i) => (
                  <li key={i} className="flex items-center before:content-['•'] before:mr-2 before:text-gray-400">{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Right Content Area */}
      <div className="w-[65%] bg-white py-12 px-10 space-y-10">
        
        {/* Education Timeline */}
        <div>
          <h2 className="text-2xl font-semibold text-gray-800 flex items-center mb-6">
            <span className="mr-3 text-2xl" style={{ color: primaryColor }}>🎓</span> Education
          </h2>
          <div className="relative border-l-2 ml-3 border-[#cbd5e1] pb-2">
            {data.education.map(edu => (
              <div key={edu.id} className="relative pl-6 pb-6 last:pb-0">
                <div className="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full" style={{ backgroundColor: primaryColor }}></div>
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-semibold text-sm text-gray-800">{edu.degree}</h3>
                  <div className="text-[10px] text-gray-500">{edu.startDate} - {edu.endDate || 'Present'}</div>
                </div>
                <div className="italic text-xs text-gray-600 mb-1.5">{edu.school}</div>
                {edu.details && <p className="text-xs text-gray-500 leading-relaxed">{edu.details}</p>}
              </div>
            ))}
          </div>
        </div>

        {/* Experience Timeline */}
        <div>
          <h2 className="text-2xl font-semibold text-gray-800 flex items-center mb-6">
            <span className="mr-3 text-2xl" style={{ color: primaryColor }}>💼</span> Experience
          </h2>
          <div className="relative border-l-2 ml-3 border-[#cbd5e1] pb-2">
            {data.experience.map(exp => (
              <div key={exp.id} className="relative pl-6 pb-6 last:pb-0">
                <div className="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full" style={{ backgroundColor: primaryColor }}></div>
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-semibold text-sm text-gray-800">{exp.position}</h3>
                  <div className="text-[10px] text-gray-500">{exp.startDate} - {exp.currentlyWorking ? 'Present' : exp.endDate}</div>
                </div>
                <div className="italic text-xs text-gray-600 mb-2">{exp.company}</div>
                <p className="text-xs text-gray-500 leading-relaxed text-justify line-clamp-4">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* References */}
        {data.references && data.references.length > 0 && (
          <div>
            <h2 className="text-2xl font-semibold text-gray-800 flex items-center mb-6">
              <span className="mr-3 text-2xl" style={{ color: primaryColor }}>📖</span> References
            </h2>
            <div className="grid grid-cols-2 gap-4 border-t-2 border-[#cbd5e1] pt-4">
              {data.references.map((ref, idx) => (
                <div key={idx} className="text-xs">
                  <div className="font-bold text-gray-800 text-sm mb-1">{ref.name}</div>
                  <div className="text-gray-500 mb-2">{ref.position} {ref.company ? `/ ${ref.company}` : ''}</div>
                  <div className="text-gray-600 font-semibold w-full break-all">{ref.contact}</div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
