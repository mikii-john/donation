import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

// Check if a real Supabase project URL is configured
export const isConfiguredSupabase = Boolean(
  supabaseUrl &&
  supabaseUrl.startsWith('https://') &&
  !supabaseUrl.includes('demo-adama-csr') &&
  !supabaseUrl.includes('example.com')
);

const fallbackUrl = 'https://placeholder-adama-csr.supabase.co';
const fallbackKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.demo-key';

export const supabase = createClient(
  isConfiguredSupabase ? supabaseUrl : fallbackUrl,
  isConfiguredSupabase ? supabaseAnonKey : fallbackKey
);

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';
