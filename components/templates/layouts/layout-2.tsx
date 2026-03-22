import React from 'react';
import { CVData } from '@/lib/mock-data';

interface Layout2Props {
  data: CVData;
  colorScheme?: { primary: string; secondary: string; accent: string };
  preview?: boolean;
}

export function Layout2({ data, colorScheme, preview = false }: Layout2Props) {
  const primaryColor = colorScheme?.primary || '#5a806c'; // Sage Green
  const photoUrl = data.personalInfo.photo || '/placeholder-user.jpg';

  return (
    <div className={`w-full h-full flex flex-col bg-white font-serif ${preview ? 'overflow-hidden' : ''}`}>
      
      {/* Top Header Block */}
      <div className="w-full flex justify-between items-center py-10 px-12" style={{ backgroundColor: primaryColor }}>
        <div className="w-2/3 pr-6">
          <h1 className="text-5xl font-serif text-white mb-2 leading-tight">
            {data.personalInfo.fullName}
          </h1>
          <div className="text-2xl text-white opacity-90 border-b border-white pb-6 mb-4 font-sans tracking-wide">
            {data.experience[0]?.position || 'Professional'}
          </div>
          <div className="text-xs text-white opacity-90 font-sans tracking-wide space-y-1">
            {data.personalInfo.email && <div>Email: {data.personalInfo.email}</div>}
            {data.personalInfo.phone && <div>Tel: {data.personalInfo.phone}</div>}
            {data.personalInfo.location && <div>Loc: {data.personalInfo.location}</div>}
          </div>
        </div>
        
        <div className="w-1/3 flex flex-col items-center">
          <div className="w-32 h-32 rounded-full overflow-hidden border-2 border-white/20 mb-4 bg-gray-200">
            <img src={photoUrl} alt="Profile" className="w-full h-full object-cover" />
          </div>
          <div className="bg-gray-100 text-gray-800 text-xs font-semibold px-6 py-2 rounded-sm shadow-sm cursor-default">
            My Portfolio
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex flex-1 gap-6">
        
        {/* Left Margin Accent */}
        <div className="w-20 bg-gray-200 min-h-screen border-r border-gray-200">    </div>
        
        {/* Right Content */}
        <div className="flex-1 py-10 px-10 space-y-10">
          
          {/* Work Experience */}
          <div>
            <h2 className="text-2xl font-serif text-gray-700 mb-6" style={{ color: primaryColor }}>Work Experience</h2>
            <div className="space-y-8">
              {data.experience.map((exp) => (
                <div key={exp.id} className="relative">
                  <div className="absolute -left-[3.25rem] top-1 w-8 h-8 rounded-full border border-gray-400 flex items-center justify-center bg-white text-gray-500 text-xs font-bold font-sans">
                    <span className="material-icons opacity-70">❖</span>
                  </div>
                  
                  <div className="pl-2">
                    <h3 className="font-bold text-sm text-gray-800 font-sans">{exp.position}</h3>
                    <div className="text-sm text-gray-600 mb-1 font-sans">{exp.company}</div>
                    <div className="italic text-xs text-gray-500 mb-3 font-serif">
                      {exp.startDate} to {exp.currentlyWorking ? 'Present' : exp.endDate}
                    </div>
                    
                    <ul className="list-disc pl-5 text-xs text-gray-700 space-y-1.5 font-sans leading-relaxed">
                      {exp.description.split('. ').filter(d => d.trim().length > 0).map((desc, i) => (
                        <li key={i}>{desc.trim()}{desc.endsWith('.') ? '' : '.'}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education / Skills Map */}
          <div>
            <h2 className="text-2xl font-serif text-gray-700 mb-6" style={{ color: primaryColor }}>Relevant Skills & Education</h2>
            <div className="pl-6 font-sans">
              <div className="mb-4">
                {data.skills?.map((skillGroup, idx) => (
                  <div key={idx} className="mb-4">
                    <h3 className="font-bold text-gray-800 mb-1">{skillGroup.category}</h3>
                    <ul className="list-disc pl-4 text-sm text-gray-700 space-y-1.5">
                      {skillGroup.items.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              
              {data.education.map(edu => (
                <div key={edu.id} className="text-sm mt-4">
                  <span className="font-bold text-gray-800">{edu.degree}</span> - <span className="text-gray-600 font-serif italic">{edu.school}</span>
                </div>
              ))}
            </div>
          </div>

          {/* References */}
          {data.references && data.references.length > 0 && (
            <div>
              <h2 className="text-2xl font-serif text-gray-700 mb-6" style={{ color: primaryColor }}>References</h2>
              <div className="grid grid-cols-2 gap-6 font-sans pl-6">
                {data.references.map((ref, idx) => (
                  <div key={idx} className="text-sm">
                    <div className="font-bold text-gray-800">{ref.name}</div>
                    <div className="text-gray-600 font-serif italic mb-1">{ref.position}{ref.company ? ` at ${ref.company}` : ''}</div>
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
