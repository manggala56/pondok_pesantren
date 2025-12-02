import React from 'react';
import { Head, useForm, Link } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import SectionTitle from '@/Components/Landing/SectionTitle';

const Register = () => {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        email: '',
        phone: '',
        password: '',
        password_confirmation: '',
        school_origin: '',
        address: '',
        nisn: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/register-candidate');
    };

    return (
        <AppLayout>
            <Head title="Pendaftaran Santri Baru" />

            <div className="bg-[#FDFBF7] py-20">
                <div className="container mx-auto px-6">
                    <SectionTitle
                        title="Pendaftaran Santri Baru"
                        subtitle="Bergabunglah bersama kami dalam membangun generasi Qur'ani yang berakhlak mulia dan berprestasi."
                    />

                    <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden mt-12">
                        <div className="bg-[#1A3C34] py-6 px-8">
                            <h3 className="text-2xl font-serif font-bold text-white text-center">Formulir Pendaftaran Online</h3>
                        </div>

                        <form onSubmit={handleSubmit} className="p-8 md:p-12 space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Nama Lengkap</label>
                                    <input
                                        type="text"
                                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 outline-none transition-all"
                                        placeholder="Sesuai Ijazah"
                                        value={data.name}
                                        onChange={e => setData('name', e.target.value)}
                                        required
                                    />
                                    {errors.name && <div className="text-red-500 text-sm mt-1">{errors.name}</div>}
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">NISN</label>
                                    <input
                                        type="text"
                                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 outline-none transition-all"
                                        placeholder="Nomor Induk Siswa Nasional"
                                        value={data.nisn}
                                        onChange={e => setData('nisn', e.target.value)}
                                    />
                                    {errors.nisn && <div className="text-red-500 text-sm mt-1">{errors.nisn}</div>}
                                </div>
                            </div>

                            <div className="grid md:grid-cols-2 gap-6">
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
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Nomor WhatsApp</label>
                                    <input
                                        type="tel"
                                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 outline-none transition-all"
                                        placeholder="081234567890"
                                        value={data.phone}
                                        onChange={e => setData('phone', e.target.value)}
                                        required
                                    />
                                    {errors.phone && <div className="text-red-500 text-sm mt-1">{errors.phone}</div>}
                                </div>
                            </div>

                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Password</label>
                                    <input
                                        type="password"
                                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 outline-none transition-all"
                                        placeholder="Minimal 8 karakter"
                                        value={data.password}
                                        onChange={e => setData('password', e.target.value)}
                                        required
                                    />
                                    {errors.password && <div className="text-red-500 text-sm mt-1">{errors.password}</div>}
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Konfirmasi Password</label>
                                    <input
                                        type="password"
                                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 outline-none transition-all"
                                        placeholder="Ulangi password"
                                        value={data.password_confirmation}
                                        onChange={e => setData('password_confirmation', e.target.value)}
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Asal Sekolah</label>
                                <input
                                    type="text"
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 outline-none transition-all"
                                    placeholder="Nama Sekolah Asal"
                                    value={data.school_origin}
                                    onChange={e => setData('school_origin', e.target.value)}
                                    required
                                />
                                {errors.school_origin && <div className="text-red-500 text-sm mt-1">{errors.school_origin}</div>}
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Alamat Lengkap</label>
                                <textarea
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 outline-none transition-all h-32 resize-none"
                                    placeholder="Jalan, RT/RW, Kelurahan, Kecamatan, Kota/Kabupaten, Provinsi"
                                    value={data.address}
                                    onChange={e => setData('address', e.target.value)}
                                    required
                                ></textarea>
                                {errors.address && <div className="text-red-500 text-sm mt-1">{errors.address}</div>}
                            </div>

                            <div className="pt-4">
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="w-full bg-[#D4AF37] text-[#1A3C34] py-4 rounded-lg font-bold text-lg hover:bg-[#b5952f] transition-all transform hover:scale-[1.02] shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {processing ? 'Memproses...' : 'Daftar Sekarang'}
                                </button>
                                <p className="text-center mt-4 text-gray-600 text-sm">
                                    Sudah mendaftar? <Link href="/login-candidate" className="text-[#1A3C34] font-bold hover:underline">Masuk disini</Link>
                                </p>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
};

export default Register;
