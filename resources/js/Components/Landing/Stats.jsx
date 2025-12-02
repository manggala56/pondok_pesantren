import React from 'react';
import { Users, Award, BookOpen, Home } from 'lucide-react';

const StatsSection = ({ stats }) => {
    // Default stats if none provided
    const defaultStats = [
        { icon: 'Users', count: "1,500+", label: "Santri Aktif" },
        { icon: 'Award', count: "250+", label: "Penghargaan" },
        { icon: 'BookOpen', count: "45", label: "Program Kitab" },
        { icon: 'Home', count: "10 Ha", label: "Luas Area" },
    ];

    const displayStats = stats && stats.length > 0 ? stats : defaultStats;

    const getIcon = (iconName) => {
        const icons = { Users, Award, BookOpen, Home };
        const IconComponent = icons[iconName] || Users;
        return <IconComponent size={32} />;
    };

    return (
        <section className="py-16 bg-[#1A3C34] text-white relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full opacity-10" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                    {displayStats.map((stat, idx) => (
                        <div key={idx} className="p-4 border border-[#D4AF37]/30 rounded-xl bg-[#1A3C34]/50 backdrop-blur-sm hover:bg-[#D4AF37] hover:text-[#1A3C34] transition-all duration-300 group cursor-default">
                            <div className="mb-4 text-[#D4AF37] group-hover:text-[#1A3C34] flex justify-center">
                                {typeof stat.icon === 'string' ? getIcon(stat.icon) : stat.icon}
                            </div>
                            <h4 className="text-3xl font-serif font-bold mb-2">{stat.count}</h4>
                            <p className="text-sm uppercase tracking-wider opacity-80">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default StatsSection;
