import React from 'react';
import { ArrowRight, Play } from 'lucide-react';

const Hero = ({ onExplore, heroSection }) => {
    // Default values if no data provided
    const {
        title = "Membentuk Generasi Qur'ani Berwawasan Global",
        subtitle = "Pondok Pesantren Modern",
        background_image = "https://images.unsplash.com/photo-1564121211835-e88c852648ab?q=80&w=2070&auto=format&fit=crop",
        cta_text = "Jelajahi Program",
        cta_link = "#programs"
    } = heroSection || {};

    return (
        <section className="relative h-screen flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 z-0">
                <img src={background_image} alt="Suasana Pondok" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-[#1A3C34]/80 mix-blend-multiply"></div>
                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#D4AF37 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
            </div>
            <div className="relative z-10 container mx-auto px-6 text-center pt-20">
                <span className="inline-block py-1 px-3 border border-[#D4AF37] text-[#D4AF37] rounded-full text-xs tracking-[0.2em] uppercase mb-6 animate-fadeIn">{subtitle}</span>
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-[#FDFBF7] font-bold mb-6 leading-tight animate-slideUp" dangerouslySetInnerHTML={{ __html: title }}></h1>
                <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light animate-slideUp delay-100">Paduan harmonis antara pendidikan agama klasik (Turats) dan sains modern untuk mencetak pemimpin masa depan.</p>
                <div className="flex flex-col md:flex-row items-center justify-center gap-4 animate-slideUp delay-200">
                    <button onClick={onExplore} className="w-full md:w-auto bg-[#1A3C34] border border-[#D4AF37] text-white px-8 py-4 rounded-full font-bold hover:bg-[#142e28] transition-all flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(212,175,55,0.3)]">
                        {cta_text} <ArrowRight size={18} />
                    </button>
                    <button className="w-full md:w-auto border-2 border-[#D4AF37] text-[#D4AF37] px-8 py-4 rounded-full font-bold hover:bg-[#D4AF37] hover:text-[#1A3C34] transition-all flex items-center justify-center gap-2">
                        <Play size={18} fill="currentColor" /> Video Profil
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Hero;
