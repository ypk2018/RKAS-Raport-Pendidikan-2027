import React, { useState } from 'react';
import { RAPOR_PENDIDIKAN_RECOMMENDATIONS, RecommendationItem, RkasItem } from '../data/rkasData';
import { Search, ExternalLink, PlusCircle, CheckCircle, Lightbulb, ArrowUpRight } from 'lucide-react';

interface RekomendasiTabProps {
  onAddRkasFromRecommendation: (rec: RecommendationItem, selectedArkasOption: string) => void;
  rkasItems: RkasItem[];
  setActiveTab: (tab: string) => void;
}

export const RekomendasiTab: React.FC<RekomendasiTabProps> = ({
  onAddRkasFromRecommendation,
  rkasItems,
  setActiveTab,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('ALL');
  const [selectedRecForModal, setSelectedRecForModal] = useState<RecommendationItem | null>(null);
  const [chosenArkasOption, setChosenArkasOption] = useState('');

  const filteredRecs = RAPOR_PENDIDIKAN_RECOMMENDATIONS.filter((rec) => {
    const matchesSearch =
      rec.indikatorUtama.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rec.akarMasalahLevel2.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rec.kegiatanBenahi.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (filterCategory === 'ALL') return matchesSearch;
    return matchesSearch && rec.indikatorUtama.toLowerCase().includes(filterCategory.toLowerCase());
  });

  const handleOpenAddModal = (rec: RecommendationItem) => {
    setSelectedRecForModal(rec);
    setChosenArkasOption(rec.kegiatanArkasOptions[0] || '');
  };

  const handleConfirmAdd = () => {
    if (selectedRecForModal && chosenArkasOption) {
      onAddRkasFromRecommendation(selectedRecForModal, chosenArkasOption);
      setSelectedRecForModal(null);
      setActiveTab('rkas');
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header section */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Rekomendasi Prioritas PBD SMP Negeri 7 Sentani Tahun 2026
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            12 Pasangan indikator prioritas dengan akar masalah, kegiatan benahi, inspirasi, dan padanan ARKAS.
          </p>
        </div>
        <div className="flex items-center space-x-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-72">
            <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Cari indikator atau kegiatan..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-900 dark:text-white"
            />
          </div>
        </div>
      </div>

      {/* Filter Chips */}
      <div className="flex flex-wrap gap-2">
        {['ALL', 'Pembelajaran', 'Keamanan', 'Numerasi', 'Literasi', 'Kebinekaan', 'Karakter'].map((cat) => (
          <button
            key={cat}
            onClick={() => setFilterCategory(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition ${
              filterCategory === cat
                ? 'bg-emerald-600 text-white shadow'
                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            {cat === 'ALL' ? 'Semua Kategori' : cat}
          </button>
        ))}
      </div>

      {/* Recommendations Cards */}
      <div className="grid grid-cols-1 gap-6">
        {filteredRecs.map((rec) => (
          <div
            key={rec.id}
            className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 sm:p-8 hover:border-emerald-500/50 transition"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center space-x-3">
                <span className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 font-bold flex items-center justify-center text-sm">
                  #{rec.id}
                </span>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    {rec.indikatorUtama}
                  </h3>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    Akar Masalah: {rec.akarMasalahLevel2}
                  </span>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  rec.capaian.includes('Baik')
                    ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                    : 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300'
                }`}>
                  Capaian: {rec.capaian} {rec.skor && `(${rec.skor})`}
                </span>
                <button
                  onClick={() => handleOpenAddModal(rec)}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-xl text-xs font-semibold flex items-center space-x-1.5 shadow transition"
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>Masukkan ke ARKAS</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-6">
              {/* Kegiatan Benahi */}
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Kegiatan Benahi</span>
                <p className="text-sm font-medium text-slate-800 dark:text-slate-200 bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl border border-slate-100 dark:border-slate-800">
                  {rec.kegiatanBenahi}
                </p>
              </div>

              {/* Inspirasi Kegiatan Benahi */}
              <div className="space-y-2">
                <div className="flex items-center space-x-1.5 text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                  <Lightbulb className="w-4 h-4" />
                  <span>Inspirasi Kegiatan Benahi</span>
                </div>
                <ul className="text-xs text-slate-600 dark:text-slate-300 bg-amber-50/50 dark:bg-slate-800/50 p-4 rounded-xl border border-amber-100 dark:border-slate-800 space-y-2">
                  {rec.inspirasiBenahi.map((insp, idx) => (
                    <li key={idx} className="flex items-start space-x-2">
                      <span className="text-amber-500 font-bold">•</span>
                      <span>{insp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Padanan Kegiatan ARKAS */}
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                  Padanan Kegiatan ARKAS (BOS Reguler)
                </span>
                <div className="bg-emerald-50/50 dark:bg-slate-800/50 p-4 rounded-xl border border-emerald-100 dark:border-slate-800 space-y-1.5">
                  {rec.kegiatanArkasOptions.map((opt, idx) => (
                    <div key={idx} className="text-xs text-slate-700 dark:text-slate-300 flex items-center space-x-1.5">
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{opt}</span>
                    </div>
                  ))}
                  <div className="pt-2">
                    <a
                      href={rec.tautanReferensi}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-1 text-xs text-blue-600 dark:text-blue-400 hover:underline font-medium"
                    >
                      <span>Tautan Referensi Materi</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal to pick ARKAS Option before adding */}
      {selectedRecForModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 dark:border-slate-800 animate-in fade-in zoom-in duration-200">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
              Masukkan ke Lembar Kerja ARKAS
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
              Pilih padanan nama kegiatan ARKAS untuk: <span className="font-semibold text-slate-700 dark:text-slate-300">{selectedRecForModal.indikatorUtama}</span>
            </p>

            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Pilih Kegiatan ARKAS (BOS Reguler):
                </label>
                <select
                  value={chosenArkasOption}
                  onChange={(e) => setChosenArkasOption(e.target.value)}
                  className="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                >
                  {selectedRecForModal.kegiatanArkasOptions.map((opt, idx) => (
                    <option key={idx} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl text-xs text-slate-600 dark:text-slate-400 space-y-1">
                <span className="font-semibold block text-slate-700 dark:text-slate-300">Kegiatan Benahi:</span>
                <p>{selectedRecForModal.kegiatanBenahi}</p>
              </div>
            </div>

            <div className="flex justify-end space-x-3">
              <button
                type="button"
                onClick={() => setSelectedRecForModal(null)}
                className="px-4 py-2.5 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleConfirmAdd}
                className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-emerald-600 hover:bg-emerald-500 text-white shadow transition"
              >
                Tambahkan ke RKAS
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
