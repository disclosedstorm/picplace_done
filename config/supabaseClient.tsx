import { createClient } from '@supabase/supabase-js'
import AsyncStorage from '@react-native-async-storage/async-storage'


const supabaseUrl = 'https://pfrmpsnrqllgrakgoxte.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBmcm1wc25ycWxsZ3Jha2dveHRlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MTM4ODg4MjIsImV4cCI6MjAyOTQ2NDgyMn0.U6S414RBzU4Z8KFxml_Lpkc1uCEiBaXp1VNm6S6nI0Q';

export const supabase = createClient(supabaseUrl, supabaseKey, {
    auth: {
      storage: AsyncStorage,
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: false,
    }
}
);