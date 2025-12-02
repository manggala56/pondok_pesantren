import React from 'react';
import { Quote, Star } from 'lucide-react';
import SectionTitle from './SectionTitle';

const TestimonialSection = ({ testimonials }) => {
    const defaultTestimonials = [
        {
            content: "Alhamdulillah, perubahan akhlak anak saya sangat terasa setelah setahun mondok di sini. Tidak hanya hafal Qur'an, tapi bahasa Inggrisnya juga lancar. Fasilitas asramanya juga sangat bersih dan nyaman.",
            name: "Bapak H. Hartono",
            role: "Wali Santri Asal Jakarta",
            avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1887"
        },
        {
            content: "Disiplin yang ditanamkan di Al-Hidayah menjadi bekal berharga saya saat kuliah di Timur Tengah. Dasar bahasa Arab dan Nahwu Shorof yang diajarkan sangat kuat.",
            name: "Ahmad Zaky, Lc",
            role: "Alumni 2018 - Mahasiswa Al-Azhar Kairo",
            avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1887"
        }
    ];

    const displayTestimonials = testimonials && testimonials.length > 0 ? testimonials : defaultTestimonials;

    return (
        <section className="py-24 bg-[#E8EFE6] relative">
            <div className="absolute top-10 left-10 text-[#D4AF37] opacity-10"><Quote size={120} /></div>
            <div className="container mx-auto px-6 relative z-10">
                <SectionTitle subtitle="Kata Mereka" title="Testimoni Wali Santri & Alumni" />
                <div className="grid md:grid-cols-2 gap-8">
                    {displayTestimonials.map((t, idx) => (
                        <div key={idx} className="bg-white p-8 rounded-2xl shadow-lg relative">
                            <div className="flex gap-1 text-[#D4AF37] mb-4">
                                {[1, 2, 3, 4, 5].map(i => <Star key={i} size={16} fill="currentColor" />)}
                            </div>
                            <p className="text-gray-600 italic mb-6">"{t.content}"</p>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-gray-200 rounded-full overflow-hidden">
                                    <img src={t.avatar} alt={t.name} className="w-full h-full object-cover" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-[#1A3C34]">{t.name}</h4>
                                    <p className="text-xs text-gray-500">{t.role}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TestimonialSection;
