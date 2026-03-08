import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, Filter, ChevronRight, Package, FileText, X, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { supabase } from '../lib/supabase';
import { Product } from '../data/products';

const CATEGORIES = ['MULTI-VITAMIN', 'PHARMACEUTICAL', 'VETERINARY'];
export const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('cat') || 'All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [dbProducts, setDbProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setIsLoading(true);
        const { data, error: fetchError } = await supabase
          .from('products')
          .select('*')
          .order('name');

        if (fetchError) throw fetchError;

        // Map column names if they differ from the local interface
        const mappedProducts = data.map((p: any) => ({
          id: p.id,
          name: p.name,
          category: p.category,
          packSize: p.pack_size,
          description: p.description,
          imageUrl: p.image_url,
          productUrl: p.product_url
        }));

        setDbProducts(mappedProducts);
      } catch (err: any) {
        console.error('Error fetching products:', err.message);
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    return dbProducts.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory, dbProducts]);

  const handleRequestPricing = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleCatalogueRequest = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const email = (e.currentTarget.elements.namedItem('email') as HTMLInputElement).value;

    try {
      const { error } = await supabase.from('inquiries').insert([{
        name: 'Catalogue Request',
        email: email,
        subject: 'Catalogue Request',
        message: 'User requested the full 2024 product catalogue.',
        type: 'catalogue_request'
      }]);

      if (error) throw error;

      alert('Catalogue request submitted! We will email you the guide shortly.');
      e.currentTarget.reset();
    } catch (err) {
      console.error('Catalogue request error:', err);
      alert('Failed to submit request. Please try again.');
    }
  };

  return (
    <div className="pt-32 pb-20 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-brand-950 mb-4">Product Catalogue</h1>
          <p className="text-slate-700">Browse our extensive range of high-quality pharmaceutical products.</p>
        </div>

        {/* Search and Filter Bar */}
        <div className="flex flex-col lg:flex-row gap-6 mb-12">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input
              type="text"
              placeholder="Search by product name or description..."
              aria-label="Search products"
              className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-xl shadow-sm focus:ring-2 focus:ring-brand-500 outline-none transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-3 overflow-x-auto pb-2 lg:pb-0 no-scrollbar">
            <button
              onClick={() => setSelectedCategory('All')}
              className={`px-6 py-3 rounded-xl font-medium whitespace-nowrap transition-all ${selectedCategory === 'All'
                ? 'bg-brand-600 text-white shadow-lg shadow-brand-200/50'
                : 'bg-white text-slate-600 border border-slate-200 hover:border-brand-300'
                }`}
            >
              All Products
            </button>
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-6 py-3 rounded-xl font-medium whitespace-nowrap transition-all ${selectedCategory === cat
                  ? 'bg-brand-600 text-white shadow-lg shadow-brand-200'
                  : 'bg-white text-slate-600 border border-slate-200 hover:border-brand-300'
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20 bg-white rounded-3xl border border-slate-100 shadow-sm">
            <Loader2 className="w-12 h-12 text-brand-600 animate-spin mb-4" />
            <p className="text-slate-500 font-medium">Loading premium catalogue...</p>
          </div>
        ) : error ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-red-100 shadow-sm">
            <Package size={48} className="mx-auto text-red-300 mb-4" />
            <h3 className="text-xl font-bold text-slate-900 mb-2">Connection Error</h3>
            <p className="text-slate-500 mb-6">We couldn't reach the product database. Please try again later.</p>
            <button
              onClick={() => window.location.reload()}
              className="btn-secondary py-2 px-6"
            >
              Retry Connection
            </button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <motion.div
                layout
                key={product.id}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all group"
              >
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-brand-700 text-[10px] font-bold uppercase tracking-wider rounded-full border border-brand-100">
                      {product.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-slate-900">{product.name}</h3>
                    {product.packSize && (
                      <span className="text-xs font-medium text-slate-500">{product.packSize}</span>
                    )}
                  </div>
                  <p className="text-slate-700 text-sm mb-6 line-clamp-2">{product.description}</p>
                  <div className="flex items-center justify-between pt-6 border-t border-slate-100">
                    <Link
                      to={`/product/${product.id}`}
                      className="text-brand-600 hover:text-brand-700 text-sm font-bold transition-colors"
                    >
                      View Details
                    </Link>
                    <button
                      onClick={() => handleRequestPricing(product)}
                      className="btn-primary py-2 px-4 text-xs"
                    >
                      Request Pricing
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {!isLoading && !error && filteredProducts.length === 0 && (
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-300">
            <Package size={48} className="mx-auto text-slate-300 mb-4" />
            <h3 className="text-xl font-bold text-slate-900 mb-2">No products found</h3>
            <p className="text-slate-500">Try adjusting your search or filter to find what you're looking for.</p>
          </div>
        )}

        {/* Request Catalogue Section */}
        <div className="mt-20 bg-brand-50 rounded-3xl p-8 lg:p-12 flex flex-col lg:flex-row items-center gap-12 border border-brand-100">
          <div className="flex-1">
            <div className="w-12 h-12 bg-brand-600 rounded-xl flex items-center justify-center text-white mb-6">
              <FileText size={24} />
            </div>
            <h2 className="text-3xl font-bold text-brand-950 mb-4">Want our full catalogue?</h2>
            <p className="text-slate-600 text-lg mb-8">Download our comprehensive 2024 product guide featuring over 500 pharmaceutical items, therapeutic details, and distribution terms.</p>
            <form onSubmit={handleCatalogueRequest} className="flex flex-col sm:flex-row gap-4">
              <input
                name="email"
                type="email"
                placeholder="Enter your professional email"
                aria-label="Professional email for catalogue request"
                className="flex-1 px-6 py-4 bg-white border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-brand-500"
                required
              />
              <button type="submit" className="btn-primary py-4 px-8">
                Request Catalogue
              </button>
            </form>
          </div>
          <div className="lg:w-1/3 hidden lg:block">
            <div className="relative">
              <div className="absolute inset-0 bg-brand-200 blur-3xl opacity-30 rounded-full"></div>
              <img
                src="/logo.jpg"
                alt="St. Mama Logo"
                className="relative z-10 rounded-2xl shadow-2xl rotate-3 bg-white p-8 w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Pricing Request Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden"
            >
              <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                <h3 className="text-xl font-bold text-slate-900">Request Pricing</h3>
                <button onClick={() => setIsModalOpen(false)} aria-label="Close modal" className="p-2 hover:bg-slate-100 rounded-full transition-colors focus:ring-2 focus:ring-slate-200 outline-none">
                  <X size={20} />
                </button>
              </div>
              <div className="p-6">
                {selectedProduct && (
                  <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl mb-6 border border-slate-100">
                    <img src={selectedProduct.imageUrl} alt="" className="w-16 h-16 rounded-lg object-cover" />
                    <div>
                      <div className="font-bold text-slate-900">{selectedProduct.name}</div>
                      <div className="text-xs text-slate-500">{selectedProduct.category}{selectedProduct.packSize ? ` • ${selectedProduct.packSize}` : ''}</div>
                    </div>
                  </div>
                )}
                <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert('Request sent successfully!'); setIsModalOpen(false); }}>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-500 uppercase">Full Name</label>
                      <input type="text" className="input-field" required />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-500 uppercase">Organization</label>
                      <input type="text" className="input-field" required />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase">Email Address</label>
                    <input type="email" className="input-field" required />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase">Quantity Needed</label>
                    <input type="text" placeholder="e.g. 100 Cartons" className="input-field" required />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase">Additional Notes</label>
                    <textarea className="input-field min-h-[100px]" placeholder="Any specific requirements..."></textarea>
                  </div>
                  <button type="submit" className="btn-primary w-full py-4 mt-4">
                    Submit Pricing Request
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
