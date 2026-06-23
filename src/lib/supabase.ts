import { createClient } from '@supabase/supabase-js';

// TELsTP Telemedicine Hub — Supabase Client
// Project: telstp-unity (Omnicognitor backend)
// Migrated from previous Famous Supabase project to user-owned Supabase account
const supabaseUrl = 'https://dbrxrhjveezxtfwvialj.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRicnhyaGp2ZWV6eHRmd3ZpYWxqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQxOTE3NTIsImV4cCI6MjA4OTc2Nzc1Mn0.rMOeeYR_2pHCypYm4gISqHkeV7ZxW8_ReTQC12uBWjMD';

const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
  realtime: {
    params: { eventsPerSecond: 10 }
  }
});

export { supabase };
export const SUPABASE_URL = supabaseUrl;
export const SUPABASE_ANON_KEY = supabaseKey;
