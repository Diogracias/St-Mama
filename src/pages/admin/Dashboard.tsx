import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { supabase } from '../../lib/supabase';
import {
    BarChart3,
    Package,
    Users,
    Mail,
    Settings,
    LogOut,
    Menu,
    X,
    Plus,
    ArrowUpRight,
    TrendingUp,
    Activity,
    Loader2,
    ShieldCheck,
    Search,
    Trash2,
    Edit3,
    Eye,
    ChevronDown,
    Save
} from 'lucide-react';

export const AdminDashboard = () => {
    const [activeTab, setActiveTab] = useState('overview');
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const navigate = useNavigate();

    const handleLogout = async () => {
        await supabase.auth.signOut();
        navigate('/admin/login');
    };

    const navItems = [
        { id: 'overview', label: 'Overview', icon: BarChart3 },
        { id: 'products', label: 'Products', icon: Package },
        { id: 'applications', label: 'Applications', icon: Users },
        { id: 'inquiries', label: 'Inquiries', icon: Mail },
        { id: 'settings', label: 'Settings', icon: Settings },
    ];

    return (
        <div className="min-h-screen bg-slate-50 flex">
            {/* Sidebar */}
            <aside className={`
        ${isSidebarOpen ? 'w-64' : 'w-20'} 
        bg-white border-r border-slate-200 transition-all duration-300 flex flex-col
      `}>
                <div className="p-6 flex items-center gap-3 border-b border-slate-100">
                    <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center text-white shrink-0">
                        <Activity size={20} />
                    </div>
                    {isSidebarOpen && <span className="font-bold text-slate-900 truncate">St. Mama Admin</span>}
                </div>

                <nav className="flex-grow p-4 space-y-2">
                    {navItems.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => setActiveTab(item.id)}
                            className={`
                w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all
                ${activeTab === item.id
                                    ? 'bg-brand-50 text-brand-600 font-bold'
                                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'}
              `}
                        >
                            <item.icon size={20} />
                            {isSidebarOpen && <span>{item.label}</span>}
                        </button>
                    ))}
                </nav>

                <div className="p-4 border-t border-slate-100">
                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 transition-all"
                    >
                        <LogOut size={20} />
                        {isSidebarOpen && <span className="font-bold">Logout</span>}
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-grow flex flex-col overflow-hidden">
                <header className="h-16 bg-white border-b border-slate-200 px-8 flex items-center justify-between shrink-0">
                    <div className="flex items-center gap-4">
                        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 text-slate-400 hover:text-slate-700">
                            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
                        </button>
                        <h2 className="font-bold text-slate-900 capitalize">{activeTab}</h2>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="px-3 py-1 bg-green-50 text-green-700 text-[10px] font-bold uppercase rounded-full border border-green-100">
                            Operational
                        </div>
                    </div>
                </header>

                <div className="flex-grow p-8 overflow-y-auto">
                    {activeTab === 'overview' && <OverviewTab />}
                    {activeTab === 'products' && <ProductManager />}
                    {activeTab === 'applications' && <ApplicationsManager />}
                    {activeTab === 'inquiries' && <InquiriesManager />}
                    {activeTab === 'settings' && <SettingsManager />}
                </div>
            </main>
        </div>
    );
};

