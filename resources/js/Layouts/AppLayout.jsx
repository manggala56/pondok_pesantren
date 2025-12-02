import React, { useState, useEffect } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { Menu, X, MapPin, Phone, Mail, Instagram, Facebook, Youtube } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const { url, props } = usePage();
    const { site_settings } = props;

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Beranda', href: '/' },
        { name: 'Tentang Kami', href: '/about' },
        { name: 'Berita', href: '/news' },
        { name: 'Galeri', href: '/gallery' },
    ];

    const isActive = (href) => {
        if (href === '/' && url === '/') return true;
        if (href !== '/' && url.startsWith(href)) return true;
        return false;
    };

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled || url !== '/' ? 'bg-[#1A3C34] shadow-lg py-4' : 'bg-transparent py-6'}`}>
            <div className="container mx-auto px-6 flex justify-between items-center">
                {/* Logo */}
                <Link href="/" className="flex items-center space-x-2 cursor-pointer">
                    {site_settings?.site_logo ? (
                        <img src={`/storage/${site_settings.site_logo}`} alt="Logo" className="w-10 h-10 object-contain" />
                    ) : (
                        <div className="w-10 h-10 bg-[#D4AF37] rounded-tr-xl rounded-bl-xl flex items-center justify-center">
                            <span className="text-[#1A3C34] font-bold text-xl">AH</span>
                        </div>
                    )}
                    <span className={`font-serif text-2xl font-bold tracking-wide ${scrolled || url !== '/' ? 'text-[#FDFBF7]' : 'text-white'}`}>
                        {site_settings?.site_name || 'Al-Hidayah'}
                    </span>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center space-x-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className={`text-sm uppercase tracking-widest font-medium hover:text-[#D4AF37] transition-colors ${isActive(link.href) ? 'text-[#D4AF37]' : (scrolled || url !== '/' ? 'text-gray-200' : 'text-white')}`}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Link
                        href="/register"
                        className="bg-[#D4AF37] text-[#1A3C34] px-6 py-2 rounded-full font-bold hover:bg-[#b5952f] transition-all transform hover:scale-105 shadow-lg"
                    >
                        Daftar Sekarang
                    </Link>
                </div>

                {/* Mobile Menu Button */}
                <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu Dropdown */}
            {isOpen && (
                <div className="md:hidden absolute top-full left-0 w-full bg-[#1A3C34] shadow-xl border-t border-[#2a5c50]">
                    <div className="flex flex-col px-6 py-4 space-y-4">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="text-left text-gray-200 hover:text-[#D4AF37]"
                                onClick={() => setIsOpen(false)}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <Link
                            href="/register"
                            className="w-full bg-[#D4AF37] text-[#1A3C34] py-3 rounded-lg font-bold text-center block"
                            onClick={() => setIsOpen(false)}
                        >
                            Daftar Sekarang
                        </Link>
                    </div>
                </div>
            )}
        </nav>
    );
};

const Footer = () => {
    const { props } = usePage();
    const { site_settings } = props;

    return (
        <footer className="bg-[#112722] text-gray-300 pt-20 pb-10 border-t border-[#1A3C34]">
            <div className="container mx-auto px-6 grid md:grid-cols-4 gap-12 mb-16">
                <div>
                    <div className="flex items-center space-x-2 mb-6">
                        {site_settings?.site_logo ? (
                            <img src={`/storage/${site_settings.site_logo}`} alt="Logo" className="w-8 h-8 object-contain" />
                        ) : (
                            <div className="w-8 h-8 bg-[#D4AF37] rounded-tr-lg rounded-bl-lg flex items-center justify-center">
                                <span className="text-[#1A3C34] font-bold text-sm">AH</span>
                            </div>
                        )}
                        <span className="font-serif text-xl font-bold text-white">{site_settings?.site_name || 'Al-Hidayah Global'}</span>
                    </div>
                    <p className="text-sm leading-relaxed mb-6">
                        {site_settings?.site_description || "Membangun peradaban Islam yang rahmatan lil 'alamin melalui pendidikan berkualitas, berkarakter, dan berwawasan masa depan."}
                    </p>
                    <div className="flex space-x-4">
                        {site_settings?.instagram_link && (
                            <a href={site_settings.instagram_link} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-[#1A3C34] flex items-center justify-center hover:bg-[#D4AF37] hover:text-[#1A3C34] transition-colors"><Instagram size={18} /></a>
                        )}
                        {site_settings?.facebook_link && (
                            <a href={site_settings.facebook_link} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-[#1A3C34] flex items-center justify-center hover:bg-[#D4AF37] hover:text-[#1A3C34] transition-colors"><Facebook size={18} /></a>
                        )}
                        {site_settings?.youtube_link && (
                            <a href={site_settings.youtube_link} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-[#1A3C34] flex items-center justify-center hover:bg-[#D4AF37] hover:text-[#1A3C34] transition-colors"><Youtube size={18} /></a>
                        )}
                    </div>
                </div>

                <div>
                    <h4 className="text-white font-bold mb-6">Tautan Cepat</h4>
                    <ul className="space-y-3 text-sm">
                        <li><Link href="/about" className="hover:text-[#D4AF37] transition-colors">Profil Pondok</Link></li>
                        <li><Link href="/register" className="hover:text-[#D4AF37] transition-colors">Pendaftaran (PSB)</Link></li>
                        <li><Link href="/news" className="hover:text-[#D4AF37] transition-colors">Berita & Artikel</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="text-white font-bold mb-6">Program Pendidikan</h4>
                    <ul className="space-y-3 text-sm">
                        <li><a href="#" className="hover:text-[#D4AF37] transition-colors">SMP Islam Terpadu</a></li>
                        <li><a href="#" className="hover:text-[#D4AF37] transition-colors">SMA Sains Tahfidz</a></li>
                        <li><a href="#" className="hover:text-[#D4AF37] transition-colors">Ma'had Aly</a></li>
                    </ul>
                </div>

                <div>
                    <h4 className="text-white font-bold mb-6">Hubungi Kami</h4>
                    <ul className="space-y-4 text-sm">
                        <li className="flex items-start space-x-3">
                            <MapPin className="text-[#D4AF37] flex-shrink-0" size={18} />
                            <span>{site_settings?.address || 'Jl. Damai Sejahtera No. 99, Kaliurang, Yogyakarta'}</span>
                        </li>
                        <li className="flex items-center space-x-3">
                            <Phone className="text-[#D4AF37] flex-shrink-0" size={18} />
                            <span>{site_settings?.phone || '+62 812-3456-7890'}</span>
                        </li>
                        <li className="flex items-center space-x-3">
                            <Mail className="text-[#D4AF37] flex-shrink-0" size={18} />
                            <span>{site_settings?.email || 'info@alhidayah-global.sch.id'}</span>
                        </li>
                    </ul>
                </div>
            </div>
            <div className="border-t border-gray-800 pt-8 text-center text-xs text-gray-500">
                <p>&copy; {new Date().getFullYear()} {site_settings?.site_name || 'Pondok Pesantren Al-Hidayah Global'}. All Rights Reserved.</p>
            </div>
        </footer>
    );
};

const AppLayout = ({ children }) => {
    return (
        <div className="font-sans antialiased text-gray-800 bg-[#FDFBF7] min-h-screen flex flex-col justify-between">
            <Navbar />
            <main className="flex-grow">
                {children}
            </main>
            <Footer />
        </div>
    );
};

export default AppLayout;
