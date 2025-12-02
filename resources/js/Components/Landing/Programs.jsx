import React from 'react';
import { Star, BookOpen, Globe, ChevronRight } from 'lucide-react';
import SectionTitle from './SectionTitle';

const Programs = ({ programs }) => {
    const defaultPrograms = [
        { title: "Tahfidz Al-Qur'an", desc: "Hafalan 30 Juz bersanad.", icon: 'Star' },
        { title: "Kitab Kuning", desc: "Pendalaman literatur klasik.", icon: 'BookOpen' },
        { title: "Sains & Teknologi", desc: "STEM dan Riset Ilmiah.", icon: 'Globe' }
    ];

    const displayPrograms = programs && programs.length > 0 ? programs : defaultPrograms;

    const getIcon = (iconName) => {
        const icons = { Star, BookOpen, Globe };
        const IconComponent = icons[iconName] || Star;
        return <IconComponent />;
    };

    return (
        <section id="programs" className="py-24 bg-[#FDFBF7]">
            <div className="container mx-auto px-6">
                <SectionTitle subtitle="Program Unggulan" title="Jalur Pendidikan" />
                <div className="grid md:grid-cols-3 gap-8">
                    {displayPrograms.map((p, idx) => (
                        <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all border-t-4 border-[#1A3C34] group">
                            <div className="w-12 h-12 bg-[#E8EFE6] rounded-lg flex items-center justify-center text-[#1A3C34] mb-4 group-hover:bg-[#1A3C34] group-hover:text-[#D4AF37] transition-colors">
                                {typeof p.icon === 'string' ? getIcon(p.icon) : p.icon}
                            </div>
                            <h4 className="text-xl font-bold text-[#1A3C34] mb-2">{p.title}</h4>
                            <p className="text-gray-600 mb-4">{p.desc}</p>
                            <button className="text-[#D4AF37] font-bold text-sm flex items-center group-hover:translate-x-2 transition-transform">Detail <ChevronRight size={14} /></button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Programs;
