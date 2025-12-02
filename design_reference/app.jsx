import React, { useState, useEffect } from 'react';
import {
    BookOpen,
    Users,
    Globe,
    Menu,
    X,
    ArrowRight,
    Play,
    Star,
    Code,
    PenTool,
    Mic,
    MapPin,
    Phone,
    Mail,
    Instagram,
    Facebook,
    Youtube,
    Calendar,
    ChevronRight,
    FileText,
    Image as ImageIcon,
    CheckCircle,
    User,
    Award,
    Quote,
    Clock,
    Home
} from 'lucide-react';

// --- Shared Components ---
const SectionTitle = ({ subtitle, title, light = false }) => (
    <div className="text-center mb-12 animate-fadeIn">
        <h2 className="text-[#D4AF37] font-bold tracking-widest uppercase text-sm mb-2">{subtitle}</h2>
        <h3 className={`text-3xl md:text-4xl font-serif font-bold ${light ? 'text-white' : 'text-[#1A3C34]'}`}>{title}</h3>
        <div className="w-24 h-1 bg-[#D4AF37] mx-auto mt-4 rounded-full"></div>
    </div>
);

// --- Page Components ---

// 1. Navbar Component
const Navbar = ({ activePage, setActivePage }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Beranda', id: 'home' },
        { name: 'Tentang Kami', id: 'about' },
        { name: 'Berita', id: 'news' },
        { name: 'Galeri', id: 'gallery' },
    ];

    const handleNavClick = (id) => {
        setActivePage(id);
        setIsOpen(false);
        window.scrollTo(0, 0);
    };

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled || activePage !== 'home' ? 'bg-[#1A3C34] shadow-lg py-4' : 'bg-transparent py-6'}`}>
            <div className="container mx-auto px-6 flex justify-between items-center">
                {/* Logo */}
                <div
                    className="flex items-center space-x-2 cursor-pointer"
                    onClick={() => handleNavClick('home')}
                >
                    <div className="w-10 h-10 bg-[#D4AF37] rounded-tr-xl rounded-bl-xl flex items-center justify-center">
                        <span className="text-[#1A3C34] font-bold text-xl">AH</span>
                    </div>
                    <span className={`font-serif text-2xl font-bold tracking-wide ${scrolled || activePage !== 'home' ? 'text-[#FDFBF7]' : 'text-white'}`}>
                        Al-Hidayah
                    </span>
                </div>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center space-x-8">
                    {navLinks.map((link) => (
                        <button
                            key={link.id}
                            onClick={() => handleNavClick(link.id)}
                            className={`text-sm uppercase tracking-widest font-medium hover:text-[#D4AF37] transition-colors ${activePage === link.id ? 'text-[#D4AF37]' : (scrolled || activePage !== 'home' ? 'text-gray-200' : 'text-white')}`}
                        >
                            {link.name}
                        </button>
                    ))}
                    <button
                        onClick={() => handleNavClick('register')}
                        className="bg-[#D4AF37] text-[#1A3C34] px-6 py-2 rounded-full font-bold hover:bg-[#b5952f] transition-all transform hover:scale-105 shadow-lg"
                    >
                        Daftar Sekarang
                    </button>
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
                            <button
                                key={link.id}
                                onClick={() => handleNavClick(link.id)}
                                className="text-left text-gray-200 hover:text-[#D4AF37]"
                            >
                                {link.name}
                            </button>
                        ))}
                        <button
                            onClick={() => handleNavClick('register')}
                            className="w-full bg-[#D4AF37] text-[#1A3C34] py-3 rounded-lg font-bold"
                        >
                            Daftar Sekarang
                        </button>
                    </div>
                </div>
            )}
        </nav>
    );
};

// 2. Landing Page Components (Hero, WhyUs, Programs, etc.)

