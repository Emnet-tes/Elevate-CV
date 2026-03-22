'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowRight, CheckCircle, Zap, Palette, Eye, Shield, Laptop, Layers } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { createClient } from '@/lib/supabase';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { motion, Variants, useScroll, useTransform } from 'framer-motion';

export default function HomePage() {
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
  }, [supabase]);
  const features = [
    {
      icon: <Palette className="w-6 h-6" />,
      title: '30 Professional Templates',
      description: 'Choose from a curated collection of designs across 8 categories including Tech, Creative, Professional, Healthcare, Education, and more.'
    },
    {
      icon: <Eye className="w-6 h-6" />,
      title: 'Live Preview',
      description: 'See exactly how your CV looks in real-time as you edit. Switch templates instantly without losing your data.'
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: 'Easy to Use',
      description: 'Intuitive editor with a simple form on the left and live preview on the right. Fill in your information and watch it populate instantly.'
    },
    {
      icon: <CheckCircle className="w-6 h-6" />,
      title: 'Export & Download',
      description: 'Download your CV as a PDF with just one click. Perfect formatting preserved across all templates.'
    }
  ];

  const stats = [
    { label: 'Pro Templates', value: '30+' },
    { label: 'Categories', value: '8' },
    { label: 'Color Variables', value: '100+' },
    { label: 'Structural Layouts', value: '30+' }
  ];

  const FADE_UP: Variants = {
    hidden: { opacity: 0, y: 100, scale: 0.9, rotateY: -15, rotateX: 5, z: -100 },
    visible: { opacity: 1, y: 0, scale: 1, rotateY: 0, rotateX: 0, z: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } }
  };

  const { scrollY } = useScroll();
  const heroScale = useTransform(scrollY, [0, 600], [1, 1.15]);
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0]);
  const heroY = useTransform(scrollY, [0, 600], [0, 150]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#030712] text-slate-900 dark:text-slate-100 selection:bg-[#4dbdb8]/30 overflow-x-hidden font-sans transition-colors duration-500">
      
      {/* Background Orbs */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-[#4dbdb8]/20 dark:bg-[#4dbdb8]/10 blur-[120px] dark:blur-[150px] pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-[#153d62]/20 dark:bg-[#153d62]/20 blur-[120px] dark:blur-[150px] pointer-events-none" />

      {/* Navigation */}
      <motion.nav 
        initial={{ y: -20, opacity: 0 }} 
        animate={{ y: 0, opacity: 1 }} 
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="fixed w-full z-50 bg-white/60 dark:bg-[#030712]/60 backdrop-blur-xl border-b border-black/5 dark:border-white/5 transition-colors duration-500"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex items-center justify-between">
          <div className="text-2xl font-black tracking-tighter text-slate-900 dark:text-white flex items-center gap-3">
            <Image src="/elevate.png" alt="Elevate Logo h-52" width={100} height={100} className="" />
            Elevate CV
          </div>
          <div className="flex gap-4 items-center">
            <Link href="/templates">
              <Button variant="ghost" className="text-slate-600 dark:text-slate-300 hover:text-black dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer">
                Templates
              </Button>
            </Link>
            {user ? (
              <>
                <Link href="/dashboard">
                  <Button variant="ghost" className="text-slate-600 dark:text-slate-300 hover:text-black dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer">
                    My CVs
                  </Button>
                </Link>
                <Button onClick={() => supabase.auth.signOut()} variant="outline" className="border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
                  Sign Out
                </Button>
              </>
            ) : (
              <Link href="/login">
                <Button className="bg-[#4dbdb8] hover:bg-[#153d62] text-white cursor-pointer rounded-full px-6 shadow-md shadow-[#4dbdb8]/20 transition-colors">
                  Sign In
                </Button>
              </Link>
            )}
            <ThemeToggle />
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-48 pb-32 min-h-screen flex flex-col justify-center" style={{ perspective: 1000 }}>
        <motion.div 
          style={{ scale: heroScale, opacity: heroOpacity, y: heroY }}
          initial="hidden" animate="visible" variants={FADE_UP}
          className="text-center max-w-5xl mx-auto will-change-transform transform-style-3d"
        >
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-br from-[#153d62] via-slate-700 to-[#4dbdb8] dark:from-white dark:via-slate-200 dark:to-[#4dbdb8] mb-8 tracking-tighter leading-[0.95] pb-2">
            Construct your future<br/>with precision.
          </h1>
          <p className="text-xl md:text-2xl lg:text-3xl text-slate-600 dark:text-slate-400 mb-12 font-light max-w-3xl mx-auto leading-relaxed tracking-tight">
            Harness the power of 30 meticulously engineered layouts. Real-time rendering, dynamic state tracking, and pixel-perfect PDF exportation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/templates">
              <Button size="lg" className="bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-200 text-white dark:text-black rounded-full px-8 h-14 text-base font-semibold group cursor-pointer transition-all hover:scale-105 active:scale-95 shadow-[0_0_40px_rgba(0,0,0,0.1)] dark:shadow-[0_0_40px_rgba(255,255,255,0.15)]">
                Launch Architect <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link href="/builder">
              <Button size="lg" variant="outline" className="rounded-full px-8 h-14 text-base font-semibold border-slate-300 dark:border-white/10 text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-white/5 cursor-pointer backdrop-blur-sm transition-all hover:scale-105 active:scale-95">
                Start Blank Outline
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>

        {/* Stats */}
      <div className="relative z-10 w-full overflow-hidden" style={{ perspective: 1000 }}>
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
          }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 py-20 border-y border-black/5 dark:border-white/5 bg-black/[0.02] dark:bg-white/[0.02] backdrop-blur-sm transform-style-3d"
        >
          {stats.map((stat, i) => (
            <motion.div key={stat.label} variants={FADE_UP} className="text-center will-change-transform">
              <div className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-b from-[#153d62] to-[#4dbdb8] dark:from-[#4dbdb8] dark:to-[#153d62] mb-2 tracking-tighter drop-shadow-sm">
                {stat.value}
              </div>
              <div className="text-slate-500 font-semibold tracking-widest uppercase text-xs sm:text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Features Section */}
      <div className="relative z-10" style={{ perspective: 1200 }}>
        <div className="max-w-7xl mx-auto  py-40">
          <motion.h2 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-150px" }} variants={FADE_UP}
            className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-br from-[#153d62] via-slate-700 to-[#4dbdb8] dark:from-white dark:via-white dark:to-[#4dbdb8] text-center mb-20 tracking-tighter"
          >
            Engineered Toolkit
          </motion.h2>
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
            }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 transform-style-3d"
          >
            {features.map((feature, idx) => (
              <motion.div key={idx} variants={FADE_UP} whileHover={{ scale: 1.05, rotateY: 5, rotateX: -5, z: 50 }} transition={{ type: "spring", stiffness: 300, damping: 20 }} className="group bg-white dark:bg-white/[0.02] shadow-[0_10px_40px_rgba(0,0,0,0.05)] dark:shadow-none rounded-3xl p-8 border border-slate-200 dark:border-white/5 hover:border-[#4dbdb8]/50 transition-all dark:hover:bg-white/[0.04] cursor-default will-change-transform">
                <div className="w-14 h-14 rounded-2xl bg-[#4dbdb8]/10 dark:bg-[#4dbdb8]/10 flex items-center justify-center text-[#153d62] dark:text-[#4dbdb8] mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all shadow-inner">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3 tracking-tight">{feature.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 text-base leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* CTA Section */}
      <motion.div 
        initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} 
        variants={{
          hidden: { opacity: 0, scale: 0.9, y: 50, rotateX: 10 },
          visible: { opacity: 1, scale: 1, y: 0, rotateX: 0, transition: { duration: 1, ease: "easeOut" } }
        }}
        className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-40 text-center transform-style-3d" style={{ perspective: 1000 }}
      >
        <div className="inline-block p-[2px] rounded-full bg-gradient-to-r from-[#4dbdb8] to-[#153d62] mb-10 overflow-hidden cursor-pointer hover:scale-110 transition-transform duration-500 active:scale-95 shadow-[0_0_60px_rgba(77,189,184,0.4)] will-change-transform">
          <Link href="/templates" className="block px-12 py-5 bg-white dark:bg-[#030712] rounded-full transition-colors duration-500">
            <span className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-3 tracking-tight">
              Launch Architect <ArrowRight className="w-6 h-6 text-[#4dbdb8]" />
            </span>
          </Link>
        </div>
        <p className="text-slate-500 dark:text-slate-400 text-lg font-medium">Get started completely free. No credit card required.</p>
      </motion.div>

      {/* Footer */}
      <footer className="relative z-10 border-t border-black/10 dark:border-white/5 bg-slate-100 dark:bg-[#020509] transition-colors duration-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-center gap-3 text-slate-900 dark:text-white font-black tracking-tighter text-2xl mb-6 md:mb-0">
            <Image src="/elevate.png" alt="Elevate Logo" width={100} height={100} className="rounded-md opacity-80 mix-blend-luminosity hover:mix-blend-normal transition-all" /> Elevate CV
          </div>
          <p className="text-slate-500 font-medium text-sm">&copy; 2026 Elevate CV. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
