import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ChevronLeft, Package, ShieldCheck, ArrowRight, MessageSquare, Phone, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';
import { supabase } from '../lib/supabase';
import { Product } from '../data/products';

export const ProductDetail = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [product, setProduct] = useState<Product | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        window.scrollTo(0, 0);
        const fetchProduct = async () => {
            try {
                setIsLoading(true);
                const { data, error } = await supabase
                    .from('products')
                    .select('*')
                    .eq('id', id)
                    .single();

                if (error) throw error;

                setProduct({
                    id: data.id,
                    name: data.name,
                    category: data.category,
                    packSize: data.pack_size,
                    description: data.description,
                    imageUrl: data.image_url,
                    productUrl: data.product_url
                });
            } catch (err) {
                console.error('Error fetching product:', err);
                setProduct(null);
            } finally {
                setIsLoading(false);
            }
        };

        if (id) fetchProduct();
    }, [id]);

    if (isLoading) {
        return (
            <div className="pt-40 pb-20 flex flex-col items-center justify-center min-h-[60vh]">
                <Loader2 className="w-12 h-12 text-brand-600 animate-spin mb-4" />
                <p className="text-slate-500 font-medium">Fetching product clinical data...</p>
            </div>
        );
    }

    if (!product) {
        return (
            <div className="pt-40 pb-20 text-center">
                <h1 className="text-2xl font-bold text-slate-900 mb-4">Product Not Found</h1>
                <p className="text-slate-600 mb-8">The product you are looking for does not exist or has been moved.</p>
                <Link to="/products" className="btn-primary">
                    Back to Catalogue
                </Link>
            </div>
        );
    }

    return (
        <div className="pt-32 pb-20 bg-slate-50 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <Link
                    to="/products"
                    className="inline-flex items-center gap-2 text-slate-600 hover:text-brand-600 font-medium transition-colors mb-8"
                >
                    <ChevronLeft size={20} />
                    Back to Catalogue
                </Link>

                <div className="bg-white rounded-3xl overflow-hidden shadow-xl border border-slate-100">
                    <div className="grid lg:grid-cols-2 gap-0">
                        {/* Image Section */}
                        <div className="bg-slate-100 flex items-center justify-center p-8 lg:p-12">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="relative w-full aspect-square rounded-2xl overflow-hidden shadow-2xl bg-white"
                            >
                                <img
                                    src={product.imageUrl}
                                    alt={product.name}
                                    className="w-full h-full object-contain p-8"
                                />
                            </motion.div>
                        </div>

                        {/* Content Section */}
                        <div className="p-8 lg:p-16 flex flex-col justify-center">
                            <div className="mb-6">
                                <span className="px-3 py-1 bg-brand-50 text-brand-700 text-xs font-bold uppercase tracking-wider rounded-full border border-brand-100">
                                    {product.category}
                                </span>
                            </div>

                            <h1 className="text-4xl font-bold text-slate-900 mb-4">{product.name}</h1>

                            {product.packSize && (
                                <div className="flex items-center gap-3 text-slate-600 mb-8">
                                    <Package size={20} className="text-brand-600" />
                                    <span className="font-semibold">{product.packSize}</span>
                                </div>
                            )}

                            <div className="prose prose-slate max-w-none mb-10">
                                <h3 className="text-lg font-bold text-slate-900 mb-3">Product Description</h3>
                                <p className="text-slate-700 leading-relaxed text-lg">
                                    {product.description}
                                </p>
                            </div>

                            <div className="grid sm:grid-cols-2 gap-4 pt-10 border-t border-slate-100">
                                <button
                                    onClick={() => navigate('/contact')}
                                    className="btn-primary flex items-center justify-center gap-2 py-4 shadow-lg shadow-brand-200"
                                >
                                    Request Pricing <ArrowRight size={18} />
                                </button>
                                <div className="flex gap-2">
                                    <a
                                        href={`https://wa.me/2348034229494?text=Hello, I am interested in ${product.name}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex-1 bg-green-500 text-white rounded-xl flex items-center justify-center hover:bg-green-600 transition-colors shadow-lg shadow-green-200"
                                        title="Chat on WhatsApp"
                                    >
                                        <MessageSquare size={20} />
                                    </a>
                                    <a
                                        href="tel:+2348034229494"
                                        className="flex-1 bg-slate-900 text-white rounded-xl flex items-center justify-center hover:bg-slate-800 transition-colors shadow-lg shadow-slate-200"
                                        title="Call Us"
                                    >
                                        <Phone size={20} />
                                    </a>
                                </div>
                            </div>

                            <div className="mt-12 p-6 bg-brand-50 rounded-2xl border border-brand-100 flex items-start gap-4">
                                <ShieldCheck className="text-brand-600 shrink-0" size={24} />
                                <div>
                                    <h4 className="font-bold text-brand-900 mb-1">Quality Guaranteed</h4>
                                    <p className="text-sm text-brand-700">All our products are NAFDAC registered and sourced from certified manufacturers.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
