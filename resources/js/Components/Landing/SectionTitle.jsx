import React from 'react';

const SectionTitle = ({ subtitle, title, light = false }) => (
    <div className="text-center mb-12 animate-fadeIn">
        <h2 className="text-[#D4AF37] font-bold tracking-widest uppercase text-sm mb-2">{subtitle}</h2>
        <h3 className={`text-3xl md:text-4xl font-serif font-bold ${light ? 'text-white' : 'text-[#1A3C34]'}`}>{title}</h3>
        <div className="w-24 h-1 bg-[#D4AF37] mx-auto mt-4 rounded-full"></div>
    </div>
);

export default SectionTitle;
