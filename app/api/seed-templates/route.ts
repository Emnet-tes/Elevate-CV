import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { allTemplates } from '@/lib/templates/registry';

export async function GET() {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
  
  const rows = allTemplates.map(t => ({
    id: t.id,
    category: t.category,
    name: t.name,
    slug: t.slug,
    description: t.description,
    layout_type: t.layoutType,
    design_style: t.designStyle,
    color_schemes: t.colorSchemes,
    font_pair: t.fontPair ? `${t.fontPair.heading}, ${t.fontPair.body}` : null,
    has_photo: t.hasPhoto,
    component_path: t.componentPath,
    preview_height: t.previewHeight,
    mock_data_variation: t.mockDataVariation
  }));

  const { data, error } = await supabase.from('template').upsert(rows, { onConflict: 'id' });
  
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  
  return NextResponse.json({ success: true, count: rows.length, data });
}
