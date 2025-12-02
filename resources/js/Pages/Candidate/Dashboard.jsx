import React from 'react';
import { Head, useForm, Link } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import { FileText, CheckCircle, Clock, XCircle, LogOut } from 'lucide-react';

const Dashboard = ({ candidate }) => {
    const { post } = useForm();

    const handleLogout = () => {
        post('/logout-candidate');
    };

    const getStatusBadge = (status) => {
        switch (status) {
            case 'verified':
            case 'accepted':
                return <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-bold flex items-center gap-2"><CheckCircle size={16} /> Terverifikasi</span>;
            case 'rejected':
                return <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-bold flex items-center gap-2"><XCircle size={16} /> Ditolak</span>;
            default:
                return <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-bold flex items-center gap-2"><Clock size={16} /> Menunggu Verifikasi</span>;
        }
    };

    return (
        <AppLayout>
            <Head title="Dashboard Calon Santri" />

            <div className="bg-[#FDFBF7] py-20 min-h-screen">
                <div className="container mx-auto px-6">
                    <div className="flex justify-between items-center mb-8">
                        <div>
                            <h1 className="text-3xl font-serif font-bold text-[#1A3C34]">Halo, {candidate.name}</h1>
                            <p className="text-gray-600">No. Pendaftaran: <span className="font-mono font-bold">{candidate.registration_number}</span></p>
                        </div>
                        <button onClick={handleLogout} className="flex items-center gap-2 text-red-600 hover:text-red-800 font-bold transition-colors">
                            <LogOut size={20} /> Keluar
                        </button>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {/* Status Card */}
                        <div className="bg-white p-6 rounded-xl shadow-lg border-t-4 border-[#D4AF37]">
                            <h3 className="text-xl font-bold text-[#1A3C34] mb-4">Status Pendaftaran</h3>
                            <div className="flex flex-col gap-4">
                                <div className="flex justify-between items-center border-b pb-2">
                                    <span className="text-gray-600">Status Data</span>
                                    {getStatusBadge(candidate.status)}
                                </div>
                                <div className="flex justify-between items-center border-b pb-2">
                                    <span className="text-gray-600">Status Pembayaran</span>
                                    {getStatusBadge(candidate.payment_status === 'paid' ? 'verified' : 'pending')}
                                </div>
                            </div>
                        </div>

                        {/* Payment Info */}
                        <div className="bg-white p-6 rounded-xl shadow-lg border-t-4 border-[#1A3C34] md:col-span-2">
                            <h3 className="text-xl font-bold text-[#1A3C34] mb-4">Informasi Pembayaran</h3>
                            <div className="bg-gray-50 p-4 rounded-lg mb-4">
                                <p className="text-gray-600 mb-2">Silakan transfer biaya pendaftaran sebesar <span className="font-bold text-[#1A3C34]">Rp 250.000</span> ke rekening berikut:</p>
                                <div className="flex items-center gap-4">
                                    <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Bank_Central_Asia.svg/2560px-Bank_Central_Asia.svg.png" alt="BCA" className="h-8" />
                                    <div>
                                        <p className="font-bold text-lg">1234-5678-90</p>
                                        <p className="text-sm text-gray-600">a.n. Yayasan Pondok Pesantren</p>
                                    </div>
                                </div>
                            </div>

                            {candidate.payment_status === 'unpaid' && (
                                <div className="text-center p-8 border-2 border-dashed border-gray-300 rounded-lg">
                                    <p className="text-gray-500 mb-4">Belum ada bukti pembayaran yang diunggah.</p>
                                    <button className="bg-[#1A3C34] text-white px-6 py-2 rounded-lg font-bold hover:bg-[#142e28] transition-colors">
                                        Unggah Bukti Pembayaran
                                    </button>
                                </div>
                            )}

                            {candidate.payment_status === 'pending' && (
                                <div className="bg-yellow-50 p-4 rounded-lg text-yellow-800 flex items-center gap-3">
                                    <Clock size={20} />
                                    <p>Bukti pembayaran sedang diverifikasi oleh admin. Mohon tunggu 1x24 jam.</p>
                                </div>
                            )}

                            {candidate.payment_status === 'paid' && (
                                <div className="bg-green-50 p-4 rounded-lg text-green-800 flex items-center gap-3">
                                    <CheckCircle size={20} />
                                    <p>Pembayaran berhasil diverifikasi. Anda dapat mengunduh kartu pendaftaran.</p>
                                </div>
                            )}
                        </div>

                        {/* Download Card */}
                        {candidate.payment_status === 'paid' && (
                            <div className="md:col-span-3 bg-[#1A3C34] text-white p-8 rounded-xl shadow-lg flex flex-col md:flex-row items-center justify-between gap-6">
                                <div>
                                    <h3 className="text-2xl font-bold mb-2">Kartu Tanda Peserta</h3>
                                    <p className="text-gray-300">Unduh dan cetak kartu ini sebagai bukti pendaftaran yang sah.</p>
                                </div>
                                <a href="/candidate/download-card" className="bg-[#D4AF37] text-[#1A3C34] px-8 py-3 rounded-lg font-bold hover:bg-[#b5952f] transition-all flex items-center gap-2 shadow-lg transform hover:scale-105">
                                    <FileText size={20} /> Download Kartu PDF
                                </a>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
};

export default Dashboard;
