import React from 'react';
import { Head, useForm, Link } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import SectionTitle from '@/Components/Landing/SectionTitle';

const Login = () => {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
        password: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/login-candidate');
    };

    return (
        <AppLayout>
            <Head title="Masuk - Calon Santri" />

            <div className="bg-[#FDFBF7] py-20 min-h-screen flex items-center">
                <div className="container mx-auto px-6">
                    <div className="max-w-md mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
                        <div className="bg-[#1A3C34] py-6 px-8 text-center">
                            <h3 className="text-2xl font-serif font-bold text-white">Login Calon Santri</h3>
                            <p className="text-gray-300 text-sm mt-2">Masuk untuk cek status pendaftaran</p>
                        </div>

                        <form onSubmit={handleSubmit} className="p-8 space-y-6">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Email</label>
                                <input
                                    type="email"
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 outline-none transition-all"
                                    placeholder="email@contoh.com"
                                    value={data.email}
                                    onChange={e => setData('email', e.target.value)}
                                    required
                                />
                                {errors.email && <div className="text-red-500 text-sm mt-1">{errors.email}</div>}
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Password</label>
                                <input
                                    type="password"
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 outline-none transition-all"
                                    placeholder="********"
                                    value={data.password}
                                    onChange={e => setData('password', e.target.value)}
                                    required
                                />
                                {errors.password && <div className="text-red-500 text-sm mt-1">{errors.password}</div>}
                            </div>

                            <button
                                type="submit"
                                disabled={processing}
                                className="w-full bg-[#D4AF37] text-[#1A3C34] py-3 rounded-lg font-bold text-lg hover:bg-[#b5952f] transition-all transform hover:scale-[1.02] shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {processing ? 'Memproses...' : 'Masuk'}
                            </button>

                            <p className="text-center text-gray-600 text-sm">
                                Belum mendaftar? <Link href="/register-candidate" className="text-[#1A3C34] font-bold hover:underline">Daftar Sekarang</Link>
                            </p>
                        </form>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
};

export default Login;