const Hero = ({ onExplore }) => (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
            <img src="https://images.unsplash.com/photo-1564121211835-e88c852648ab?q=80&w=2070&auto=format&fit=crop" alt="Suasana Pondok" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-[#1A3C34]/80 mix-blend-multiply"></div>
            <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#D4AF37 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
        </div>
        <div className="relative z-10 container mx-auto px-6 text-center pt-20">
            <span className="inline-block py-1 px-3 border border-[#D4AF37] text-[#D4AF37] rounded-full text-xs tracking-[0.2em] uppercase mb-6 animate-fadeIn">Pondok Pesantren Modern</span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-[#FDFBF7] font-bold mb-6 leading-tight animate-slideUp">Membentuk Generasi <span className="text-[#D4AF37] italic">Qur'ani</span> <br /> Berwawasan Global</h1>
            <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light animate-slideUp delay-100">Paduan harmonis antara pendidikan agama klasik (Turats) dan sains modern untuk mencetak pemimpin masa depan.</p>
            <div className="flex flex-col md:flex-row items-center justify-center gap-4 animate-slideUp delay-200">
                <button onClick={onExplore} className="w-full md:w-auto bg-[#1A3C34] border border-[#D4AF37] text-white px-8 py-4 rounded-full font-bold hover:bg-[#142e28] transition-all flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(212,175,55,0.3)]">Jelajahi Program <ArrowRight size={18} /></button>
                <button className="w-full md:w-auto border-2 border-[#D4AF37] text-[#D4AF37] px-8 py-4 rounded-full font-bold hover:bg-[#D4AF37] hover:text-[#1A3C34] transition-all flex items-center justify-center gap-2"><Play size={18} fill="currentColor" /> Video Profil</button>
            </div>
        </div>
    </section>
);

// New Section: Welcome Greeting
const WelcomeSection = ({ setActivePage }) => (
    <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row items-center gap-12">
                <div className="md:w-1/2 relative">
                    <div className="absolute -top-4 -left-4 w-24 h-24 border-t-4 border-l-4 border-[#D4AF37]"></div>
                    <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1888" alt="Mudir Pondok" className="rounded-tr-[4rem] rounded-bl-[4rem] shadow-2xl relative z-10 w-full object-cover h-[400px]" />
                    <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-4 border-r-4 border-[#1A3C34]"></div>
                    <div className="absolute bottom-8 left-0 bg-[#1A3C34]/90 backdrop-blur text-white p-4 rounded-r-xl shadow-lg z-20">
                        <p className="font-bold font-serif text-lg">KH. Abdullah Azzam, Lc. MA</p>
                        <p className="text-[#D4AF37] text-sm">Pimpinan Pondok</p>
                    </div>
                </div>
                <div className="md:w-1/2">
                    <h2 className="text-[#D4AF37] font-bold tracking-widest uppercase text-sm mb-2">Ahlan Wa Sahlan</h2>
                    <h3 className="text-3xl md:text-4xl font-serif font-bold text-[#1A3C34] mb-6">Selamat Datang di Al-Hidayah Global</h3>
                    <p className="text-gray-600 leading-relaxed mb-6 text-lg">
                        "Kami berkomitmen mencetak generasi yang tidak hanya hafal Al-Qur'an, tapi juga memiliki kompetensi intelektual yang mumpuni untuk bersaing di era global. Di sini, adab mendahului ilmu, dan tradisi berpadu dengan inovasi."
                    </p>
                    <div className="flex gap-4">
                        <button onClick={() => setActivePage('about')} className="text-[#1A3C34] border-b-2 border-[#D4AF37] pb-1 font-bold hover:text-[#D4AF37] transition-colors">Baca Profil Lengkap</button>
                    </div>
                </div>
            </div>
        </div>
    </section>
);

// New Section: Statistics
const StatsSection = () => (
    <section className="py-16 bg-[#1A3C34] text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
        <div className="container mx-auto px-6 relative z-10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                {[
                    { icon: <Users size={32} />, count: "1,500+", label: "Santri Aktif" },
                    { icon: <Award size={32} />, count: "250+", label: "Penghargaan" },
                    { icon: <BookOpen size={32} />, count: "45", label: "Program Kitab" },
                    { icon: <Home size={32} />, count: "10 Ha", label: "Luas Area" },
                ].map((stat, idx) => (
                    <div key={idx} className="p-4 border border-[#D4AF37]/30 rounded-xl bg-[#1A3C34]/50 backdrop-blur-sm hover:bg-[#D4AF37] hover:text-[#1A3C34] transition-all duration-300 group cursor-default">
                        <div className="mb-4 text-[#D4AF37] group-hover:text-[#1A3C34] flex justify-center">{stat.icon}</div>
                        <h4 className="text-3xl font-serif font-bold mb-2">{stat.count}</h4>
                        <p className="text-sm uppercase tracking-wider opacity-80">{stat.label}</p>
                    </div>
                ))}
            </div>
        </div>
    </section>
);

// New Section: Agenda/Events
const AgendaSection = () => {
    const events = [
        { date: "15", month: "DES", title: "Penerimaan Santri Baru Gelombang 1", time: "08:00 WIB", loc: "Sekretariat PSB" },
        { date: "22", month: "DES", title: "Tabligh Akbar Bersama Syekh Ali", time: "19:30 WIB", loc: "Masjid Jami'" },
        { date: "05", month: "JAN", title: "Workshop Robotik Nasional", time: "09:00 WIB", loc: "Aula Utama" },
    ];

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
                    {events.map((evt, idx) => (
                        <div key={idx} className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all border-l-4 border-[#1A3C34] flex gap-4 items-start">
                            <div className="flex-shrink-0 text-center bg-[#E8EFE6] rounded-lg px-4 py-2 min-w-[80px]">
                                <span className="block text-2xl font-bold text-[#1A3C34]">{evt.date}</span>
                                <span className="block text-xs font-bold text-[#D4AF37] uppercase">{evt.month}</span>
                            </div>
                            <div>
                                <h4 className="font-bold text-[#1A3C34] mb-2 hover:text-[#D4AF37] cursor-pointer line-clamp-2">{evt.title}</h4>
                                <div className="flex flex-col space-y-1 text-xs text-gray-500">
                                    <span className="flex items-center"><Clock size={12} className="mr-2" /> {evt.time}</span>
                                    <span className="flex items-center"><MapPin size={12} className="mr-2" /> {evt.loc}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

// New Section: Testimonials
const TestimonialSection = () => (
    <section className="py-24 bg-[#E8EFE6] relative">
        <div className="absolute top-10 left-10 text-[#D4AF37] opacity-10"><Quote size={120} /></div>
        <div className="container mx-auto px-6 relative z-10">
            <SectionTitle subtitle="Kata Mereka" title="Testimoni Wali Santri & Alumni" />
            <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-2xl shadow-lg relative">
                    <div className="flex gap-1 text-[#D4AF37] mb-4">
                        {[1, 2, 3, 4, 5].map(i => <Star key={i} size={16} fill="currentColor" />)}
                    </div>
                    <p className="text-gray-600 italic mb-6">"Alhamdulillah, perubahan akhlak anak saya sangat terasa setelah setahun mondok di sini. Tidak hanya hafal Qur'an, tapi bahasa Inggrisnya juga lancar. Fasilitas asramanya juga sangat bersih dan nyaman."</p>
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gray-200 rounded-full overflow-hidden">
                            <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1887" alt="Wali Santri" />
                        </div>
                        <div>
                            <h4 className="font-bold text-[#1A3C34]">Bapak H. Hartono</h4>
                            <p className="text-xs text-gray-500">Wali Santri Asal Jakarta</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white p-8 rounded-2xl shadow-lg relative">
                    <div className="flex gap-1 text-[#D4AF37] mb-4">
                        {[1, 2, 3, 4, 5].map(i => <Star key={i} size={16} fill="currentColor" />)}
                    </div>
                    <p className="text-gray-600 italic mb-6">"Disiplin yang ditanamkan di Al-Hidayah menjadi bekal berharga saya saat kuliah di Timur Tengah. Dasar bahasa Arab dan Nahwu Shorof yang diajarkan sangat kuat."</p>
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gray-200 rounded-full overflow-hidden">
                            <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1887" alt="Alumni" />
                        </div>
                        <div>
                            <h4 className="font-bold text-[#1A3C34]">Ahmad Zaky, Lc</h4>
                            <p className="text-xs text-gray-500">Alumni 2018 - Mahasiswa Al-Azhar Kairo</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
);

const LandingPage = ({ setActivePage }) => {
    return (
        <>
            <Hero onExplore={() => document.getElementById('programs').scrollIntoView({ behavior: 'smooth' })} />

            {/* Why Choose Us - Floating Cards */}
            <section className="relative z-20 -mt-24 px-6 mb-20">
                <div className="container mx-auto">
                    <div className="grid md:grid-cols-3 gap-6">
                        {[
                            { icon: <BookOpen size={32} />, title: "Kurikulum Terpadu", desc: "Integrasi Nasional & Pesantren." },
                            { icon: <Users size={32} />, title: "Bimbingan 24 Jam", desc: "Pengasuhan intensif penuh kasih." },
                            { icon: <Globe size={32} />, title: "Global Mindset", desc: "Wawasan internasional & bahasa." },
                        ].map((item, idx) => (
                            <div key={idx} className="bg-white p-8 rounded-xl shadow-xl border-b-4 border-[#D4AF37] flex flex-col items-center text-center hover:-translate-y-2 transition-transform">
                                <div className="text-[#1A3C34] mb-4 bg-[#E8EFE6] p-4 rounded-full">{item.icon}</div>
                                <h3 className="text-xl font-bold text-[#1A3C34] mb-2">{item.title}</h3>
                                <p className="text-gray-600 text-sm">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <WelcomeSection setActivePage={setActivePage} />

            {/* Video / Virtual Tour CTA */}
            <section className="py-20 bg-[url('https://images.unsplash.com/photo-1596627685698-c9172d733956?q=80&w=1974')] bg-cover bg-fixed relative">
                <div className="absolute inset-0 bg-[#1A3C34]/80"></div>
                <div className="container mx-auto px-6 relative z-10 text-center text-white">
                    <h2 className="text-[#D4AF37] font-bold tracking-widest uppercase text-sm mb-4">Virtual Tour</h2>
                    <h3 className="text-3xl md:text-5xl font-serif font-bold mb-8">Jelajahi Kampus Hijau Kami</h3>
                    <button className="w-20 h-20 bg-white/20 backdrop-blur rounded-full flex items-center justify-center mx-auto hover:scale-110 transition-transform cursor-pointer border-2 border-white/50 mb-6 group">
                        <Play size={32} fill="white" className="ml-1 group-hover:text-[#D4AF37] transition-colors" />
                    </button>
                    <p className="text-gray-300">Tonton video profil 3 menit</p>
                </div>
            </section>

            {/* Programs Preview */}
            <section id="programs" className="py-24 bg-[#FDFBF7]">
                <div className="container mx-auto px-6">
                    <SectionTitle subtitle="Program Unggulan" title="Jalur Pendidikan" />
                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { title: "Tahfidz Al-Qur'an", desc: "Hafalan 30 Juz bersanad.", icon: <Star /> },
                            { title: "Kitab Kuning", desc: "Pendalaman literatur klasik.", icon: <BookOpen /> },
                            { title: "Sains & Teknologi", desc: "STEM dan Riset Ilmiah.", icon: <Globe /> }
                        ].map((p, idx) => (
                            <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all border-t-4 border-[#1A3C34] group">
                                <div className="w-12 h-12 bg-[#E8EFE6] rounded-lg flex items-center justify-center text-[#1A3C34] mb-4 group-hover:bg-[#1A3C34] group-hover:text-[#D4AF37] transition-colors">{p.icon}</div>
                                <h4 className="text-xl font-bold text-[#1A3C34] mb-2">{p.title}</h4>
                                <p className="text-gray-600 mb-4">{p.desc}</p>
                                <button className="text-[#D4AF37] font-bold text-sm flex items-center group-hover:translate-x-2 transition-transform">Detail <ChevronRight size={14} /></button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <StatsSection />
            <AgendaSection />
            <TestimonialSection />

            {/* Call to Action for News */}
            <section className="py-20 bg-[#1A3C34] text-white text-center">
                <div className="container mx-auto px-6">
                    <h2 className="text-3xl font-serif font-bold mb-4">Ingin Bergabung Bersama Kami?</h2>
                    <p className="mb-8 text-gray-300 max-w-xl mx-auto">Pendaftaran Santri Baru Tahun Ajaran 2025/2026 telah dibuka. Segera amankan kursi untuk putra-putri Anda.</p>
                    <div className="flex justify-center gap-4">
                        <button onClick={() => setActivePage('register')} className="bg-[#D4AF37] text-[#1A3C34] px-8 py-3 rounded-full font-bold hover:bg-white transition-colors">
                            Daftar Sekarang
                        </button>
                        <button onClick={() => setActivePage('news')} className="border border-white text-white px-8 py-3 rounded-full font-bold hover:bg-white hover:text-[#1A3C34] transition-colors">
                            Baca Berita
                        </button>
                    </div>
                </div>
            </section>
        </>
    );
};

// 3. New Page: Registration Form
const RegistrationPage = () => {
    const [step, setStep] = useState(1);

    return (
        <div className="pt-32 pb-20 bg-[#E8EFE6] min-h-screen">
            <div className="container mx-auto px-6 max-w-4xl">
                <SectionTitle subtitle="Penerimaan Santri Baru" title="Formulir Pendaftaran Online" />

                <div className="bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row">
                    {/* Sidebar Steps */}
                    <div className="bg-[#1A3C34] p-8 md:w-1/3 text-white">
                        <h4 className="text-xl font-bold mb-6 font-serif">Tahapan Pendaftaran</h4>
                        <div className="space-y-6">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className={`flex items-center space-x-4 ${step === i ? 'opacity-100' : 'opacity-50'}`}>
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${step === i ? 'bg-[#D4AF37] border-[#D4AF37] text-[#1A3C34]' : 'border-white text-white'}`}>
                                        {step > i ? <CheckCircle size={16} /> : i}
                                    </div>
                                    <span className="font-medium">
                                        {i === 1 ? 'Data Diri Santri' : i === 2 ? 'Data Orang Tua' : 'Konfirmasi'}
                                    </span>
                                </div>
                            ))}
                        </div>
                        <div className="mt-12 p-4 bg-[#2D5A4C] rounded-xl text-sm leading-relaxed">
                            <p className="mb-2 font-bold text-[#D4AF37]">Informasi:</p>
                            <p>Pastikan data yang dimasukkan sesuai dengan Kartu Keluarga (KK) dan Akta Kelahiran.</p>
                        </div>
                    </div>

                    {/* Form Content */}
                    <div className="p-8 md:w-2/3">
                        {step === 1 && (
                            <div className="space-y-4 animate-fadeIn">
                                <h4 className="text-xl font-bold text-[#1A3C34] mb-4">Identitas Calon Santri</h4>
                                <div className="grid md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Nama Lengkap</label>
                                        <input type="text" className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] outline-none transition-all" placeholder="Sesuai Akta Kelahiran" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">NISN</label>
                                        <input type="number" className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] outline-none transition-all" placeholder="Nomor Induk Siswa Nasional" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Tempat, Tanggal Lahir</label>
                                    <div className="grid grid-cols-2 gap-4">
                                        <input type="text" className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] outline-none" placeholder="Kota Lahir" />
                                        <input type="date" className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] outline-none" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Program Pilihan</label>
                                    <select className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] outline-none bg-white">
                                        <option>Reguler (SMP-SMA)</option>
                                        <option>Tahfidz Intensif</option>
                                        <option>Kitab Kuning (Takhassus)</option>
                                    </select>
                                </div>
                                <div className="pt-4 flex justify-end">
                                    <button onClick={() => setStep(2)} className="bg-[#1A3C34] text-white px-6 py-2 rounded-lg hover:bg-[#142e28] transition-colors flex items-center">Lanjut <ChevronRight size={16} className="ml-2" /></button>
                                </div>
                            </div>
                        )}

                        {step === 2 && (
                            <div className="space-y-4 animate-fadeIn">
                                <h4 className="text-xl font-bold text-[#1A3C34] mb-4">Data Wali Santri</h4>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Nama Ayah Kandung</label>
                                    <input type="text" className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] outline-none" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Nama Ibu Kandung</label>
                                    <input type="text" className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] outline-none" />
                                </div>
                                <div className="grid md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">No. WhatsApp Aktif</label>
                                        <input type="tel" className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] outline-none" placeholder="08xxxxxxxx" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                                        <input type="email" className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] outline-none" />
                                    </div>
                                </div>
                                <div className="pt-4 flex justify-between">
                                    <button onClick={() => setStep(1)} className="text-gray-500 hover:text-[#1A3C34]">Kembali</button>
                                    <button onClick={() => setStep(3)} className="bg-[#1A3C34] text-white px-6 py-2 rounded-lg hover:bg-[#142e28] transition-colors flex items-center">Lanjut <ChevronRight size={16} className="ml-2" /></button>
                                </div>
                            </div>
                        )}

                        {step === 3 && (
                            <div className="space-y-6 animate-fadeIn text-center">
                                <div className="w-20 h-20 bg-[#E8EFE6] rounded-full flex items-center justify-center mx-auto text-[#1A3C34]">
                                    <FileText size={40} />
                                </div>
                                <div>
                                    <h4 className="text-xl font-bold text-[#1A3C34]">Konfirmasi Data</h4>
                                    <p className="text-gray-600 mt-2">Pastikan seluruh data yang Anda masukkan sudah benar sebelum mengirim formulir.</p>
                                </div>
                                <div className="bg-yellow-50 border border-[#D4AF37]/30 p-4 rounded-lg text-sm text-left text-gray-700">
                                    <p>Dengan menekan tombol Daftar, saya menyatakan bahwa data yang diisi adalah benar dan dapat dipertanggungjawabkan.</p>
                                </div>
                                <div className="pt-4 flex justify-between items-center">
                                    <button onClick={() => setStep(2)} className="text-gray-500 hover:text-[#1A3C34]">Kembali</button>
                                    <button
                                        onClick={() => alert("Terima kasih! Data pendaftaran berhasil dikirim. Panitia akan menghubungi Anda via WhatsApp.")}
                                        className="bg-[#D4AF37] text-[#1A3C34] px-8 py-3 rounded-lg font-bold hover:bg-[#b5952f] transition-all w-2/3"
                                    >
                                        Kirim Pendaftaran
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

// 4. New Page: News (Berita)
const NewsPage = () => {
    const news = [
        {
            title: "Kunjungan Syekh dari Al-Azhar Mesir",
            date: "25 Nov 2024",
            category: "Kunjungan",
            img: "https://images.unsplash.com/photo-1574958269340-fa927503f3dd?q=80&w=1948&auto=format&fit=crop",
            desc: "Membangun kerjasama pendidikan internasional dan daurah kitab turats bersama masayikh Al-Azhar."
        },
        {
            title: "Santri Al-Hidayah Raih Emas Olimpiade Sains",
            date: "20 Nov 2024",
            category: "Prestasi",
            img: "https://images.unsplash.com/photo-1567168544813-cc03465b4fa8?q=80&w=1974&auto=format&fit=crop",
            desc: "Delegasi santri berhasil mengharumkan nama pondok di kancah nasional dalam bidang Fisika dan Matematika."
        },
        {
            title: "Penerimaan Santri Baru Gelombang 1 Dibuka",
            date: "15 Nov 2024",
            category: "Informasi",
            img: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=2070&auto=format&fit=crop",
            desc: "Segera daftarkan putra-putri Anda. Kuota terbatas untuk program Tahfidz dan Kitab."
        },
        {
            title: "Pelatihan Digital Marketing untuk Santri Preneur",
            date: "10 Nov 2024",
            category: "Ekstrakurikuler",
            img: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop",
            desc: "Membekali santri dengan kemampuan wirausaha di era digital tanpa meninggalkan identitas santri."
        }
    ];

    return (
        <div className="pt-32 pb-20 bg-[#FDFBF7] min-h-screen">
            <div className="container mx-auto px-6">
                <SectionTitle subtitle="Kabar Pesantren" title="Berita & Artikel Terkini" />

                {/* Featured News */}
                <div className="mb-12 relative rounded-2xl overflow-hidden shadow-xl group cursor-pointer h-96">
                    <img src="https://images.unsplash.com/photo-1511818966892-d7d671e672a2?q=80&w=2071&auto=format&fit=crop" alt="Featured" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1A3C34] via-transparent to-transparent opacity-90"></div>
                    <div className="absolute bottom-0 left-0 p-8 md:p-12">
                        <span className="bg-[#D4AF37] text-[#1A3C34] px-3 py-1 rounded text-xs font-bold uppercase tracking-wider mb-3 inline-block">Kegiatan Utama</span>
                        <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4">Wisuda Akbar Hafidz 30 Juz Angkatan ke-15</h2>
                        <div className="flex items-center text-gray-300 text-sm space-x-4">
                            <span className="flex items-center"><Calendar size={14} className="mr-2" /> 27 Nov 2024</span>
                            <span className="flex items-center"><User size={14} className="mr-2" /> Admin Pondok</span>
                        </div>
                    </div>
                </div>

                {/* Grid News */}
                <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-10">
                    {news.map((item, idx) => (
                        <div key={idx} className="flex flex-col md:flex-row bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 h-full">
                            <div className="md:w-2/5 relative h-48 md:h-auto overflow-hidden">
                                <img src={item.img} alt={item.title} className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
                                <div className="absolute top-4 left-4 bg-[#1A3C34] text-white text-xs px-2 py-1 rounded">
                                    {item.category}
                                </div>
                            </div>
                            <div className="p-6 md:w-3/5 flex flex-col justify-between">
                                <div>
                                    <div className="flex items-center text-gray-500 text-xs mb-3 space-x-2">
                                        <Calendar size={12} />
                                        <span>{item.date}</span>
                                    </div>
                                    <h3 className="text-lg font-bold text-[#1A3C34] mb-3 hover:text-[#D4AF37] cursor-pointer line-clamp-2">{item.title}</h3>
                                    <p className="text-gray-600 text-sm line-clamp-3 mb-4">{item.desc}</p>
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
    );
};

// 5. New Page: Gallery
const GalleryPage = () => {
    const images = [
        { src: "https://images.unsplash.com/photo-1576759082457-48f8c4740e53?q=80&w=2070", cat: "Kegiatan" },
        { src: "https://images.unsplash.com/photo-1606761568499-6d2451b23c66?q=80&w=1974", cat: "Kelas" },
        { src: "https://images.unsplash.com/photo-1596627685698-c9172d733956?q=80&w=1974", cat: "Fasilitas" },
        { src: "https://images.unsplash.com/photo-1457195740896-7f345efef228?q=80&w=2072", cat: "Ekstrakurikuler" },
        { src: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=2069", cat: "Fasilitas" },
        { src: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070", cat: "Ekstrakurikuler" },
    ];

    return (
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
                    {images.map((img, idx) => (
                        <div key={idx} className="break-inside-avoid relative group rounded-2xl overflow-hidden shadow-lg cursor-pointer">
                            <img src={img.src} alt="Gallery" className="w-full h-auto transform transition-transform duration-700 group-hover:scale-110" />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <div className="bg-white/20 backdrop-blur-md p-3 rounded-full text-white">
                                    <ImageIcon size={24} />
                                </div>
                            </div>
                            <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
                                <span className="text-white text-xs font-bold bg-[#D4AF37] px-2 py-1 rounded">{img.cat}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

// 6. New Page: About (Tentang Pondok)
const AboutPage = () => {
    return (
        <div className="pt-32 pb-20 bg-[#FDFBF7] min-h-screen">
            <div className="container mx-auto px-6">
                <SectionTitle subtitle="Profil Lembaga" title="Mengenal Al-Hidayah Global" />

                {/* Mudir Profile */}
                <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl mb-16 border-l-8 border-[#D4AF37] flex flex-col md:flex-row items-center gap-10">
                    <div className="md:w-1/3 relative">
                        <div className="w-64 h-64 mx-auto rounded-full overflow-hidden border-4 border-[#1A3C34] p-1 shadow-2xl">
                            <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1888&auto=format&fit=crop" alt="Kyai Pimpinan" className="w-full h-full object-cover rounded-full" />
                        </div>
                        <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 bg-[#1A3C34] text-[#D4AF37] px-6 py-2 rounded-full font-bold whitespace-nowrap shadow-lg text-sm">
                            KH. Abdullah Azzam, Lc. MA
                        </div>
                    </div>
                    <div className="md:w-2/3 text-center md:text-left">
                        <h3 className="text-2xl font-serif font-bold text-[#1A3C34] mb-4">Sambutan Pimpinan Pondok</h3>
                        <p className="text-gray-600 italic mb-6 leading-relaxed">
                            "Pondok Pesantren Al-Hidayah Global hadir sebagai jawaban atas tantangan zaman. Kami tidak hanya mencetak penghafal Al-Qur'an, tetapi juga generasi yang memahami sains dan teknologi, serta memiliki adab yang luhur. Kami percaya bahwa Islam dan Modernitas dapat berjalan beriringan untuk membangun peradaban yang lebih baik."
                        </p>
                        <img src="https://upload.wikimedia.org/wikipedia/commons/e/e4/Signature_sample.svg" alt="Tanda Tangan" className="h-12 opacity-50 mx-auto md:mx-0" />
                    </div>
                </div>

                {/* Visi Misi */}
                <div className="grid md:grid-cols-2 gap-10 mb-16">
                    <div className="bg-[#1A3C34] text-white p-10 rounded-3xl relative overflow-hidden">
                        <Star className="absolute top-4 right-4 text-[#D4AF37] opacity-20 w-32 h-32" />
                        <h4 className="text-2xl font-serif font-bold mb-6 border-b border-[#D4AF37] pb-2 inline-block">Visi Kami</h4>
                        <p className="text-lg font-light leading-relaxed">
                            "Menjadi Lembaga Pendidikan Islam Terdepan dalam Mencetak Kader Pemimpin Umat yang Hafidz Qur'an, Berakhlak Mulia, dan Berwawasan Global pada tahun 2030."
                        </p>
                    </div>
                    <div className="bg-white p-10 rounded-3xl shadow-lg border border-gray-100">
                        <h4 className="text-2xl font-serif font-bold text-[#1A3C34] mb-6 border-b border-[#D4AF37] pb-2 inline-block">Misi Kami</h4>
                        <ul className="space-y-4">
                            {[
                                "Menyelenggarakan pendidikan Tahfidz Al-Qur'an yang mutqin.",
                                "Mengintegrasikan kurikulum pesantren dengan sains modern.",
                                "Menanamkan nilai-nilai adab dan akhlakul karimah.",
                                "Mengembangkan potensi bahasa asing (Arab & Inggris).",
                                "Membekali santri dengan skill kepemimpinan dan entrepreneurship."
                            ].map((item, i) => (
                                <li key={i} className="flex items-start space-x-3 text-gray-700">
                                    <Award size={20} className="text-[#D4AF37] flex-shrink-0 mt-1" />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* History / Sejarah Singkat */}
                <div className="bg-[#E8EFE6] rounded-3xl p-10 md:p-16 text-center">
                    <h4 className="text-2xl font-serif font-bold text-[#1A3C34] mb-6">Sejarah Singkat</h4>
                    <p className="text-gray-700 leading-relaxed max-w-4xl mx-auto">
                        Berdiri sejak tahun 1998, Pondok Pesantren Al-Hidayah berawal dari sebuah majelis taklim kecil di kaki Gunung Merapi. Dengan semangat wakaf dan gotong royong umat, kini Al-Hidayah telah berkembang menjadi lembaga pendidikan modern yang menaungi lebih dari 1.500 santri dari berbagai pelosok nusantara. Transformasi menjadi "Global" pada tahun 2015 menandai komitmen kami untuk membuka wawasan santri ke kancah internasional tanpa mencabut akar tradisi keislaman yang kuat.
                    </p>
                </div>

            </div>
        </div>
    );
};

// 7. Footer (Shared)
const Footer = () => {
    return (
        <footer className="bg-[#112722] text-gray-300 pt-20 pb-10 border-t border-[#1A3C34]">
            <div className="container mx-auto px-6 grid md:grid-cols-4 gap-12 mb-16">
                <div>
                    <div className="flex items-center space-x-2 mb-6">
                        <div className="w-8 h-8 bg-[#D4AF37] rounded-tr-lg rounded-bl-lg flex items-center justify-center">
                            <span className="text-[#1A3C34] font-bold text-sm">AH</span>
                        </div>
                        <span className="font-serif text-xl font-bold text-white">Al-Hidayah Global</span>
                    </div>
                    <p className="text-sm leading-relaxed mb-6">
                        Membangun peradaban Islam yang rahmatan lil 'alamin melalui pendidikan berkualitas, berkarakter, dan berwawasan masa depan.
                    </p>
                    <div className="flex space-x-4">
                        <a href="#" className="w-10 h-10 rounded-full bg-[#1A3C34] flex items-center justify-center hover:bg-[#D4AF37] hover:text-[#1A3C34] transition-colors"><Instagram size={18} /></a>
                        <a href="#" className="w-10 h-10 rounded-full bg-[#1A3C34] flex items-center justify-center hover:bg-[#D4AF37] hover:text-[#1A3C34] transition-colors"><Facebook size={18} /></a>
                        <a href="#" className="w-10 h-10 rounded-full bg-[#1A3C34] flex items-center justify-center hover:bg-[#D4AF37] hover:text-[#1A3C34] transition-colors"><Youtube size={18} /></a>
                    </div>
                </div>

                <div>
                    <h4 className="text-white font-bold mb-6">Tautan Cepat</h4>
                    <ul className="space-y-3 text-sm">
                        <li><a href="#" className="hover:text-[#D4AF37] transition-colors">Profil Pondok</a></li>
                        <li><a href="#" className="hover:text-[#D4AF37] transition-colors">Pendaftaran (PSB)</a></li>
                        <li><a href="#" className="hover:text-[#D4AF37] transition-colors">Berita & Artikel</a></li>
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
                            <span>Jl. Damai Sejahtera No. 99, Kaliurang, Yogyakarta</span>
                        </li>
                        <li className="flex items-center space-x-3">
                            <Phone className="text-[#D4AF37] flex-shrink-0" size={18} />
                            <span>+62 812-3456-7890</span>
                        </li>
                        <li className="flex items-center space-x-3">
                            <Mail className="text-[#D4AF37] flex-shrink-0" size={18} />
                            <span>info@alhidayah-global.sch.id</span>
                        </li>
                    </ul>
                </div>
            </div>
            <div className="border-t border-gray-800 pt-8 text-center text-xs text-gray-500">
                <p>&copy; 2024 Pondok Pesantren Al-Hidayah Global. All Rights Reserved.</p>
            </div>
        </footer>
    );
};

// --- Main App Switcher ---
const App = () => {
    const [activePage, setActivePage] = useState('home');

    const renderContent = () => {
        switch (activePage) {
            case 'home': return <LandingPage setActivePage={setActivePage} />;
            case 'register': return <RegistrationPage />;
            case 'news': return <NewsPage />;
            case 'gallery': return <GalleryPage />;
            case 'about': return <AboutPage />;
            default: return <LandingPage setActivePage={setActivePage} />;
        }
    };

    return (
        <div className="font-sans antialiased text-gray-800 bg-[#FDFBF7] min-h-screen flex flex-col justify-between">
            <Navbar activePage={activePage} setActivePage={setActivePage} />
            <main className="flex-grow">
                {renderContent()}
            </main>
            <Footer />
        </div>
    );
};

export default App;