'use client';

import { useState, useCallback, useEffect, Suspense, useRef } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { allTemplates, getTemplateById } from '@/lib/templates/registry';
import { CVData, getMockDataForCategory } from '@/lib/mock-data';
import { TemplateRenderer } from '@/components/templates/template-renderer';
import { CVBuilderForm } from '@/components/builder/cv-form';
import { TemplateSelector } from '@/components/builder/template-selector';
import { Button } from '@/components/ui/button';
import { Download, ArrowLeft, Save, LogIn, LogOut, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { createClient } from '@/lib/supabase';
import { useReactToPrint } from 'react-to-print';

function BuilderContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const templateId = searchParams.get('template');
  
  const initialTemplate = templateId 
    ? getTemplateById(parseInt(templateId))
    : allTemplates[0];

  const [selectedTemplate, setSelectedTemplate] = useState(initialTemplate || allTemplates[0]);
  const [cvData, setCvData] = useState<CVData>(
    getMockDataForCategory(selectedTemplate?.mockDataVariation || 'general')
  );

  const [user, setUser] = useState<any>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isLoadingProgress, setIsLoadingProgress] = useState(true);
  
  const cvIdParam = searchParams.get('cv');
  const [currentCvId, setCurrentCvId] = useState<string | null>(cvIdParam);
  
  const supabase = createClient();
  const componentRef = useRef<HTMLDivElement>(null);

  const handleDownloadPDF = useReactToPrint({
    contentRef: componentRef,
    documentTitle: cvData.personalInfo.fullName ? `${cvData.personalInfo.fullName} - CV` : 'My CV',
  }) as unknown as () => void;

  const handleTemplateChange = useCallback((template: any) => {
    setSelectedTemplate(template);
    // Update URL without full refresh
    const params = new URLSearchParams(window.location.search);
    params.set('template', template.id.toString());
    router.push(`/builder?${params.toString()}`, { scroll: false });
  }, [router]);

  // Sync state with URL changes (e.g. when navigating back/forward or from templates gallery)
  useEffect(() => {
    if (templateId) {
      const template = getTemplateById(parseInt(templateId));
      if (template && template.id !== selectedTemplate.id) {
        setSelectedTemplate(template);
        // Also update mock data if category changed significantly
        if (template.mockDataVariation !== selectedTemplate.mockDataVariation) {
          setCvData(getMockDataForCategory(template.mockDataVariation));
        }
      }
    }
  }, [templateId, selectedTemplate.id, selectedTemplate.mockDataVariation]);

  const handleCVDataChange = useCallback((data: CVData) => {
    setCvData(data);
  }, []);

  useEffect(() => {
    const fetchSessionAndData = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setUser(session?.user || null);
      
      if (session?.user && currentCvId) {
        const { data: progress, error } = await supabase
          .from('cvs')
          .select('*')
          .eq('id', currentCvId)
          .eq('user_id', session.user.id)
          .single();
          
        if (progress && !error) {
          setCvData(progress.cv_data as CVData);
          if (progress.template_id) {
             const temp = getTemplateById(progress.template_id);
             if (temp) setSelectedTemplate(temp);
          }
        }
      }
      setIsLoadingProgress(false);
    };

    fetchSessionAndData();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user || null);
      }
    );

    return () => subscription.unsubscribe();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSaveProgress = async () => {
    if (!user) {
      router.push('/login');
      return;
    }

    setIsSaving(true);
    
    let resultError = null;
    
    if (currentCvId) {
      // Update existing CV
      const { error } = await supabase
        .from('cvs')
        .update({
          cv_data: cvData,
          template_id: selectedTemplate.id,
          template_category: selectedTemplate.category,
          updated_at: new Date().toISOString()
        })
        .eq('id', currentCvId)
        .eq('user_id', user.id);
        
      resultError = error;
    } else {
      // Insert new CV
      const { data, error } = await supabase
        .from('cvs')
        .insert({
          user_id: user.id,
          title: cvData.personalInfo.fullName ? `${cvData.personalInfo.fullName}'s CV` : 'Untitled CV',
          cv_data: cvData,
          template_id: selectedTemplate.id,
          template_category: selectedTemplate.category
        })
        .select()
        .single();
        
      resultError = error;
      if (data && !error) {
        setCurrentCvId(data.id);
        // Update URL to reflect the new draft
        const params = new URLSearchParams(window.location.search);
        params.set('cv', data.id);
        router.push(`/builder?${params.toString()}`, { scroll: false });
      }
    }

    setIsSaving(false);
    if (resultError) {
      alert('Error saving progress: ' + resultError.message);
    } else {
      alert('Progress saved successfully!');
    }
  };

  return (
    <div className="h-screen flex flex-col bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      {/* Header */}
      <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-6 py-4 shadow-sm z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/templates" className="flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-[#4dbdb8] transition-colors">
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Back to Templates</span>
            </Link>
            <div className="h-4 w-px bg-slate-200 dark:bg-slate-800"></div>
            <div className="flex flex-col">
              <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
                {selectedTemplate?.name}
              </span>
              <span className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">
                Editing Mode
              </span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <TemplateSelector 
              selectedTemplate={selectedTemplate} 
              onSelectTemplate={handleTemplateChange}
            />
            <div className="h-6 w-px bg-slate-200 dark:bg-slate-800 hidden sm:block"></div>
            
            <Button 
                onClick={handleSaveProgress} 
                disabled={isSaving || isLoadingProgress} 
                variant="outline" 
                className="border-slate-200 dark:border-slate-800"
            >
              <Save className="w-4 h-4 mr-2" />
              {isSaving ? 'Saving...' : 'Save'}
            </Button>

            <Button onClick={handleDownloadPDF} className="bg-[#4dbdb8] hover:bg-[#153d62] text-white shadow-md border-none transition-colors">
              <Download className="w-4 h-4 mr-2" />
              Download PDF
            </Button>

            <div className="h-6 w-px bg-slate-200 dark:bg-slate-800 hidden sm:block"></div>
            
            {user ? (
              <Button onClick={() => supabase.auth.signOut()} variant="ghost" className="text-slate-600 dark:text-slate-400 px-3">
                <LogOut className="w-4 h-4 mr-2" />
                Sign Out
              </Button>
            ) : (
              <Link href="/login">
                <Button variant="ghost" className="text-slate-600 dark:text-slate-400 px-3">
                  <LogIn className="w-4 h-4 mr-2" />
                  Sign In
                </Button>
              </Link>
            )}

            <ThemeToggle />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Form Panel */}
        <div className="w-1/2 overflow-y-auto bg-white dark:bg-slate-900/50 border-r border-slate-200 dark:border-slate-800">
          <CVBuilderForm 
            activeTemplate={selectedTemplate}
            cvData={cvData} 
            onDataChange={handleCVDataChange}
          />
        </div>

        {/* Preview Panel */}
        <div className="w-1/2 overflow-y-auto bg-slate-100 dark:bg-slate-950 p-8 flex justify-center">
          <div ref={componentRef} className="bg-white rounded-md shadow-2xl w-full max-w-[800px] h-fit sticky top-0 print:shadow-none print:m-0 print:p-0">
            <TemplateRenderer
              template={selectedTemplate}
              data={cvData}
              preview={false}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BuilderPage() {
  return (
    <Suspense 
      fallback={
        <div className="h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
          <Loader2 className="w-8 h-8 animate-spin text-[#4dbdb8]" />
        </div>
      }
    >
      <BuilderContent />
    </Suspense>
  );
}
