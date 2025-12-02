import React from 'react';
import { Link } from '@inertiajs/react';

const WelcomeSection = ({ settings }) => (
    <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row items-center gap-12">
                <div className="md:w-1/2 relative">
                    <div className="absolute -top-4 -left-4 w-24 h-24 border-t-4 border-l-4 border-[#D4AF37]"></div>
                    <img
                        src={settings?.welcome_image ? `/storage/${settings.welcome_image}` : "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1888"}
                        alt="Mudir Pondok"
                        className="rounded-tr-[4rem] rounded-bl-[4rem] shadow-2xl relative z-10 w-full object-cover h-[400px]"
                    />
                    <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-4 border-r-4 border-[#1A3C34]"></div>
                    <div className="absolute bottom-8 left-0 bg-[#1A3C34]/90 backdrop-blur text-white p-4 rounded-r-xl shadow-lg z-20">
                        <p className="font-bold font-serif text-lg">{settings?.leader_name || 'KH. Abdullah Azzam, Lc. MA'}</p>
                        <p className="text-[#D4AF37] text-sm">{settings?.leader_role || 'Pimpinan Pondok'}</p>
                    </div>
                </div>
                <div className="md:w-1/2">
                    <h2 className="text-[#D4AF37] font-bold tracking-widest uppercase text-sm mb-2">Ahlan Wa Sahlan</h2>
                    <h3 className="text-3xl md:text-4xl font-serif font-bold text-[#1A3C34] mb-6">{settings?.welcome_title || 'Selamat Datang di Al-Hidayah Global'}</h3>
                    <p className="text-gray-600 leading-relaxed mb-6 text-lg">
                        "{settings?.welcome_description || "Kami berkomitmen mencetak generasi yang tidak hanya hafal Al-Qur'an, tapi juga memiliki kompetensi intelektual yang mumpuni untuk bersaing di era global. Di sini, adab mendahului ilmu, dan tradisi berpadu dengan inovasi."}"
                    </p>
                    <div className="flex gap-4">
                        <Link href="/about" className="text-[#1A3C34] border-b-2 border-[#D4AF37] pb-1 font-bold hover:text-[#D4AF37] transition-colors">Baca Profil Lengkap</Link>
                    </div>
                </div>
            </div>
        </div>
    </section>
);

export default WelcomeSection;
