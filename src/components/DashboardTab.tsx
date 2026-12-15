import React from 'react';
import { SCHOOL_INFO, RAPOR_PENDIDIKAN_RECOMMENDATIONS, RkasItem } from '../data/rkasData';
import { Award, BookOpen, ShieldCheck, HeartHandshake, TrendingUp, DollarSign, CheckCircle2, ArrowRight } from 'lucide-react';

interface DashboardTabProps {
  rkasItems: RkasItem[];
  setActiveTab: (tab: string) => void;
}

export const DashboardTab: React.FC<DashboardTabProps> = ({ rkasItems, setActiveTab }) => {
  const totalBudget = rkasItems.reduce((acc, item) => acc + item.total, 0);

  const formatRupiah = (val: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(val);
  };

  // Group by category
  const categoryTotals = rkasItems.reduce((acc: Record<string, number>, item) => {
    acc[item.kategori] = (acc[item.kategori] || 0) + item.total;
    return acc;
  }, {});

  const categories = [
    { name: 'Kualitas Pembelajaran', icon: BookOpen, color: 'bg-blue-500' },
    { name: 'Literasi', icon: TrendingUp, color: 'bg-indigo-500' },
    { name: 'Numerasi', icon: TrendingUp, color: 'bg-purple-500' },
    { name: 'Iklim Keamanan', icon: ShieldCheck, color: 'bg-emerald-500' },
    { name: 'Iklim Kebinekaan', icon: Award, color: 'bg-amber-500' },
    { name: 'Karakter', icon: HeartHandshake, color: 'bg-rose-500' },
  ];

  return (
    <div className="space-y-6 pb-12">
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-2xl p-6 sm:p-8 text-white shadow-xl border border-slate-800 relative overflow-hidden">
        <div className="absolute right-0 top-0 transform translate-x-12 -translate-y-12 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl">
          <div className="flex items-center space-x-2 text-emerald-400 text-sm font-semibold mb-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>Perencanaan Anggaran Satuan Pendidikan (RKAS) Tahun 2027</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white mb-3">
            Rencana Kerja dan Anggaran Sekolah {SCHOOL_INFO.name}
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
            Penyusunan RKAS ini didasarkan langsung pada Lembar Rekomendasi Prioritas Rapor Pendidikan {SCHOOL_INFO.tahunRujukan} (NPSN: {SCHOOL_INFO.npsn}). Seluruh kegiatan benahi dan inspirasi prioritas telah diterjemahkan ke dalam Lembar Kerja Rancangan ARKAS untuk efisiensi mutu pendidikan.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setActiveTab('rkas')}
              className="bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-2.5 rounded-xl font-medium text-sm transition flex items-center space-x-2 shadow-lg shadow-emerald-900/30"
            >
              <span>Buka Lembar Kerja ARKAS</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => setActiveTab('rekomendasi')}
              className="bg-slate-800/80 hover:bg-slate-700 text-slate-200 px-5 py-2.5 rounded-xl font-medium text-sm transition border border-slate-700"
            >
              <span>Lihat 12 Rekomendasi PBD</span>
            </button>
          </div>
        </div>
      </div>

      {/* Quick Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-slate-500 dark:text-slate-400">Total Anggaran Rencana</span>
            <div className="p-2.5 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 rounded-xl">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white mb-1">
            {formatRupiah(totalBudget)}
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center space-x-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
            <span>Sumber Dana: {SCHOOL_INFO.sumberDana}</span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-slate-500 dark:text-slate-400">Total Program RKAS</span>
            <div className="p-2.5 bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 rounded-xl">
              <BookOpen className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white mb-1">
            {rkasItems.length} Kegiatan Rinci
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400">
            Terintegrasi dengan 12 Akar Masalah
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-slate-500 dark:text-slate-400">Fokus Rapor Pendidikan</span>
            <div className="p-2.5 bg-purple-50 dark:bg-purple-950/50 text-purple-600 dark:text-purple-400 rounded-xl">
              <Award className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white mb-1">
            {RAPOR_PENDIDIKAN_RECOMMENDATIONS.length} Prioritas PBD
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400">
            Literasi, Numerasi, Karakter, & Iklim
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-slate-500 dark:text-slate-400">Status Satuan Pendidikan</span>
            <div className="p-2.5 bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400 rounded-xl">
              <ShieldCheck className="w-5 h-5" />
            </div>
          </div>
          <div className="text-lg font-bold text-slate-900 dark:text-white mb-1 truncate">
            {SCHOOL_INFO.name}
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400">
            {SCHOOL_INFO.kabupaten}, {SCHOOL_INFO.provinsi}
          </div>
        </div>
      </div>

      {/* Budget Allocation by Category */}
      <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
          Alokasi Anggaran Berdasarkan Kategori Prioritas
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, idx) => {
            const amount = categoryTotals[cat.name] || 0;
            const percentage = totalBudget > 0 ? Math.round((amount / totalBudget) * 100) : 0;
            const Icon = cat.icon;

            return (
              <div key={idx} className="p-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-lg text-white ${cat.color}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">{cat.name}</span>
                  </div>
                  <span className="text-xs font-bold text-slate-500 dark:text-slate-400">{percentage}%</span>
                </div>
                <div className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                  {formatRupiah(amount)}
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${cat.color}`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* School Recommendations Summary Table Preview */}
      <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Ringkasan Rekomendasi Prioritas Rapor Pendidikan (12 Akar Masalah)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Rujukan utama penyusunan kegiatan dan anggaran ARKAS SMP Negeri 7 Sentani Tahun 2027
            </p>
          </div>
          <button
            onClick={() => setActiveTab('rekomendasi')}
            className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center space-x-1"
          >
            <span>Lihat Semua Detail</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-b border-slate-200 dark:border-slate-700">
              <tr>
                <th className="px-4 py-3 font-semibold w-16">No</th>
                <th className="px-4 py-3 font-semibold">Indikator Prioritas</th>
                <th className="px-4 py-3 font-semibold">Capaian & Skor</th>
                <th className="px-4 py-3 font-semibold">Akar Masalah</th>
                <th className="px-4 py-3 font-semibold">Kegiatan Benahi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {RAPOR_PENDIDIKAN_RECOMMENDATIONS.slice(0, 5).map((rec) => (
                <tr key={rec.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition">
                  <td className="px-4 py-3 font-medium text-slate-600 dark:text-slate-400">#{rec.id}</td>
                  <td className="px-4 py-3 font-semibold text-slate-900 dark:text-white">{rec.indikatorUtama}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                      rec.capaian.includes('Baik')
                        ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                        : 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300'
                    }`}>
                      {rec.capaian}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300 text-xs">{rec.akarMasalahLevel2}</td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300 text-xs truncate max-w-xs">{rec.kegiatanBenahi}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
