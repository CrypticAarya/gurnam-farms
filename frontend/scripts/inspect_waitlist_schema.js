import { createClient } from '@supabase/supabase-js';
import process from 'node:process';

const supabaseUrl = process.env.VITE_SUPABASE_URL || 'https://qpwpuzlxaciljoxmkxmp.supabase.co';
const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY;
if (!supabaseAnonKey) {
  console.error('Missing VITE_SUPABASE_ANON_KEY in environment.');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: { persistSession: false },
});

async function inspect() {
  console.log('Inspecting waitlist table schema...');
  const { data, error } = await supabase
    .from('information_schema.columns')
    .select('column_name,data_type,is_nullable,column_default')
    .eq('table_name', 'waitlist')
    .eq('table_schema', 'public')
    .order('ordinal_position', { ascending: true });

  if (error) {
    console.error('Schema inspection failed:', error.message);
    process.exit(1);
  }

  console.log('Columns found:');
  data.forEach((col) => {
    console.log(`${col.column_name} | ${col.data_type} | nullable=${col.is_nullable} | default=${col.column_default}`);
  });
}

inspect();
