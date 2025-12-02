import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import SectionTitle from '@/Components/Landing/SectionTitle';
import { Calendar, User, ChevronRight } from 'lucide-react';

export default function NewsIndex({ news }) {
    const defaultNews = [
        {
            title: "Kunjungan Syekh dari Al-Azhar Mesir",
            published_date: "2024-11-25",
            category: "Kunjungan",
            image: "https://images.unsplash.com/photo-1574958269340-fa927503f3dd?q=80&w=1948&auto=format&fit=crop",
            content: "Membangun kerjasama pendidikan internasional dan daurah kitab turats bersama masayikh Al-Azhar."
        },
        // ... more defaults if needed
    ];

    const displayNews = news && news.length > 0 ? news : defaultNews;
    const featuredNews = displayNews[0];
    const otherNews = displayNews.slice(1);

    return (
        <AppLayout>
            <Head title="Berita" />
            <div className="pt-32 pb-20 bg-[#FDFBF7] min-h-screen">
                <div className="container mx-auto px-6">
                    <SectionTitle subtitle="Kabar Pesantren" title="Berita & Artikel Terkini" />

                    {/* Featured News */}
                    {featuredNews && (
                        <div className="mb-12 relative rounded-2xl overflow-hidden shadow-xl group cursor-pointer h-96">
                            <img src={featuredNews.image} alt={featuredNews.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#1A3C34] via-transparent to-transparent opacity-90"></div>
                            <div className="absolute bottom-0 left-0 p-8 md:p-12">
                                <span className="bg-[#D4AF37] text-[#1A3C34] px-3 py-1 rounded text-xs font-bold uppercase tracking-wider mb-3 inline-block">{featuredNews.category || 'Kegiatan Utama'}</span>
                                <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4">{featuredNews.title}</h2>
                                <div className="flex items-center text-gray-300 text-sm space-x-4">
                                    <span className="flex items-center"><Calendar size={14} className="mr-2" /> {featuredNews.published_date}</span>
                                    <span className="flex items-center"><User size={14} className="mr-2" /> Admin Pondok</span>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Grid News */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-10">
                        {otherNews.map((item, idx) => (
                            <div key={idx} className="flex flex-col md:flex-row bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 h-full">
                                <div className="md:w-2/5 relative h-48 md:h-auto overflow-hidden">
                                    <img src={item.image} alt={item.title} className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
                                    <div className="absolute top-4 left-4 bg-[#1A3C34] text-white text-xs px-2 py-1 rounded">
                                        {item.category}
                                    </div>
                                </div>
                                <div className="p-6 md:w-3/5 flex flex-col justify-between">
                                    <div>
                                        <div className="flex items-center text-gray-500 text-xs mb-3 space-x-2">
                                            <Calendar size={12} />
                                            <span>{item.published_date}</span>
                                        </div>
                                        <h3 className="text-lg font-bold text-[#1A3C34] mb-3 hover:text-[#D4AF37] cursor-pointer line-clamp-2">{item.title}</h3>
                                        <p className="text-gray-600 text-sm line-clamp-3 mb-4">{item.content}</p>
                                    </div>
                                    <a href="#" className="text-[#D4AF37] font-semibold text-sm flex items-center hover:underline">
                                        Baca Selengkapnya <ChevronRight size={14} className="ml-1" />
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
