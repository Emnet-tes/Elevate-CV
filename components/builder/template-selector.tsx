'use client';

import { useState } from 'react';
import { TemplateConfig, allTemplates, templatesByCategory } from '@/lib/templates/registry';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { TemplatePreviewCard } from '@/components/templates/template-preview-card';
import { LayoutGrid } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TemplateSelectorProps {
  selectedTemplate: TemplateConfig;
  onSelectTemplate: (template: TemplateConfig) => void;
}

export function TemplateSelector({ selectedTemplate, onSelectTemplate }: TemplateSelectorProps) {
  const [open, setOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All' },
    { id: 'tech', label: 'Tech' },
    { id: 'professional', label: 'Professional' },
    { id: 'creative', label: 'Creative' },
    { id: 'healthcare', label: 'Healthcare' },
    { id: 'education', label: 'Education' },
    { id: 'minimal', label: 'Minimal' },
    { id: 'modern', label: 'Modern' },
    { id: 'industry', label: 'Industry' },
  ];

  const getFilteredTemplates = () => {
    let filtered = activeCategory === 'all' 
      ? allTemplates 
      : allTemplates.filter(t => t.category === activeCategory);

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        t =>
          t.name.toLowerCase().includes(query) ||
          t.description.toLowerCase().includes(query)
      );
    }

    return filtered;
  };

  const handleSelectTemplate = (template: TemplateConfig) => {
    onSelectTemplate(template);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">
          <LayoutGrid className="w-4 h-4 mr-2" />
          Change Template
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">Choose a Template</DialogTitle>
          <DialogDescription className="text-slate-500 dark:text-slate-400">
            Switch to a different template. Your data will be preserved.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 mt-4">
          {/* Search */}
          <Input
            type="text"
            placeholder="Search templates..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 h-11"
          />

          {/* Category Tabs */}
          <Tabs value={activeCategory} onValueChange={setActiveCategory}>
            <TabsList className="w-full h-auto flex flex-wrap gap-2 bg-transparent border-none p-0 mb-6">
              {categories.map((cat) => (
                <TabsTrigger 
                  key={cat.id} 
                  value={cat.id} 
                  className="rounded-full px-4 py-1.5 text-xs font-medium data-[state=active]:bg-blue-600 data-[state=active]:text-white bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800 transition-all"
                >
                  {cat.label}
                </TabsTrigger>
              ))}
            </TabsList>

            {/* Templates Grid */}
            {categories.map((cat) => (
              <TabsContent key={cat.id} value={cat.id} className="mt-0 outline-none">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                  {getFilteredTemplates().map((template) => (
                    <div
                      key={template.id}
                      onClick={() => handleSelectTemplate(template)}
                      className={`group cursor-pointer rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                        selectedTemplate.id === template.id
                          ? 'border-blue-600 ring-4 ring-blue-600/10'
                          : 'border-slate-200 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-500'
                      }`}
                    >
                      <div className="relative bg-white dark:bg-white aspect-[1/1.414] overflow-hidden">
                        {template.thumbnail ? (
                           <img 
                            src={template.thumbnail} 
                            alt={template.name}
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        ) : (
                          <div className="w-full h-full scale-[0.35] origin-top-left p-4 opacity-50">
                            <h4 className="font-bold text-gray-900 text-xl">{template.name}</h4>
                            <p className="text-gray-600 mt-2">{template.description}</p>
                          </div>
                        )}
                        {/* Overlay on hover */}
                        <div className="absolute inset-0 bg-blue-600/0 group-hover:bg-blue-600/5 transition-colors duration-200" />
                      </div>
                      <div className="p-3 bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 transition-colors">
                        <p className={cn(
                          "font-bold text-sm text-center transition-colors",
                          selectedTemplate.id === template.id ? "text-blue-600" : "text-slate-700 dark:text-slate-300"
                        )}>
                          {template.name}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {getFilteredTemplates().length === 0 && (
                  <div className="text-center py-12 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-dashed border-slate-200 dark:border-slate-800">
                    <p className="text-slate-500 dark:text-slate-400 font-medium">No templates found matching your search</p>
                  </div>
                )}
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </DialogContent>
    </Dialog>
  );
}
