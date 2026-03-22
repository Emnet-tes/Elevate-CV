import { getTemplateById } from '@/lib/templates/registry';
import { getMockDataForCategory } from '@/lib/mock-data';
import { TemplateRenderer } from '@/components/templates/template-renderer';
import { notFound } from 'next/navigation';

export default async function PreviewPage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const templateId = parseInt(params.id);
  const template = getTemplateById(templateId);
  
  if (!template) {
    notFound();
  }

  const cvData = getMockDataForCategory(template.mockDataVariation || 'general');

  return (
    <div className="w-[800px] h-[1131px] bg-white overflow-hidden relative" id="preview-container">
      <TemplateRenderer
        template={template}
        data={cvData}
        preview={false}
      />
    </div>
  );
}
