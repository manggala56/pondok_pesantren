import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import Hero from '@/Components/Landing/Hero';
import WelcomeSection from '@/Components/Landing/Welcome';
import StatsSection from '@/Components/Landing/Stats';
import Programs from '@/Components/Landing/Programs';
import AgendaSection from '@/Components/Landing/Agenda';
import TestimonialSection from '@/Components/Landing/Testimonials';
import { BookOpen, Users, Globe, Play } from 'lucide-react';

export default function Welcome({ heroSection, stats, programs, events, testimonials, homeSettings }) {
    return (
        <AppLayout>
            <Head title="Beranda" />

            <Hero
                onExplore={() => document.getElementById('programs').scrollIntoView({ behavior: 'smooth' })}
                heroSection={heroSection}
            />

            {/* Why Choose Us - Floating Cards */}
            <section className="relative z-20 -mt-24 px-6 mb-20">
                <div className="container mx-auto">
                    <div className="grid md:grid-cols-3 gap-6">
                        {homeSettings?.features ? (
                            homeSettings.features.map((item, idx) => (
                                <div key={idx} className="bg-white p-8 rounded-xl shadow-xl border-b-4 border-[#D4AF37] flex flex-col items-center text-center hover:-translate-y-2 transition-transform">
                                    <div className="text-[#1A3C34] mb-4 bg-[#E8EFE6] p-4 rounded-full">
                                        <i className={`lucide-${item.icon}`} />
                                    </div>
                                    <h3 className="text-xl font-bold text-[#1A3C34] mb-2">{item.title}</h3>
                                    <p className="text-gray-600 text-sm">{item.desc}</p>
                                </div>
                            ))
                        ) : (
                            [
                                { icon: <BookOpen size={32} />, title: "Kurikulum Terpadu", desc: "Integrasi Nasional & Pesantren." },
                                { icon: <Users size={32} />, title: "Bimbingan 24 Jam", desc: "Pengasuhan intensif penuh kasih." },
                                { icon: <Globe size={32} />, title: "Global Mindset", desc: "Wawasan internasional & bahasa." },
                            ].map((item, idx) => (
                                <div key={idx} className="bg-white p-8 rounded-xl shadow-xl border-b-4 border-[#D4AF37] flex flex-col items-center text-center hover:-translate-y-2 transition-transform">
                                    <div className="text-[#1A3C34] mb-4 bg-[#E8EFE6] p-4 rounded-full">{item.icon}</div>
                                    <h3 className="text-xl font-bold text-[#1A3C34] mb-2">{item.title}</h3>
                                    <p className="text-gray-600 text-sm">{item.desc}</p>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </section>

            <WelcomeSection settings={homeSettings} />

            {/* Video / Virtual Tour CTA */}
            <section className="py-20 bg-cover bg-fixed relative" style={{ backgroundImage: `url('${homeSettings?.video_bg ? '/storage/' + homeSettings.video_bg : 'https://images.unsplash.com/photo-1596627685698-c9172d733956?q=80&w=1974'}')` }}>
                <div className="absolute inset-0 bg-[#1A3C34]/80"></div>
                <div className="container mx-auto px-6 relative z-10 text-center text-white">
                    <h2 className="text-[#D4AF37] font-bold tracking-widest uppercase text-sm mb-4">{homeSettings?.video_subtitle || 'Virtual Tour'}</h2>
                    <h3 className="text-3xl md:text-5xl font-serif font-bold mb-8">{homeSettings?.video_title || 'Jelajahi Kampus Hijau Kami'}</h3>
                    <a href={homeSettings?.video_url || '#'} target="_blank" rel="noopener noreferrer" className="w-20 h-20 bg-white/20 backdrop-blur rounded-full flex items-center justify-center mx-auto hover:scale-110 transition-transform cursor-pointer border-2 border-white/50 mb-6 group">
                        <Play size={32} fill="white" className="ml-1 group-hover:text-[#D4AF37] transition-colors" />
                    </a>
                    <p className="text-gray-300">Tonton video profil kami</p>
                </div>
            </section>

            <Programs programs={programs} />
            <StatsSection stats={stats} />
            <AgendaSection events={events} />
            <TestimonialSection testimonials={testimonials} />

            {/* Call to Action for News */}
            <section className="py-20 bg-[#1A3C34] text-white text-center">
                <div className="container mx-auto px-6">
                    <h2 className="text-3xl font-serif font-bold mb-4">{homeSettings?.cta_title || 'Ingin Bergabung Bersama Kami?'}</h2>
                    <p className="mb-8 text-gray-300 max-w-xl mx-auto">{homeSettings?.cta_desc || 'Pendaftaran Santri Baru Tahun Ajaran 2025/2026 telah dibuka. Segera amankan kursi untuk putra-putri Anda.'}</p>
                    <div className="flex justify-center gap-4">
                        <Link href="/register" className="bg-[#D4AF37] text-[#1A3C34] px-8 py-3 rounded-full font-bold hover:bg-white transition-colors">
                            Daftar Sekarang
                        </Link>
                        <Link href="/news" className="border border-white text-white px-8 py-3 rounded-full font-bold hover:bg-white hover:text-[#1A3C34] transition-colors">
                            Baca Berita
                        </Link>
                    </div>
                </div>
            </section>
        </AppLayout>
    );
}
