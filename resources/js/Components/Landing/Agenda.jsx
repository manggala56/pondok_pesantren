import React from 'react';
import { ArrowRight, Clock, MapPin } from 'lucide-react';

const AgendaSection = ({ events }) => {
    const defaultEvents = [
        { date: "15", month: "DES", title: "Penerimaan Santri Baru Gelombang 1", time: "08:00 WIB", loc: "Sekretariat PSB" },
        { date: "22", month: "DES", title: "Tabligh Akbar Bersama Syekh Ali", time: "19:30 WIB", loc: "Masjid Jami'" },
        { date: "05", month: "JAN", title: "Workshop Robotik Nasional", time: "09:00 WIB", loc: "Aula Utama" },
    ];

    const displayEvents = events && events.length > 0 ? events : defaultEvents;

    return (
        <section className="py-24 bg-[#FDFBF7]">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                    <div>
                        <h2 className="text-[#D4AF37] font-bold tracking-widest uppercase text-sm mb-2">Agenda Pondok</h2>
                        <h3 className="text-3xl font-serif font-bold text-[#1A3C34]">Kegiatan Mendatang</h3>
                    </div>
                    <button className="hidden md:flex items-center text-[#1A3C34] hover:text-[#D4AF37] font-semibold mt-4 md:mt-0">
                        Lihat Semua Agenda <ArrowRight size={16} className="ml-2" />
                    </button>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {displayEvents.map((evt, idx) => (
                        <div key={idx} className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all border-l-4 border-[#1A3C34] flex gap-4 items-start">
                            <div className="flex-shrink-0 text-center bg-[#E8EFE6] rounded-lg px-4 py-2 min-w-[80px]">
                                <span className="block text-2xl font-bold text-[#1A3C34]">{evt.date}</span>
                                <span className="block text-xs font-bold text-[#D4AF37] uppercase">{evt.month}</span>
                            </div>
                            <div>
                                <h4 className="font-bold text-[#1A3C34] mb-2 hover:text-[#D4AF37] cursor-pointer line-clamp-2">{evt.title}</h4>
                                <div className="flex flex-col space-y-1 text-xs text-gray-500">
                                    <span className="flex items-center"><Clock size={12} className="mr-2" /> {evt.time}</span>
                                    <span className="flex items-center"><MapPin size={12} className="mr-2" /> {evt.loc || evt.location}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default AgendaSection;
