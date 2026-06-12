import { createClient } from "@supabase/supabase-js";

const supabaseUrl =
  process.env.NEXT_PUBLIC_SUPABASE_URL ??
  "https://jbpeoveltjtlhkjxteyy.supabase.co";

const supabaseAnonKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJIUzI1NiIsInJlZiI6ImpicGVvdmVsdGp0bGhranh0ZXl5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODEyNzU2MjEsImV4cCI6MjA5Njg1MTYyMX0.EcstVMHfHIYz54UPnwSEYY0DlG74eh0X53wuaOMZVnA";

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    detectSessionInUrl: true,
    persistSession: true
  }
});