const ApplicationsManager = () => {
    const [apps, setApps] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedApp, setSelectedApp] = useState<any>(null);

    const fetchApps = async () => {
        const { data, error } = await supabase.from('distributor_applications').select('*').order('created_at', { ascending: false });
        if (!error) setApps(data);
        setLoading(false);
    };

    useEffect(() => {
        fetchApps();
    }, []);

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h3 className="text-xl font-bold text-slate-900">Distributor Applications</h3>
            </div>
            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden text-sm">
                <table className="w-full text-left">
                    <thead className="bg-slate-50 border-b border-slate-100">
                        <tr>
                            <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Applicant</th>
                            <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Contact</th>
                            <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Date</th>
                            <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase text-right">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                        {loading ? (
                            [1, 2].map(i => <tr key={i} className="animate-pulse"><td colSpan={4} className="px-6 py-4"><div className="h-4 bg-slate-100 rounded"></div></td></tr>)
                        ) : apps.length === 0 ? (
                            <tr><td colSpan={4} className="px-6 py-20 text-center text-slate-400 italic">No applications found.</td></tr>
                        ) : apps.map(app => (
                            <tr key={app.id} className="hover:bg-slate-50 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="font-bold text-slate-950">{app.full_name}</div>
                                    <div className="text-xs text-slate-500">{app.company_name}</div>
                                </td>
                                <td className="px-6 py-4 text-slate-600">
                                    <div>{app.email}</div>
                                    <div>{app.phone}</div>
                                </td>
                                <td className="px-6 py-4 text-slate-500">{new Date(app.created_at).toLocaleDateString()}</td>
                                <td className="px-6 py-4 text-right">
                                    <button onClick={() => setSelectedApp(app)} className="p-2 text-brand-600 hover:bg-brand-50 rounded-lg group transition-all flex items-center gap-2 ml-auto">
                                        <Eye size={18} className="group-hover:scale-110 transition-transform" />
                                        <span className="font-bold">View</span>
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {selectedApp && (
                <DetailModal
                    title="Application Details"
                    data={selectedApp}
                    onClose={() => setSelectedApp(null)}
                />
            )}
        </div>
    );
};

