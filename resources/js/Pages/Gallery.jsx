import React from 'react';
import { Head } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import SectionTitle from '@/Components/Landing/SectionTitle';
import { Image as ImageIcon } from 'lucide-react';

export default function Gallery({ images }) {
    const defaultImages = [
        { image: "https://images.unsplash.com/photo-1576759082457-48f8c4740e53?q=80&w=2070", category: "Kegiatan" },
        { image: "https://images.unsplash.com/photo-1606761568499-6d2451b23c66?q=80&w=1974", category: "Kelas" },
        { image: "https://images.unsplash.com/photo-1596627685698-c9172d733956?q=80&w=1974", category: "Fasilitas" },
        { image: "https://images.unsplash.com/photo-1457195740896-7f345efef228?q=80&w=2072", category: "Ekstrakurikuler" },
        { image: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=2069", category: "Fasilitas" },
        { image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070", category: "Ekstrakurikuler" },
    ];

    const displayImages = images && images.length > 0 ? images : defaultImages;

    return (
        <AppLayout>
            <Head title="Galeri" />
            <div className="pt-32 pb-20 bg-[#E8EFE6] min-h-screen">
                <div className="container mx-auto px-6">
                    <SectionTitle subtitle="Dokumentasi" title="Galeri Kegiatan & Fasilitas" />

                    {/* Filter Tags (Mock) */}
                    <div className="flex flex-wrap justify-center gap-4 mb-12">
                        {["Semua", "Kegiatan Santri", "Fasilitas", "Kunjungan Tokoh"].map((tag, i) => (
                            <button key={i} className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${i === 0 ? 'bg-[#1A3C34] text-white' : 'bg-white text-gray-600 hover:bg-[#D4AF37] hover:text-[#1A3C34]'}`}>
                                {tag}
                            </button>
                        ))}
                    </div>

                    <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
                        {displayImages.map((img, idx) => (
                            <div key={idx} className="break-inside-avoid relative group rounded-2xl overflow-hidden shadow-lg cursor-pointer">
                                <img src={img.image} alt={img.caption || "Gallery"} className="w-full h-auto transform transition-transform duration-700 group-hover:scale-110" />
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                    <div className="bg-white/20 backdrop-blur-md p-3 rounded-full text-white">
                                        <ImageIcon size={24} />
                                    </div>
                                </div>
                                <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
                                    <span className="text-white text-xs font-bold bg-[#D4AF37] px-2 py-1 rounded">{img.category}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
