import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config();

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY;

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function check() {
    console.log('🔍 Checking Supabase connection...');
    console.log('URL:', supabaseUrl);

    const { data, error, count } = await supabase
        .from('products')
        .select('*', { count: 'exact' });

    if (error) {
        console.error('❌ Query Error:', error.message);
        console.error('Details:', error.details);
        console.error('Hint:', error.hint);
    } else {
        console.log('✅ Connection successful!');
        console.log(`📊 Number of products found: ${data.length}`);
        if (data.length > 0) {
            console.log('📝 First product sample:', data[0].name);
        } else {
            console.log('⚠️ Table is empty or RLS is blocking access.');
        }
    }
}

check();