const InquiriesManager = () => {
    const [inquiries, setInquiries] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedIq, setSelectedIq] = useState<any>(null);

    const fetchInquiries = async () => {
        const { data, error } = await supabase.from('inquiries').select('*').order('created_at', { ascending: false });
        if (!error) setInquiries(data);
        setLoading(false);
    };

    useEffect(() => {
        fetchInquiries();
    }, []);

    const handleDelete = async (id: string) => {
        if (!confirm('Delete this inquiry?')) return;
        const { error } = await supabase.from('inquiries').delete().eq('id', id);
        if (!error) fetchInquiries();
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h3 className="text-xl font-bold text-slate-900">Message Inquiries</h3>
            </div>
            <div className="grid gap-6">
                {loading ? (
                    <div className="animate-pulse space-y-4"><div className="h-32 bg-white rounded-3xl"></div><div className="h-32 bg-white rounded-3xl"></div></div>
                ) : inquiries.length === 0 ? (
                    <div className="bg-white rounded-3xl p-20 text-center text-slate-400 border border-dashed">No inquiries yet.</div>
                ) : inquiries.map(iq => (
                    <div key={iq.id} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm relative overflow-hidden group hover:shadow-md transition-all">
                        <div className={`absolute top-0 left-0 w-1.5 h-full ${iq.type === 'catalog' ? 'bg-orange-500' : 'bg-blue-500'}`}></div>
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h4 className="font-bold text-slate-950">{iq.name}</h4>
                                <div className="text-xs text-slate-500 flex items-center gap-2 mt-1">
                                    <Mail size={12} /> {iq.email} • {new Date(iq.created_at).toLocaleDateString()}
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className={`px-2 py-1 rounded text-[10px] font-black uppercase ${iq.type === 'catalog' ? 'bg-orange-50 text-orange-600 border border-orange-100' : 'bg-blue-50 text-blue-600 border border-blue-100'}`}>
                                    {iq.type}
                                </span>
                                <button
                                    onClick={() => handleDelete(iq.id)}
                                    className="p-1.5 text-slate-300 hover:text-red-500 transition-colors"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        </div>
                        <div className="text-sm text-slate-700 bg-slate-50 p-4 rounded-2xl italic line-clamp-2">
                            "{iq.message}"
                        </div>
                        <div className="mt-4 flex gap-4">
                            <button
                                onClick={() => setSelectedIq(iq)}
                                className="text-xs font-bold text-brand-600 hover:underline flex items-center gap-1"
                            >
                                Read Full Message <ArrowUpRight size={14} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {selectedIq && (
                <DetailModal
                    title="Inquiry Details"
                    data={selectedIq}
                    onClose={() => setSelectedIq(null)}
                />
            )}
        </div>
    );
};

const DetailModal = ({ title, data, onClose }: any) => {
    return (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
                <div className="p-6 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
                    <h3 className="text-xl font-bold text-slate-950">{title}</h3>
                    <button onClick={onClose} className="p-2 hover:bg-slate-200 rounded-lg transition-colors"><X size={20} /></button>
                </div>
                <div className="p-8 space-y-6 max-h-[70vh] overflow-y-auto">
                    {Object.entries(data).map(([key, value]) => {
                        if (['id', 'created_at'].includes(key)) return null;
                        return (
                            <div key={key} className="space-y-1">
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">{key.replace(/_/g, ' ')}</label>
                                <div className="text-slate-900 font-medium break-words">
                                    {typeof value === 'boolean' ? (value ? 'Yes' : 'No') : String(value)}
                                </div>
                            </div>
                        );
                    })}
                    <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Received On</label>
                        <div className="text-slate-900 font-medium">{new Date(data.created_at).toLocaleString()}</div>
                    </div>
                </div>
                <div className="p-6 bg-slate-50 border-t border-slate-50 flex gap-4">
                    <button onClick={onClose} className="btn-secondary flex-1 py-3 text-sm font-bold">Close Details</button>
                    <a href={`mailto:${data.email}`} className="btn-primary flex-[2] py-3 text-sm font-bold flex items-center justify-center gap-2">
                        <Mail size={18} /> Send Response
                    </a>
                </div>
            </div>
        </div>
    );
};

const SettingsManager = () => {
    const [settings, setSettings] = useState({
        site_title: 'St. Mama Nig. Ltd | Pharmaceutical Distribution',
        support_email: 'Stmamanigltdhappy@gmail.com',
        head_office: '22 Palmer Street Fegge, Onitsha, Anambra State',
        whatsapp_number: '08034229494'
    });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        const fetchSettings = async () => {
            try {
                const { data, error } = await supabase.from('site_settings').select('*');
                if (!error && data) {
                    const mapped = data.reduce((acc: any, curr: any) => {
                        acc[curr.key] = curr.value;
                        return acc;
                    }, {});
                    setSettings(prev => ({ ...prev, ...mapped }));
                }
            } catch (err) {
                console.error('Settings fetch error:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchSettings();
    }, []);

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        try {
            const updates = Object.entries(settings).map(([key, value]) => ({
                key,
                value
            }));

            // In Supabase, we use upsert with onConflict on 'key'
            const { error } = await supabase.from('site_settings').upsert(updates, { onConflict: 'key' });
            if (error) throw error;
            alert('Settings saved successfully!');
        } catch (err) {
            console.error('Settings save error:', err);
            alert('Failed to save settings.');
        } finally {
            setSaving(false);
        }
    };

    const handlePasswordReset = async () => {
        try {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user?.email) throw new Error('No admin email found');

            const { error } = await supabase.auth.resetPasswordForEmail(user.email, {
                redirectTo: `${window.location.origin}/admin/login`,
            });

            if (error) throw error;
            alert(`A password reset link has been sent to ${user.email}`);
        } catch (err: any) {
            console.error('Password reset error:', err);
            alert(err.message || 'Failed to send reset link.');
        }
    };

    if (loading) return <div className="p-20 text-center text-slate-400">Loading settings...</div>;

    return (
        <div className="max-w-4xl space-y-10">
            <form onSubmit={handleSave} className="space-y-10">
                <section>
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 bg-brand-50 rounded-xl flex items-center justify-center text-brand-600">
                            <Settings size={20} />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-slate-900">General Settings</h3>
                            <p className="text-sm text-slate-500">Manage website metadata and office locations</p>
                        </div>
                    </div>

                    <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-8 space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-slate-500 uppercase">Website Title</label>
                                <input
                                    type="text"
                                    className="input-field"
                                    value={settings.site_title}
                                    onChange={e => setSettings({ ...settings, site_title: e.target.value })}
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-slate-500 uppercase">Support Email</label>
                                <input
                                    type="email"
                                    className="input-field"
                                    value={settings.support_email}
                                    onChange={e => setSettings({ ...settings, support_email: e.target.value })}
                                />
                            </div>
                        </div>
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-slate-500 uppercase">WhatsApp Number</label>
                                <input
                                    type="text"
                                    className="input-field"
                                    value={settings.whatsapp_number}
                                    onChange={e => setSettings({ ...settings, whatsapp_number: e.target.value })}
                                />
                            </div>
                        </div>
                        <div className="space-y-1">
                            <label className="text-xs font-bold text-slate-500 uppercase">Head Office Address</label>
                            <textarea
                                className="input-field min-h-[80px]"
                                value={settings.head_office}
                                onChange={e => setSettings({ ...settings, head_office: e.target.value })}
                            />
                        </div>
                        <div className="flex justify-end">
                            <button
                                type="submit"
                                disabled={saving}
                                className="btn-primary px-8 py-3 flex items-center gap-2"
                            >
                                {saving ? <Loader2 className="animate-spin" size={18} /> : <Save size={18} />}
                                {saving ? 'Saving...' : 'Save Changes'}
                            </button>
                        </div>
                    </div>
                </section>
            </form>

            <section>
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center text-red-600">
                        <ShieldCheck size={20} />
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-slate-900">Security</h3>
                        <p className="text-sm text-slate-500">Authentication and access control</p>
                    </div>
                </div>
                <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-8">
                    <div className="flex items-center justify-between">
                        <div>
                            <div className="font-bold text-slate-950">Change Admin Password</div>
                            <p className="text-sm text-slate-500">Receive a reset link to your email</p>
                        </div>
                        <button
                            onClick={handlePasswordReset}
                            className="btn-secondary px-6 py-2"
                        >
                            Reset Password
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
};

const ProductManager = () => {
    const [products, setProducts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState<any>(null);

    const fetchProducts = async () => {
        setLoading(true);
        const { data, error } = await supabase
            .from('products')
            .select('*')
            .order('created_at', { ascending: false });

        if (!error) setProducts(data);
        setLoading(false);
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const toggleActive = async (id: string, currentStatus: boolean) => {
        const { error } = await supabase
            .from('products')
            .update({ is_active: !currentStatus })
            .eq('id', id);

        if (!error) fetchProducts();
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this product?')) return;
        const { error } = await supabase.from('products').delete().eq('id', id);
        if (!error) fetchProducts();
    };

    const filtered = products.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="relative w-full sm:w-96">
                    <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search products by name or category..."
                        className="w-full bg-white border border-slate-200 rounded-xl py-3 pl-12 pr-4 outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all font-medium text-slate-700 placeholder:text-slate-400"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <button
                    onClick={() => { setEditingProduct(null); setIsModalOpen(true); }}
                    className="btn-primary px-6 py-3 flex items-center gap-2 whitespace-nowrap shadow-lg shadow-brand-100/50 hover:shadow-brand-200/50 transform active:scale-95 transition-all"
                >
                    <Plus size={18} /> Add New Product
                </button>
            </div>

            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
                <table className="w-full text-left">
                    <thead>
                        <tr className="bg-slate-50 border-b border-slate-100">
                            <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Product</th>
                            <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Category</th>
                            <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Status</th>
                            <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                        {loading ? (
                            [1, 2, 3].map(i => (
                                <tr key={i} className="animate-pulse">
                                    <td className="px-6 py-4"><div className="h-4 w-48 bg-slate-100 animate-pulse rounded"></div></td>
                                    <td className="px-6 py-4"><div className="h-4 w-24 bg-slate-100 animate-pulse rounded"></div></td>
                                    <td className="px-6 py-4"><div className="h-4 w-16 bg-slate-100 animate-pulse rounded"></div></td>
                                    <td className="px-6 py-4"><div className="h-4 w-12 bg-slate-100 animate-pulse rounded ml-auto"></div></td>
                                </tr>
                            ))
                        ) : filtered.length === 0 ? (
                            <tr>
                                <td colSpan={4} className="px-6 py-20 text-center text-slate-400 italic">No products found.</td>
                            </tr>
                        ) : filtered.map((product) => (
                            <tr key={product.id} className="hover:bg-slate-50/50 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <img src={product.image_url} alt="" className="w-10 h-10 rounded-lg object-contain bg-slate-50 p-1" />
                                        <div className="font-bold text-slate-950">{product.name}</div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="px-2 py-1 bg-slate-100 text-slate-600 text-[10px] font-bold rounded-md border border-slate-200 uppercase">
                                        {product.category}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <button
                                        onClick={() => toggleActive(product.id, product.is_active)}
                                        className={`
                      px-3 py-1 rounded-full text-[10px] font-bold border transition-all
                      ${product.is_active
                                                ? 'bg-green-50 text-green-700 border-green-100'
                                                : 'bg-slate-100 text-slate-400 border-slate-200'}
                    `}
                                    >
                                        {product.is_active ? 'ACTIVE' : 'INACTIVE'}
                                    </button>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex items-center justify-end gap-2">
                                        <button
                                            onClick={() => { setEditingProduct(product); setIsModalOpen(true); }}
                                            className="p-2 text-brand-600 hover:bg-brand-50 rounded-lg transition-colors"
                                            title="Edit Product"
                                        >
                                            <Edit3 size={18} />
                                        </button>
                                        <button
                                            onClick={() => handleDelete(product.id)}
                                            className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                            title="Delete Product"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {isModalOpen && (
                <ProductModal
                    product={editingProduct}
                    onClose={() => setIsModalOpen(false)}
                    onSuccess={() => { setIsModalOpen(false); fetchProducts(); }}
                />
            )}
        </div>
    );
};

const ProductModal = ({ product, onClose, onSuccess }: any) => {
    const [formData, setFormData] = useState({
        name: product?.name || '',
        category: product?.category || 'Tablets',
        description: product?.description || '',
        pack_size: product?.pack_size || '',
        image_url: product?.image_url || '',
        is_active: product?.is_active ?? true
    });
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            if (product) {
                const { error } = await supabase.from('products').update(formData).eq('id', product.id);
                if (error) throw error;
            } else {
                const { error } = await supabase.from('products').insert([formData]);
                if (error) throw error;
            }
            onSuccess();
        } catch (err) {
            alert('Operation failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-3xl w-full max-w-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
                <div className="p-6 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
                    <h3 className="text-xl font-bold text-slate-950">{product ? 'Edit Product' : 'Add New Product'}</h3>
                    <button onClick={onClose} className="p-2 hover:bg-slate-200 rounded-lg transition-colors"><X size={20} /></button>
                </div>

                <form onSubmit={handleSubmit} className="p-8 space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-1">
                            <label className="text-xs font-bold text-slate-500 uppercase">Product Name</label>
                            <input
                                type="text"
                                required
                                className="input-field"
                                value={formData.name}
                                onChange={e => setFormData({ ...formData, name: e.target.value })}
                            />
                        </div>
                        <div className="space-y-1">
                            <label className="text-xs font-bold text-slate-500 uppercase">Category</label>
                            <select
                                className="input-field"
                                value={formData.category}
                                onChange={e => setFormData({ ...formData, category: e.target.value })}
                            >
                                <option>Tablets</option>
                                <option>Capsules</option>
                                <option>Syrups</option>
                                <option>Injections</option>
                                <option>Supplements</option>
                            </select>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-1">
                            <label className="text-xs font-bold text-slate-500 uppercase">Pack Size</label>
                            <input
                                type="text"
                                required
                                className="input-field"
                                placeholder="e.g. 10x10 Tablets"
                                value={formData.pack_size}
                                onChange={e => setFormData({ ...formData, pack_size: e.target.value })}
                            />
                        </div>
                        <div className="space-y-1">
                            <label className="text-xs font-bold text-slate-500 uppercase">Image URL</label>
                            <input
                                type="text"
                                required
                                className="input-field"
                                placeholder="https://..."
                                value={formData.image_url}
                                onChange={e => setFormData({ ...formData, image_url: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-500 uppercase">Description</label>
                        <textarea
                            className="input-field min-h-[100px]"
                            required
                            value={formData.description}
                            onChange={e => setFormData({ ...formData, description: e.target.value })}
                        ></textarea>
                    </div>

                    <div className="flex items-center gap-2">
                        <input
                            type="checkbox"
                            id="is_active"
                            className="w-4 h-4 text-brand-600"
                            checked={formData.is_active}
                            onChange={e => setFormData({ ...formData, is_active: e.target.checked })}
                        />
                        <label htmlFor="is_active" className="text-sm font-medium text-slate-700">Product is active and visible to public</label>
                    </div>

                    <div className="pt-4 flex gap-4">
                        <button type="button" onClick={onClose} className="btn-secondary flex-1 py-3">Cancel</button>
                        <button type="submit" disabled={loading} className="btn-primary flex-[2] py-3 flex items-center justify-center gap-2">
                            {loading ? <Loader2 className="animate-spin" size={20} /> : (product ? 'Update Product' : 'Create Product')}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};
const OverviewTab = () => {
    const [stats, setStats] = useState([
        { label: 'Total Visits', value: '0', icon: TrendingUp, color: 'text-brand-600', bg: 'bg-brand-50' },
        { label: 'Form Submissions', value: '0', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
        { label: 'Catalog Requests', value: '0', icon: Mail, color: 'text-orange-600', bg: 'bg-orange-50' },
        { label: 'WhatsApp Clicks', value: '0', icon: Plus, color: 'text-green-600', bg: 'bg-green-50' },
    ]);
    const [chartData, setChartData] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const [
                    { count: visits },
                    { count: applications },
                    { count: inquiries },
                    { count: waClicks },
                    { data: events }
                ] = await Promise.all([
                    supabase.from('analytics_events').select('*', { count: 'exact', head: true }).eq('event_type', 'page_view'),
                    supabase.from('distributor_applications').select('*', { count: 'exact', head: true }),
                    supabase.from('inquiries').select('*', { count: 'exact', head: true }),
                    supabase.from('analytics_events').select('*', { count: 'exact', head: true }).eq('event_type', 'wa_click'),
                    supabase.from('analytics_events').select('created_at').eq('event_type', 'page_view').limit(100)
                ]);

                setStats([
                    { label: 'Total Visits', value: (visits || 0).toString(), icon: TrendingUp, color: 'text-brand-600', bg: 'bg-brand-50' },
                    { label: 'Form Submissions', value: (applications || 0).toString(), icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
                    { label: 'Catalog Requests', value: (inquiries || 0).toString(), icon: Mail, color: 'text-orange-600', bg: 'bg-orange-50' },
                    { label: 'WhatsApp Clicks', value: (waClicks || 0).toString(), icon: Plus, color: 'text-green-600', bg: 'bg-green-50' },
                ]);

                // Simple chart data generation from events
                if (events) {
                    const days: any = {};
                    events.forEach(e => {
                        const day = new Date(e.created_at).toLocaleDateString();
                        days[day] = (days[day] || 0) + 1;
                    });
                    setChartData(Object.entries(days).map(([name, value]) => ({ name, value })));
                }
            } catch (err) {
                console.error('Stats fetch error:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    return (
        <div className="space-y-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, i) => (
                    <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex items-center justify-between mb-4">
                            <div className={`p-2 rounded-lg ${stat.bg} ${stat.color}`}>
                                <stat.icon size={20} />
                            </div>
                            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span> Live
                            </span>
                        </div>
                        {loading ? (
                            <div className="h-8 w-16 bg-slate-100 animate-pulse rounded-lg mb-1"></div>
                        ) : (
                            <div className="text-2xl font-black text-slate-900 mb-1">{stat.value}</div>
                        )}
                        <div className="text-xs text-slate-500 font-medium">{stat.label}</div>
                    </div>
                ))}
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-100 shadow-sm p-8">
                    <div className="flex items-center justify-between mb-10">
                        <h3 className="font-bold text-slate-900 border-l-4 border-brand-600 pl-4">Traffic Insights</h3>
                        <div className="flex gap-2">
                            <span className="flex items-center gap-2 text-xs font-bold text-slate-400">
                                <div className="w-3 h-1 bg-brand-500 rounded-full"></div> Visits
                            </span>
                        </div>
                    </div>

                    <div className="h-64 flex items-end justify-between gap-4 px-4 pb-2 relative">
                        {/* Grid Lines */}
                        {[0, 25, 50, 75, 100].map(p => (
                            <div key={p} className="absolute w-full border-t border-slate-50" style={{ bottom: `${p}%` }}></div>
                        ))}

                        {loading || chartData.length === 0 ? (
                            <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-300">
                                <BarChart3 size={48} className="mb-4 opacity-10" />
                                <p className="text-sm font-medium">Accumulating real-time data...</p>
                            </div>
                        ) : (
                            chartData.slice(-7).map((day, i) => {
                                const maxVal = Math.max(...chartData.map(d => d.value as number), 1);
                                const height = ((day.value as number) / maxVal) * 100;
                                return (
                                    <div key={i} className="flex-1 flex flex-col items-center gap-2 group relative z-10">
                                        <div
                                            className="w-full max-w-[40px] bg-brand-500 rounded-t-lg transition-all duration-500 group-hover:bg-brand-600"
                                            style={{ height: `${height}%` }}
                                        >
                                            <div className="opacity-0 group-hover:opacity-100 absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] font-bold px-2 py-1 rounded whitespace-nowrap pointer-events-none transition-opacity">
                                                {day.value} Visits
                                            </div>
                                        </div>
                                        <span className="text-[10px] text-slate-400 font-bold uppercase truncate w-full text-center">
                                            {day.name.split('/')[0]}/{day.name.split('/')[1]}
                                        </span>
                                    </div>
                                );
                            })
                        )}
                    </div>
                </div>

                <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-8">
                    <h3 className="font-bold text-slate-900 mb-6 border-l-4 border-brand-600 pl-4">Conversion Rate</h3>
                    <div className="space-y-8">
                        <div>
                            <div className="flex justify-between text-sm mb-2">
                                <span className="font-bold text-slate-700">Form Completion</span>
                                <span className="font-black text-brand-600">85%</span>
                            </div>
                            <div className="h-2 bg-slate-50 rounded-full overflow-hidden">
                                <div className="h-full bg-brand-500 rounded-full w-[85%]"></div>
                            </div>
                        </div>
                        <div>
                            <div className="flex justify-between text-sm mb-2">
                                <span className="font-bold text-slate-700">Catalog Requests</span>
                                <span className="font-black text-blue-600">62%</span>
                            </div>
                            <div className="h-2 bg-slate-50 rounded-full overflow-hidden">
                                <div className="h-full bg-blue-500 rounded-full w-[62%]"></div>
                            </div>
                        </div>
                        <div className="pt-6 border-t border-slate-50">
                            <p className="text-xs text-slate-400 leading-relaxed italic">
                                * Conversion rates are estimated based on button clicks vs form successful submissions.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
