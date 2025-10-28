import 'react-native-url-polyfill/auto';
import 'react-native-get-random-values';
import { createClient } from '@supabase/supabase-js';
import AsyncStorage from '@react-native-async-storage/async-storage';
const SUPABASE_URL = 'https://xmsprovpavpaipwhnpvk.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inhtc3Byb3ZwYXZwYWlwd2hucHZrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg2MDU5NzgsImV4cCI6MjA3NDE4MTk3OH0.xMUSc983FFc7XYMaa_-ZkzUx6R5J_jzKB5rUdNT4cJY';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: {
        storage: AsyncStorage,
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: false
    }
});
