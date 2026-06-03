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

const columns = [
  'user_id',
  'notes',
  'contacted',
  'payment_received',
  'land_allotted',
  'welcome_sent',
  'first_delivery',
  'second_delivery',
  'third_delivery',
  'active_customer',
  'cancelled',
  'updated_at',
];

async function testColumn(column) {
  const { data, error } = await supabase.from('waitlist').select(column).limit(1).maybeSingle();
  if (error) {
    return { column, ok: false, error: error.message };
  }
  return { column, ok: true, data: data || null };
}

async function run() {
  console.log('Checking waitlist columns...');
  for (const column of columns) {
    const result = await testColumn(column);
    console.log(`${result.column.padEnd(15)}: ${result.ok ? 'FOUND' : 'MISSING'}${result.ok ? '' : ' -> ' + result.error}`);
  }
}

run();
