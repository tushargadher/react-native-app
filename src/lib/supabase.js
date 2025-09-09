import 'react-native-url-polyfill/auto';
import 'react-native-get-random-values';
import { createClient } from '@supabase/supabase-js';
import AsyncStorage from '@react-native-async-storage/async-storage';
const SUPABASE_URL = 'https://qtpuabfcdyyotvglluwm.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InF0cHVhYmZjZHl5b3R2Z2xsdXdtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTYzNjE3NTAsImV4cCI6MjA3MTkzNzc1MH0.qMrdcBxsrsiD2X4VEhg-__mOXwNUmZ2nBlYhJ7ann0s';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: {
        storage: AsyncStorage,
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: false
    }
});
