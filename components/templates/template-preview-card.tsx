'use client';

import { TemplateConfig } from '@/lib/templates/registry';
import { getMockDataForCategory } from '@/lib/mock-data';
import { TemplateRenderer } from './template-renderer';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import { cn } from '@/lib/utils';

interface TemplatePreviewCardProps {
  template: TemplateConfig;
  onSelect?: (template: TemplateConfig) => void;
  showButtons?: boolean;
  showCardWrapper?: boolean;
}

export function TemplatePreviewCard({ 
  template, 
  onSelect, 
  showButtons = true,
  showCardWrapper = true
}: TemplatePreviewCardProps) {
  const mockData = getMockDataForCategory(template.mockDataVariation);

  // FlowCV Style - Simple display with image and name
  if (!showCardWrapper) {
    return (
      <Link 
        href={`/builder?template=${template.id}`}
        className="js-template transition-all group flex flex-col w-[260px] sm:w-[300px]"
      >
        <div className="overflow-hidden border-2 border-slate-200 dark:border-slate-800 rounded-md group-hover:opacity-90 group-hover:scale-[1.01] transition-all bg-white relative" style={{ aspectRatio: '1 / 1.414' }}>
          {template.thumbnail ? (
            <Image
              src={template.thumbnail}
              alt={template.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 260px, 300px"
            />
          ) : (
            /* Fallback for templates without thumbnails */
            <div className="w-full h-full scale-[0.35] origin-top-left bg-white overflow-hidden pointer-events-none">
              <TemplateRenderer
                template={template}
                data={mockData}
                preview={true}
              />
            </div>
          )}
        </div>
        <span className="text-slate-800 dark:text-slate-100 text-sm lg:text-base mt-2 font-bold inline-block">
          {template.name}
        </span>
      </Link>
    );
  }

  // Fallback for full card wrapper if still used elsewhere
  return (
    <div className="bg-white dark:bg-slate-900 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow h-full flex flex-col border border-slate-200 dark:border-slate-800">
      {/* Preview Container */}
      <div className="bg-gray-50 dark:bg-slate-950 overflow-hidden relative" style={{ height: `${Math.min(template.previewHeight, 300)}px` }}>
        <div className="absolute inset-0 overflow-hidden">
          {template.thumbnail ? (
            <div className="relative w-full h-full">
               <Image
                src={template.thumbnail}
                alt={template.name}
                fill
                className="object-cover"
                sizes="300px"
              />
            </div>
          ) : (
            <div style={{ 
              transformOrigin: 'top left',
              transform: 'scale(0.35)',
              height: '100%',
            }}>
              <TemplateRenderer
                template={template}
                data={mockData}
                preview={true}
              />
            </div>
          )}
        </div>
      </div>

      {/* Card Content */}
      <div className="p-4 flex-grow flex flex-col">
        <div className="flex items-start justify-between gap-2 mb-2">
          <div className="flex-grow">
            <h3 className="font-bold text-lg text-slate-900 dark:text-slate-100">{template.name}</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2">{template.description}</p>
          </div>
          <Badge variant="outline" className="whitespace-nowrap">
            {template.category}
          </Badge>
        </div>

        {/* Template Details */}
        <div className="text-xs text-slate-500 dark:text-slate-400 space-y-1 mb-4 flex-grow">
          <div>
            <span className="font-semibold">Layout:</span> {template.layoutType}
          </div>
          <div>
            <span className="font-semibold">Style:</span> {template.designStyle}
          </div>
        </div>

        {/* Action Buttons */}
        {showButtons && (
          <div className="flex gap-2">
            <Link
              href={`/builder?template=${template.id}`}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-3 rounded text-center text-sm transition-colors"
            >
              Use Template
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
