import React from 'react';
import { SCHOOL_INFO } from '../data/rkasData';
import { Building2, FileSpreadsheet, LayoutDashboard, Sparkles, BookOpen, Printer } from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  totalBudget: number;
  itemCount: number;
  onOpenPrint: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  totalBudget,
  itemCount,
  onOpenPrint,
}) => {
  const formatRupiah = (val: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(val);
  };

  return (
    <header className="bg-slate-900 text-white shadow-xl sticky top-0 z-40 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* School Identity */}
          <div className="flex items-center space-x-3">
            <div className="bg-emerald-600 p-2.5 rounded-xl shadow-inner flex items-center justify-center text-white font-bold text-xl">
              <Building2 className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="bg-emerald-500/20 text-emerald-400 text-xs font-semibold px-2.5 py-0.5 rounded-full border border-emerald-500/30">
                  NPSN: {SCHOOL_INFO.npsn}
                </span>
                <span className="bg-blue-500/20 text-blue-400 text-xs font-semibold px-2.5 py-0.5 rounded-full border border-blue-500/30">
                  Tahun Anggaran {SCHOOL_INFO.tahunAnggaran}
                </span>
              </div>
              <h1 className="text-lg sm:text-xl font-bold tracking-tight text-white mt-0.5">
                {SCHOOL_INFO.name}
              </h1>
              <p className="text-xs text-slate-400">
                Aplikasi Perencanaan RKAS Berbasis Rujukan Rapor Pendidikan {SCHOOL_INFO.tahunRujukan}
              </p>
            </div>
          </div>

          {/* Quick Stats & Print */}
          <div className="hidden lg:flex items-center space-x-6">
            <div className="bg-slate-800/80 px-4 py-2 rounded-lg border border-slate-700">
              <span className="block text-xs text-slate-400">Total Program RKAS</span>
              <span className="text-sm font-semibold text-emerald-400">{itemCount} Kegiatan Rinci</span>
            </div>
            <div className="bg-slate-800/80 px-4 py-2 rounded-lg border border-slate-700">
              <span className="block text-xs text-slate-400">Total Anggaran 2027</span>
              <span className="text-sm font-bold text-amber-400">{formatRupiah(totalBudget)}</span>
            </div>
            <button
              onClick={onOpenPrint}
              className="flex items-center space-x-2 bg-slate-700 hover:bg-slate-600 text-white px-3.5 py-2 rounded-lg text-sm font-medium transition shadow-sm border border-slate-600"
            >
              <Printer className="w-4 h-4" />
              <span>Cetak / Lembar Kerja</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex space-x-1 overflow-x-auto pb-3 pt-1 border-t border-slate-800">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition whitespace-nowrap ${
              activeTab === 'dashboard'
                ? 'bg-emerald-600 text-white shadow'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>Dashboard & Ringkasan</span>
          </button>

          <button
            onClick={() => setActiveTab('rekomendasi')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition whitespace-nowrap ${
              activeTab === 'rekomendasi'
                ? 'bg-emerald-600 text-white shadow'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Rekomendasi Rapor Pendidikan</span>
          </button>

          <button
            onClick={() => setActiveTab('rkas')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition whitespace-nowrap ${
              activeTab === 'rkas'
                ? 'bg-emerald-600 text-white shadow'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>Lembar Kerja RKAS 2027</span>
          </button>

          <button
            onClick={() => setActiveTab('ai-advisor')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition whitespace-nowrap ${
              activeTab === 'ai-advisor'
                ? 'bg-emerald-600 text-white shadow'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>AI Budget Advisor & Analisis</span>
          </button>
        </div>
      </div>
    </header>
  );
};
