import { createClient } from '@supabase/supabase-js';
import { products } from '../src/data/products.ts';
import dotenv from 'dotenv';

// Load .env
dotenv.config();

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
    console.error('Missing Supabase credentials in .env');
    process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function migrate() {
    console.log('🚀 Starting migration to Supabase...');

    const mappedProducts = products.map(p => ({
        id: p.id,
        name: p.name,
        category: p.category,
        pack_size: p.packSize || null,
        description: p.description,
        image_url: p.imageUrl,
        product_url: p.productUrl
    }));

    const { error } = await supabase
        .from('products')
        .upsert(mappedProducts, { onConflict: 'id' });

    if (error) {
        console.error('❌ Migration failed:', error.message);
        if (error.message.includes('relation "products" does not exist')) {
            console.log('👉 Tip: Ensure you have run the SQL schema in your Supabase SQL Editor first!');
        }
    } else {
        console.log(`✅ Success! Migrated ${mappedProducts.length} products to Supabase.`);
    }
}

migrate();
