'use client';

import { useState, useEffect } from 'react';
import { CVData } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Plus, Trash2 } from 'lucide-react';

interface CVBuilderFormProps {
  activeTemplate?: any;
  cvData: CVData;
  onDataChange: (data: CVData) => void;
}

export function CVBuilderForm({ activeTemplate, cvData, onDataChange }: CVBuilderFormProps) {
  const [data, setData] = useState(cvData);

  useEffect(() => {
    setData(cvData);
  }, [cvData]);

  const handlePersonalInfoChange = (field: string, value: string) => {
    const updated = {
      ...data,
      personalInfo: { ...data.personalInfo, [field]: value }
    };
    setData(updated);
    onDataChange(updated);
  };

  const handleAddExperience = () => {
    const updated = {
      ...data,
      experience: [
        ...data.experience,
        {
          id: `exp-${Date.now()}`,
          company: '',
          position: '',
          startDate: '',
          endDate: '',
          description: '',
          currentlyWorking: false
        }
      ]
    };
    setData(updated);
    onDataChange(updated);
  };

  const handleUpdateExperience = (index: number, field: string, value: string) => {
    const updated = [...data.experience];
    updated[index] = { ...updated[index], [field]: value };
    const newData = { ...data, experience: updated };
    setData(newData);
    onDataChange(newData);
  };

  const handleDeleteExperience = (index: number) => {
    const updated = data.experience.filter((_, i) => i !== index);
    const newData = { ...data, experience: updated };
    setData(newData);
    onDataChange(newData);
  };

  const handleAddEducation = () => {
    const updated = {
      ...data,
      education: [
        ...data.education,
        {
          id: `edu-${Date.now()}`,
          school: '',
          degree: '',
          field: '',
          startDate: '',
          endDate: '',
          details: ''
        }
      ]
    };
    setData(updated);
    onDataChange(updated);
  };

  const handleUpdateEducation = (index: number, field: string, value: string) => {
    const updated = [...data.education];
    updated[index] = { ...updated[index], [field]: value };
    const newData = { ...data, education: updated };
    setData(newData);
    onDataChange(newData);
  };

  const handleDeleteEducation = (index: number) => {
    const updated = data.education.filter((_, i) => i !== index);
    const newData = { ...data, education: updated };
    setData(newData);
    onDataChange(newData);
  };

  const handleAddSkillGroup = () => {
    const updated = {
      ...data,
      skills: [
        ...(data.skills || []),
        {
          id: `skill-${Date.now()}`,
          category: '',
          items: []
        }
      ]
    };
    setData(updated);
    onDataChange(updated);
  };

  const handleUpdateSkillGroup = (index: number, field: string, value: string) => {
    const updated = [...(data.skills || [])];
    updated[index] = { ...updated[index], [field]: value };
    const newData = { ...data, skills: updated };
    setData(newData);
    onDataChange(newData);
  };

  const handleAddSkillItem = (groupIndex: number) => {
    const updated = [...(data.skills || [])];
    const group = { ...updated[groupIndex] };
    group.items = [...group.items, ''];
    updated[groupIndex] = group;
    const newData = { ...data, skills: updated };
    setData(newData);
    onDataChange(newData);
  };

  const handleUpdateSkillItem = (groupIndex: number, itemIndex: number, value: string) => {
    const updated = [...(data.skills || [])];
    const group = { ...updated[groupIndex] };
    const items = [...group.items];
    items[itemIndex] = value;
    group.items = items;
    updated[groupIndex] = group;
    const newData = { ...data, skills: updated };
    setData(newData);
    onDataChange(newData);
  };

  const handleDeleteSkillItem = (groupIndex: number, itemIndex: number) => {
    const updated = [...(data.skills || [])];
    const group = { ...updated[groupIndex] };
    group.items = group.items.filter((_, i) => i !== itemIndex);
    updated[groupIndex] = group;
    const newData = { ...data, skills: updated };
    setData(newData);
    onDataChange(newData);
  };

  const handleDeleteSkillGroup = (index: number) => {
    const updated = (data.skills || []).filter((_, i) => i !== index);
    const newData = { ...data, skills: updated };
    setData(newData);
    onDataChange(newData);
  };

  const handleAddReference = () => {
    const updated = {
      ...data,
      references: [
        ...(data.references || []),
        { id: `ref-${Date.now()}`, name: '', position: '', company: '', contact: '' }
      ]
    };
    setData(updated);
    onDataChange(updated);
  };

  const handleUpdateReference = (index: number, field: string, value: string) => {
    const refs = [...(data.references || [])];
    refs[index] = { ...refs[index], [field]: value };
    const updated = { ...data, references: refs };
    setData(updated);
    onDataChange(updated);
  };

  const handleDeleteReference = (index: number) => {
    const refs = (data.references || []).filter((_, i) => i !== index);
    const updated = { ...data, references: refs };
    setData(updated);
    onDataChange(updated);
  };

  const handleAddLanguage = () => {
    const updated = { ...data, languages: [...(data.languages || []), ''] };
    setData(updated);
    onDataChange(updated);
  };

  const handleUpdateLanguage = (index: number, value: string) => {
    const langs = [...(data.languages || [])];
    langs[index] = value;
    const updated = { ...data, languages: langs };
    setData(updated);
    onDataChange(updated);
  };

  const handleDeleteLanguage = (index: number) => {
    const langs = (data.languages || []).filter((_, i) => i !== index);
    const updated = { ...data, languages: langs };
    setData(updated);
    onDataChange(updated);
  };

  return (
    <div className="p-6">
      <Tabs defaultValue="personal" className="w-full">
        <TabsList className="grid w-full grid-cols-6 h-12 bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
          <TabsTrigger value="personal" className="rounded-md data-[state=active]:bg-white dark:data-[state=active]:bg-slate-700 data-[state=active]:shadow-sm text-xs truncate">Personal</TabsTrigger>
          <TabsTrigger value="experience" className="rounded-md data-[state=active]:bg-white dark:data-[state=active]:bg-slate-700 data-[state=active]:shadow-sm text-xs truncate">Experience</TabsTrigger>
          <TabsTrigger value="education" className="rounded-md data-[state=active]:bg-white dark:data-[state=active]:bg-slate-700 data-[state=active]:shadow-sm text-xs truncate">Education</TabsTrigger>
          <TabsTrigger value="skills" className="rounded-md data-[state=active]:bg-white dark:data-[state=active]:bg-slate-700 data-[state=active]:shadow-sm text-xs truncate">Skills</TabsTrigger>
          <TabsTrigger value="languages" className="rounded-md data-[state=active]:bg-white dark:data-[state=active]:bg-slate-700 data-[state=active]:shadow-sm text-xs truncate">Languages</TabsTrigger>
          <TabsTrigger value="references" className="rounded-md data-[state=active]:bg-white dark:data-[state=active]:bg-slate-700 data-[state=active]:shadow-sm text-xs truncate">References</TabsTrigger>
        </TabsList>

        {/* Personal Info */}
        <TabsContent value="personal" className="space-y-6 mt-8">
          <div className="grid gap-4">
            {activeTemplate?.hasPhoto && (
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">Profile Photo (Upload)</label>
                <div className="flex gap-4 items-center">
                  <Input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onloadend = () => {
                          handlePersonalInfoChange('photo', reader.result as string);
                        };
                        reader.readAsDataURL(file);
                      }
                    }}
                    className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 file:mr-4 file:-ml-2 file:py-1 file:px-3 file:-my-1.5 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-slate-100 file:text-slate-700 hover:file:bg-slate-200 transition-all cursor-pointer h-10 shadow-sm flex items-center"
                  />
                  {data.personalInfo.photo && data.personalInfo.photo.length > 50 && (
                    <img src={data.personalInfo.photo} className="w-10 h-10 rounded-full object-cover border border-slate-200 shrink-0 shadow-sm" alt="Profile preview"/>
                  )}
                </div>
              </div>
            )}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">Full Name</label>
              <Input
                value={data.personalInfo.fullName}
                onChange={(e) => handlePersonalInfoChange('fullName', e.target.value)}
                placeholder="John Doe"
                className="bg-transparent dark:bg-slate-900 border-slate-200 dark:border-slate-800"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">Email</label>
              <Input
                type="email"
                value={data.personalInfo.email}
                onChange={(e) => handlePersonalInfoChange('email', e.target.value)}
                placeholder="john@example.com"
                className="bg-transparent dark:bg-slate-900 border-slate-200 dark:border-slate-800"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">Phone</label>
              <Input
                value={data.personalInfo.phone}
                onChange={(e) => handlePersonalInfoChange('phone', e.target.value)}
                placeholder="+1 (555) 000-0000"
                className="bg-transparent dark:bg-slate-900 border-slate-200 dark:border-slate-800"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">Location</label>
              <Input
                value={data.personalInfo.location}
                onChange={(e) => handlePersonalInfoChange('location', e.target.value)}
                placeholder="City, State"
                className="bg-transparent dark:bg-slate-900 border-slate-200 dark:border-slate-800"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">Professional Summary</label>
              <Textarea
                value={data.personalInfo.summary}
                onChange={(e) => handlePersonalInfoChange('summary', e.target.value)}
                placeholder="Write a brief summary of your professional background..."
                rows={5}
                className="bg-transparent dark:bg-slate-900 border-slate-200 dark:border-slate-800 resize-none"
              />
            </div>
          </div>
        </TabsContent>

        {/* Experience */}
        <TabsContent value="experience" className="space-y-6 mt-8">
          {data.experience.map((exp, idx) => (
            <div key={exp.id} className="border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4 bg-slate-50/50 dark:bg-slate-900/50">
              <div className="flex justify-between items-center">
                <h4 className="font-bold text-slate-800 dark:text-slate-200">Experience {idx + 1}</h4>
                <Button
                  onClick={() => handleDeleteExperience(idx)}
                  variant="ghost"
                  size="icon"
                  className="text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
              <Input
                placeholder="Job Title"
                value={exp.position}
                onChange={(e) => handleUpdateExperience(idx, 'position', e.target.value)}
                className="bg-white dark:bg-slate-900"
              />
              <Input
                placeholder="Company Name"
                value={exp.company}
                onChange={(e) => handleUpdateExperience(idx, 'company', e.target.value)}
                className="bg-white dark:bg-slate-900"
              />
              <div className="grid grid-cols-2 gap-3">
                <Input
                  placeholder="Start Date"
                  value={exp.startDate}
                  onChange={(e) => handleUpdateExperience(idx, 'startDate', e.target.value)}
                  className="bg-white dark:bg-slate-900"
                />
                <Input
                  placeholder="End Date"
                  value={exp.endDate}
                  onChange={(e) => handleUpdateExperience(idx, 'endDate', e.target.value)}
                  className="bg-white dark:bg-slate-900"
                />
              </div>
              <Textarea
                placeholder="Job description..."
                value={exp.description}
                onChange={(e) => handleUpdateExperience(idx, 'description', e.target.value)}
                rows={4}
                className="bg-white dark:bg-slate-900 resize-none"
              />
            </div>
          ))}
          <Button
            onClick={handleAddExperience}
            variant="outline"
            className="w-full h-12 border-dashed border-2 hover:border-blue-500 hover:text-blue-500 transition-all"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Experience
          </Button>
        </TabsContent>

        {/* Education */}
        <TabsContent value="education" className="space-y-6 mt-8">
          {data.education.map((edu, idx) => (
            <div key={edu.id} className="border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4 bg-slate-50/50 dark:bg-slate-900/50">
              <div className="flex justify-between items-center">
                <h4 className="font-bold text-slate-800 dark:text-slate-200">Education {idx + 1}</h4>
                <Button
                  onClick={() => handleDeleteEducation(idx)}
                  variant="ghost"
                  size="icon"
                  className="text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
              <Input
                placeholder="School/University"
                value={edu.school}
                onChange={(e) => handleUpdateEducation(idx, 'school', e.target.value)}
                className="bg-white dark:bg-slate-900"
              />
              <Input
                placeholder="Degree (e.g., Bachelor of Science)"
                value={edu.degree}
                onChange={(e) => handleUpdateEducation(idx, 'degree', e.target.value)}
                className="bg-white dark:bg-slate-900"
              />
              <Input
                placeholder="Field of Study"
                value={edu.field}
                onChange={(e) => handleUpdateEducation(idx, 'field', e.target.value)}
                className="bg-white dark:bg-slate-900"
              />
              <div className="grid grid-cols-2 gap-3">
                <Input
                  placeholder="Start Year"
                  value={edu.startDate}
                  onChange={(e) => handleUpdateEducation(idx, 'startDate', e.target.value)}
                  className="bg-white dark:bg-slate-900"
                />
                <Input
                  placeholder="End Year"
                  value={edu.endDate}
                  onChange={(e) => handleUpdateEducation(idx, 'endDate', e.target.value)}
                  className="bg-white dark:bg-slate-900"
                />
              </div>
            </div>
          ))}
          <Button
            onClick={handleAddEducation}
            variant="outline"
            className="w-full h-12 border-dashed border-2 hover:border-blue-500 hover:text-blue-500 transition-all"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Education
          </Button>
        </TabsContent>

        {/* Skills */}
        <TabsContent value="skills" className="space-y-6 mt-8">
          {(data.skills || []).map((skillGroup, groupIdx) => (
            <div key={skillGroup.id} className="border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4 bg-slate-50/50 dark:bg-slate-900/50">
              <div className="flex justify-between items-center">
                <h4 className="font-bold text-slate-800 dark:text-slate-200">Skill Group {groupIdx + 1}</h4>
                <Button
                  onClick={() => handleDeleteSkillGroup(groupIdx)}
                  variant="ghost"
                  size="icon"
                  className="text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
              
              <Input
                placeholder="Category Name (e.g., Technical Skills)"
                value={skillGroup.category}
                onChange={(e) => handleUpdateSkillGroup(groupIdx, 'category', e.target.value)}
                className="bg-white dark:bg-slate-900"
              />
              
              <div className="space-y-3">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Skills</label>
                {skillGroup.items.map((item, itemIdx) => (
                  <div key={itemIdx} className="flex gap-2">
                    <Input
                      placeholder={`Skill ${itemIdx + 1}`}
                      value={item}
                      onChange={(e) => handleUpdateSkillItem(groupIdx, itemIdx, e.target.value)}
                      className="bg-white dark:bg-slate-900"
                    />
                    <Button
                      onClick={() => handleDeleteSkillItem(groupIdx, itemIdx)}
                      variant="ghost"
                      size="icon"
                      className="text-slate-400 hover:text-red-500 flex-shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
                <Button
                  onClick={() => handleAddSkillItem(groupIdx)}
                  variant="secondary"
                  size="sm"
                  className="w-full bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Skill
                </Button>
              </div>
            </div>
          ))}
          
          <Button
            onClick={handleAddSkillGroup}
            variant="outline"
            className="w-full h-12 border-dashed border-2 hover:border-blue-500 hover:text-blue-500 transition-all"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Skill Group
          </Button>
        </TabsContent>

        {/* References */}
        <TabsContent value="references" className="space-y-6 mt-8">
          {(data.references || []).map((ref, idx) => (
            <div key={ref.id} className="border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4 bg-slate-50/50 dark:bg-slate-900/50">
              <div className="flex justify-between items-center">
                <h4 className="font-bold text-slate-800 dark:text-slate-200">Reference {idx + 1}</h4>
                <Button onClick={() => handleDeleteReference(idx)} variant="ghost" size="icon" className="text-slate-400 hover:text-red-500">
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
              <Input placeholder="Name (e.g., Dr. Jane Smith)" value={ref.name} onChange={(e) => handleUpdateReference(idx, 'name', e.target.value)} className="bg-white dark:bg-slate-900" />
              <Input placeholder="Position (e.g., Senior Manager)" value={ref.position} onChange={(e) => handleUpdateReference(idx, 'position', e.target.value)} className="bg-white dark:bg-slate-900" />
              <Input placeholder="Company" value={ref.company} onChange={(e) => handleUpdateReference(idx, 'company', e.target.value)} className="bg-white dark:bg-slate-900" />
              <Input placeholder="Contact Info (Email or Phone)" value={ref.contact} onChange={(e) => handleUpdateReference(idx, 'contact', e.target.value)} className="bg-white dark:bg-slate-900" />
            </div>
          ))}
          <Button onClick={handleAddReference} variant="outline" className="w-full h-12 border-dashed border-2 hover:border-blue-500 hover:text-blue-500 transition-all">
            <Plus className="w-4 h-4 mr-2" /> Add Reference
          </Button>
        </TabsContent>

        {/* Languages */}
        <TabsContent value="languages" className="space-y-6 mt-8">
          {(data.languages || []).map((lang, idx) => (
            <div key={idx} className="flex gap-2 items-center">
              <Input 
                placeholder="e.g. English (Fluent)" 
                value={lang} 
                onChange={(e) => handleUpdateLanguage(idx, e.target.value)} 
                className="bg-white dark:bg-slate-900 flex-1" 
              />
              <Button onClick={() => handleDeleteLanguage(idx)} variant="ghost" size="icon" className="text-slate-400 hover:text-red-500 flex-shrink-0">
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          ))}
          <Button onClick={handleAddLanguage} variant="outline" className="w-full h-12 border-dashed border-2 hover:border-blue-500 hover:text-blue-500 transition-all">
            <Plus className="w-4 h-4 mr-2" /> Add Language
          </Button>
        </TabsContent>
      </Tabs>
    </div>
  );
}
