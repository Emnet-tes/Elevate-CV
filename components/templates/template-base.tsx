import { CVData } from '@/lib/mock-data';

export interface TemplateProps {
  data: CVData;
  colorScheme?: {
    primary: string;
    secondary: string;
    accent: string;
  };
  preview?: boolean;
}

export function TemplateContainer({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`bg-white w-full ${className}`}>
      {children}
    </div>
  );
}

export function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-2xl font-bold mt-6 mb-3 pb-2 border-b-2 border-slate-900 dark:border-slate-100 text-slate-900 dark:text-slate-100">
      {children}
    </h2>
  );
}

export function SectionSubtitle({ children }: { children: React.ReactNode }) {
  return <h3 className="text-xl font-semibold mt-4 mb-2">{children}</h3>;
}
