import React from 'react';
import { Head } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import SectionTitle from '@/Components/Landing/SectionTitle';
import { Star, Award } from 'lucide-react';

export default function About({ aboutSettings }) {
    return (
        <AppLayout>
            <Head title="Tentang Kami" />
            <div className="pt-32 pb-20 bg-[#FDFBF7] min-h-screen">
                <div className="container mx-auto px-6">
                    <SectionTitle subtitle="Profil Lembaga" title="Mengenal Al-Hidayah Global" />

                    {/* Mudir Profile */}
                    <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl mb-16 border-l-8 border-[#D4AF37] flex flex-col md:flex-row items-center gap-10">
                        <div className="md:w-1/3 relative">
                            <div className="w-64 h-64 mx-auto rounded-full overflow-hidden border-4 border-[#1A3C34] p-1 shadow-2xl">
                                <img
                                    src={aboutSettings?.leader_image ? `/storage/${aboutSettings.leader_image}` : "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1888&auto=format&fit=crop"}
                                    alt="Kyai Pimpinan"
                                    className="w-full h-full object-cover rounded-full"
                                />
                            </div>
                            <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 bg-[#1A3C34] text-[#D4AF37] px-6 py-2 rounded-full font-bold whitespace-nowrap shadow-lg text-sm">
                                {aboutSettings?.leader_name || 'KH. Abdullah Azzam, Lc. MA'}
                            </div>
                        </div>
                        <div className="md:w-2/3 text-center md:text-left">
                            <h3 className="text-2xl font-serif font-bold text-[#1A3C34] mb-4">Sambutan Pimpinan Pondok</h3>
                            <p className="text-gray-600 italic mb-6 leading-relaxed">
                                "{aboutSettings?.leader_message || "Pondok Pesantren Al-Hidayah Global hadir sebagai jawaban atas tantangan zaman. Kami tidak hanya mencetak penghafal Al-Qur'an, tetapi juga generasi yang memahami sains dan teknologi, serta memiliki adab yang luhur. Kami percaya bahwa Islam dan Modernitas dapat berjalan beriringan untuk membangun peradaban yang lebih baik."}"
                            </p>
                            <img src="https://upload.wikimedia.org/wikipedia/commons/e/e4/Signature_sample.svg" alt="Tanda Tangan" className="h-12 opacity-50 mx-auto md:mx-0" />
                        </div>
                    </div>

                    {/* Visi Misi */}
                    <div className="grid md:grid-cols-2 gap-10 mb-16">
                        <div className="bg-[#1A3C34] text-white p-10 rounded-3xl relative overflow-hidden">
                            <Star className="absolute top-4 right-4 text-[#D4AF37] opacity-20 w-32 h-32" />
                            <h4 className="text-2xl font-serif font-bold mb-6 border-b border-[#D4AF37] pb-2 inline-block">Visi Kami</h4>
                            <p className="text-lg font-light leading-relaxed">
                                "{aboutSettings?.vision || "Menjadi Lembaga Pendidikan Islam Terdepan dalam Mencetak Kader Pemimpin Umat yang Hafidz Qur'an, Berakhlak Mulia, dan Berwawasan Global pada tahun 2030."}"
                            </p>
                        </div>
                        <div className="bg-white p-10 rounded-3xl shadow-lg border border-gray-100">
                            <h4 className="text-2xl font-serif font-bold text-[#1A3C34] mb-6 border-b border-[#D4AF37] pb-2 inline-block">Misi Kami</h4>
                            <ul className="space-y-4">
                                {aboutSettings?.mission ? (
                                    aboutSettings.mission.map((item, i) => (
                                        <li key={i} className="flex items-start space-x-3 text-gray-700">
                                            <Award size={20} className="text-[#D4AF37] flex-shrink-0 mt-1" />
                                            <span>{item.item || item}</span>
                                        </li>
                                    ))
                                ) : (
                                    [
                                        "Menyelenggarakan pendidikan Tahfidz Al-Qur'an yang mutqin.",
                                        "Mengintegrasikan kurikulum pesantren dengan sains modern.",
                                        "Menanamkan nilai-nilai adab dan akhlakul karimah.",
                                        "Mengembangkan potensi bahasa asing (Arab & Inggris).",
                                        "Membekali santri dengan skill kepemimpinan dan entrepreneurship."
                                    ].map((item, i) => (
                                        <li key={i} className="flex items-start space-x-3 text-gray-700">
                                            <Award size={20} className="text-[#D4AF37] flex-shrink-0 mt-1" />
                                            <span>{item}</span>
                                        </li>
                                    ))
                                )}
                            </ul>
                        </div>
                    </div>

                    {/* History / Sejarah Singkat */}
                    <div className="bg-[#E8EFE6] rounded-3xl p-10 md:p-16 text-center">
                        <h4 className="text-2xl font-serif font-bold text-[#1A3C34] mb-6">Sejarah Singkat</h4>
                        {aboutSettings?.history ? (
                            <div className="text-gray-700 leading-relaxed max-w-4xl mx-auto prose" dangerouslySetInnerHTML={{ __html: aboutSettings.history }} />
                        ) : (
                            <p className="text-gray-700 leading-relaxed max-w-4xl mx-auto">
                                Berdiri sejak tahun 1998, Pondok Pesantren Al-Hidayah berawal dari sebuah majelis taklim kecil di kaki Gunung Merapi. Dengan semangat wakaf dan gotong royong umat, kini Al-Hidayah telah berkembang menjadi lembaga pendidikan modern yang menaungi lebih dari 1.500 santri dari berbagai pelosok nusantara. Transformasi menjadi "Global" pada tahun 2015 menandai komitmen kami untuk membuka wawasan santri ke kancah internasional tanpa mencabut akar tradisi keislaman yang kuat.
                            </p>
                        )}
                    </div>

                </div>
            </div>
        </AppLayout>
    );
}
