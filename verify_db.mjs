import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  'https://xepolroailevgezmunrx.supabase.co',
  'sb_publishable_Qe0MYoUja7XFJ3up7NgShA_zI6KIytf'
);

async function check() {
  const { data, error } = await supabase.from('template').select('id').limit(50);
  console.log('Template IDs:', data);
  if (error) console.error('Error:', error.message);
}

check();
