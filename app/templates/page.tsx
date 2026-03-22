'use client';

import { allTemplates, templatesByCategory } from '@/lib/templates/registry';
import { TemplatePreviewCard } from '@/components/templates/template-preview-card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Link from 'next/link';
import Image from 'next/image';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { useEffect, useState, useMemo } from 'react';
import { createClient } from '@/lib/supabase';
import { motion, Variants, useScroll, useTransform } from 'framer-motion';
import { Layers } from 'lucide-react';

const categories = [
  { id: 'all', label: 'All Templates', count: allTemplates.length },
  { id: 'tech', label: 'Tech & Engineering', count: templatesByCategory.tech.length },
  { id: 'professional', label: 'Professional', count: templatesByCategory.professional.length },
  { id: 'creative', label: 'Creative', count: templatesByCategory.creative.length },
  { id: 'healthcare', label: 'Healthcare', count: templatesByCategory.healthcare.length },
  { id: 'education', label: 'Education', count: templatesByCategory.education.length },
  { id: 'minimal', label: 'Minimal & ATS', count: templatesByCategory.minimal.length },
  { id: 'modern', label: 'Modern', count: templatesByCategory.modern.length },
  { id: 'industry', label: 'Industry', count: templatesByCategory.industry.length },
];

export default function TemplatesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [user, setUser] = useState<any>(null);
  const supabase = createClient();

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user || null);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user || null);
    });
    return () => subscription.unsubscribe();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filteredTemplates = useMemo(() => {
    let filtered = activeCategory === 'all' 
      ? allTemplates 
      : allTemplates.filter(t => t.category === activeCategory);

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        t =>
          t.name.toLowerCase().includes(query) ||
          t.description.toLowerCase().includes(query) ||
          t.slug.toLowerCase().includes(query)
      );
    }

    return filtered;
  }, [searchQuery, activeCategory]);

  const FADE_UP: Variants = {
    hidden: { opacity: 0, y: 100, scale: 0.9, rotateY: -15, rotateX: 5, z: -100 },
    visible: { opacity: 1, y: 0, scale: 1, rotateY: 0, rotateX: 0, z: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  const { scrollY } = useScroll();
  const headerScale = useTransform(scrollY, [0, 400], [1, 1.1]);
  const headerOpacity = useTransform(scrollY, [0, 300], [1, 0]);
  const headerY = useTransform(scrollY, [0, 400], [0, 100]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#030712] text-slate-900 dark:text-slate-100 selection:bg-[#4dbdb8]/30 overflow-x-hidden font-sans pb-32 transition-colors duration-500">
      
      {/* Background Orbs */}
      <div className="fixed top-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-[#4dbdb8]/20 dark:bg-[#4dbdb8]/10 blur-[120px] dark:blur-[150px] pointer-events-none z-0" />
      <div className="fixed bottom-[-10%] left-[-10%] w-[30%] h-[30%] rounded-full bg-[#153d62]/20 dark:bg-[#153d62]/10 blur-[120px] dark:blur-[120px] pointer-events-none z-0" />

      {/* Navigation */}
      <motion.nav 
        initial={{ y: -20, opacity: 0 }} 
        animate={{ y: 0, opacity: 1 }} 
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="fixed w-full z-50 bg-white/60 dark:bg-[#030712]/60 backdrop-blur-xl border-b border-black/5 dark:border-white/5 transition-colors duration-500"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex items-center justify-between">
          <Link href="/" className="hover:opacity-80 transition-opacity flex items-center gap-3">
            <Image src="/elevate.png" alt="Elevate Logo" width={100} height={100} className="rounded-lg shadow-lg shadow-[#4dbdb8]/20" />
            <div className="text-2xl font-black tracking-tighter text-slate-900 dark:text-white">Elevate CV</div>
          </Link>
          <div className="flex items-center gap-4">
            {user ? (
              <>
                <Link href="/dashboard">
                  <Button variant="outline" className="text-slate-900 dark:text-black bg-slate-100 dark:bg-white/90 border-transparent hover:bg-slate-200 dark:hover:bg-white hidden sm:flex transition-colors cursor-pointer rounded-full h-10 px-6 font-semibold">
                    My CVs
                  </Button>
                </Link>
                <Button onClick={() => supabase.auth.signOut()} variant="ghost" className="text-slate-600 dark:text-slate-300 hover:text-black dark:hover:text-white hover:bg-slate-200 dark:hover:bg-white/10 hidden sm:flex cursor-pointer rounded-full h-10 px-6">
                  Sign Out
                </Button>
              </>
            ) : (
              <Link href="/login">
                <Button className="bg-[#4dbdb8] hover:bg-[#153d62] text-white hidden sm:flex transition-colors cursor-pointer rounded-full h-10 px-6 shadow-md shadow-[#4dbdb8]/20">
                  Sign In
                </Button>
              </Link>
            )}
            <ThemeToggle />
          </div>
        </div>
      </motion.nav>

      {/* Hero Header */}
      <div className="relative z-10 pt-48 pb-24 overflow-hidden min-h-[50vh] flex flex-col justify-center" style={{ perspective: 1000 }}>
        <motion.div 
          style={{ scale: headerScale, opacity: headerOpacity, y: headerY }}
          initial="hidden" animate="visible" variants={FADE_UP}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center will-change-transform transform-style-3d"
        >
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-black mb-8 tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-[#153d62] via-slate-700 to-[#4dbdb8] dark:from-white dark:via-white dark:to-[#4dbdb8] pb-2 leading-[0.95]">
            Select an Architecture
          </h1>
          <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto font-light leading-relaxed tracking-tight">
            Browse our collection of {allTemplates.length}+ precisely engineered CV templates. Rendered natively in React.
          </p>
        </motion.div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Search Bar */}
        <motion.div initial="hidden" animate="visible" variants={FADE_UP} className="mb-16 max-w-3xl mx-auto relative z-20">
          <Input
            type="text"
            placeholder="Search templates by architecture or category..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="text-lg h-16 bg-white dark:bg-white/[0.03] border-slate-200 dark:border-white/10 focus:border-blue-500 dark:focus:border-blue-500/50 text-slate-900 dark:text-white rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.08)] dark:shadow-xl dark:shadow-black/50 px-8 backdrop-blur-sm transition-all placeholder:text-slate-400"
          />
        </motion.div>

        {/* Category Tabs */}
        <Tabs value={activeCategory} onValueChange={setActiveCategory} className="w-full relative z-20">
          <TabsList className="w-full h-auto flex flex-wrap justify-center gap-3 mb-20 bg-transparent border-none p-0">
            {categories.map((cat) => (
              <TabsTrigger
                key={cat.id}
                value={cat.id}
                className="rounded-full px-8 py-3 text-sm md:text-base font-semibold data-[state=active]:bg-[#153d62] data-[state=active]:text-white dark:data-[state=active]:bg-white dark:data-[state=active]:text-black bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:bg-[#4dbdb8]/10 dark:hover:bg-white/10 hover:text-slate-900 dark:hover:text-white transition-all cursor-pointer shadow-sm dark:shadow-none"
              >
                <div className="flex items-center gap-2 pt-[1px]">
                  <span>{cat.label}</span>
                  <span className="text-[11px] opacity-70 font-black tracking-widest bg-slate-100 dark:bg-black/20 text-slate-700 dark:text-white px-2.5 py-1 rounded-full ml-1">{cat.count}</span>
                </div>
              </TabsTrigger>
            ))}
          </TabsList>

          {/* Templates Grid */}
          {categories.map((cat) => (
            <TabsContent key={cat.id} value={cat.id} className="mt-0 outline-none">
              {filteredTemplates.length === 0 ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-20 bg-white dark:bg-white/[0.02] rounded-3xl border border-dashed border-slate-300 dark:border-white/10 shadow-sm dark:shadow-none"
                >
                  <p className="text-slate-500 dark:text-slate-400 text-lg mb-6 font-light">
                    No architectures matched your parameters.
                  </p>
                  <Button
                    onClick={() => {
                      setSearchQuery('');
                      setActiveCategory('all');
                    }}
                    variant="outline"
                    className="rounded-full border-slate-300 dark:border-white/20 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 bg-transparent cursor-pointer font-semibold"
                  >
                    Reset Grid
                  </Button>
                </motion.div>
              ) : (
                <motion.div 
                  initial="hidden" animate="visible"
                  variants={{
                    hidden: { opacity: 0 },
                    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
                  }}
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 transform-style-3d" style={{ perspective: 1200 }}
                >
                  {filteredTemplates.map((template) => (
                    <motion.div 
                      key={template.id} variants={FADE_UP} whileHover={{ scale: 1.02 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                      className="will-change-transform"
                    >
                      <TemplatePreviewCard template={template} showCardWrapper={false} />
                    </motion.div>
                  ))}
                </motion.div>
              )}

              <motion.div 
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.5, duration: 0.8 }}
                className="mt-24 text-center border-t border-slate-200 dark:border-white/5 pt-12"
              >
                <p className="text-slate-500 dark:text-slate-500 text-sm font-bold tracking-widest uppercase">
                  Displaying {filteredTemplates.length} / {allTemplates.length} architectures
                </p>
              </motion.div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </div>
  );
}
