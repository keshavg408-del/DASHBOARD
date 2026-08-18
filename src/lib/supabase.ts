import { createClient, SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://hokfyzfnurrgjihpwcih.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imhva2Z5emZudXJyZ2ppaHB3Y2loIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODYwMjU2MTAsImV4cCI6MjEwMTYwMTYxMH0.oQ7h05Kg4JI_tHXJuaLbq-0mvG_EbNlof4Pz1__63GU';

let client: SupabaseClient;

try {
  client = createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
    }
  });
} catch (e) {
  console.warn('Supabase initialization fallback client mode:', e);
  client = createClient('https://hokfyzfnurrgjihpwcih.supabase.co', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imhva2Z5emZudXJyZ2ppaHB3Y2loIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODYwMjU2MTAsImV4cCI6MjEwMTYwMTYxMH0.oQ7h05Kg4JI_tHXJuaLbq-0mvG_EbNlof4Pz1__63GU');
}

export const supabase = client;

export const SUPABASE_CONFIG = {
  url: supabaseUrl,
  projectId: 'hokfyzfnurrgjihpwcih',
};
