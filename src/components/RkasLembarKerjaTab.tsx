import React, { useState } from 'react';
import { RkasItem, SCHOOL_INFO } from '../data/rkasData';
import { Plus, Trash2, Edit3, Printer, RotateCcw, Search } from 'lucide-react';

interface RkasLembarKerjaTabProps {
  rkasItems: RkasItem[];
  onAddOrUpdateItem: (item: RkasItem, isEditing: boolean) => void;
  onDeleteItem: (id: string) => void;
  onResetDefault: () => void;
  onOpenPrint: () => void;
}

export const RkasLembarKerjaTab: React.FC<RkasLembarKerjaTabProps> = ({
  rkasItems,
  onAddOrUpdateItem,
  onDeleteItem,
  onResetDefault,
  onOpenPrint,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterKategori, setFilterKategori] = useState('ALL');
  
  // Modal state for Add/Edit
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<RkasItem | null>(null);

  // Form states
  const [formData, setFormData] = useState({
    kegiatanBenahi: '',
    penjelasanImplementasi: '',
    kegiatanArkas: '',
    uraianKegiatanArkas: '',
    bulanDianggarkan: 'Januari',
    jumlah: 1,
    satuan: 'Paket',
    hargaSatuan: 1000000,
    kategori: 'Kualitas Pembelajaran',
  });

  const formatRupiah = (val: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(val);
  };

  const handleOpenAddModal = () => {
    setEditingItem(null);
    setFormData({
      kegiatanBenahi: '',
      penjelasanImplementasi: '',
      kegiatanArkas: '',
      uraianKegiatanArkas: '',
      bulanDianggarkan: 'Juni',
      jumlah: 1,
      satuan: 'Paket',
      hargaSatuan: 1000000,
      kategori: 'Kualitas Pembelajaran',
    });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (item: RkasItem) => {
    setEditingItem(item);
    setFormData({
      kegiatanBenahi: item.kegiatanBenahi,
      penjelasanImplementasi: item.penjelasanImplementasi,
      kegiatanArkas: item.kegiatanArkas,
      uraianKegiatanArkas: item.uraianKegiatanArkas,
      bulanDianggarkan: item.bulanDianggarkan,
      jumlah: item.jumlah,
      satuan: item.satuan,
      hargaSatuan: item.hargaSatuan,
      kategori: item.kategori,
    });
    setIsModalOpen(true);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const total = formData.jumlah * formData.hargaSatuan;
    
    if (editingItem) {
      onAddOrUpdateItem(
        {
          ...editingItem,
          ...formData,
          total,
        },
        true
      );
    } else {
      const newItem: RkasItem = {
        id: `rkas-${Date.now()}`,
        no: rkasItems.length + 1,
        ...formData,
        total,
      };
      onAddOrUpdateItem(newItem, false);
    }
    setIsModalOpen(false);
  };

  const filteredItems = rkasItems.filter((item) => {
    const matchesSearch =
      item.kegiatanBenahi.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.penjelasanImplementasi.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.kegiatanArkas.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.uraianKegiatanArkas.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (filterKategori === 'ALL') return matchesSearch;
    return matchesSearch && item.kategori === filterKategori;
  });

  const totalBudget = filteredItems.reduce((acc, item) => acc + item.total, 0);

  return (
    <div className="space-y-6 pb-12">
      {/* Top Action Bar */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-semibold px-2.5 py-0.5 rounded-full">
              {SCHOOL_INFO.name}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400">Tahun Anggaran 2027</span>
          </div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-1">
            Lembar Kerja Rancangan ARKAS (BOS Reguler)
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Format resmi sesuai pedoman Rapor Pendidikan & ARKAS Kemendikbudristek
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={handleOpenAddModal}
            className="flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2.5 rounded-xl text-sm font-semibold shadow transition"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Baris Rancangan</span>
          </button>

          <button
            onClick={onOpenPrint}
            className="flex items-center space-x-2 bg-slate-800 hover:bg-slate-700 text-white px-4 py-2.5 rounded-xl text-sm font-medium transition border border-slate-700"
          >
            <Printer className="w-4 h-4" />
            <span>Cetak / Format Resmi (F4 Landscape)</span>
          </button>

          <button
            onClick={() => {
              if (confirm('Reset rancangan ARKAS kembali ke rekomendasi default Rapor Pendidikan?')) {
                onResetDefault();
              }
            }}
            className="flex items-center space-x-2 bg-rose-50 hover:bg-rose-100 text-rose-600 dark:bg-rose-950/50 dark:text-rose-400 px-3.5 py-2.5 rounded-xl text-sm font-medium transition border border-rose-200 dark:border-rose-900"
            title="Reset ke Default"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Cari kegiatan, uraian, atau padanan ARKAS..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-900 dark:text-white shadow-sm"
          />
        </div>

        <div className="flex items-center space-x-2 overflow-x-auto pb-1">
          {['ALL', 'Kualitas Pembelajaran', 'Literasi', 'Numerasi', 'Iklim Keamanan', 'Iklim Kebinekaan', 'Karakter'].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterKategori(cat)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
                filterKategori === cat
                  ? 'bg-emerald-600 text-white shadow'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              {cat === 'ALL' ? 'Semua Kategori' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Official Template Card Container */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 space-y-6">
        {/* Template Header Info matching screenshot */}
        <div className="border-b pb-4 border-slate-200 dark:border-slate-800 flex items-start justify-between">
          <div className="space-y-1 text-xs text-slate-700 dark:text-slate-300">
            <div className="font-extrabold text-base underline uppercase text-slate-900 dark:text-white mb-2">
              LEMBAR KERJA RANCANGAN ARKAS
            </div>
            <p>- Lembar ini digunakan untuk membantu Satuan Pendidikan merencanakan penggunaan <b>kegiatan yang memerlukan anggaran</b> dengan lebih rinci.</p>
            <p>- Informasi di dalam lembar ini nantinya dapat menjadi rujukan saat Satuan Pendidikan <b>memasukkan rencana kegiatan dan anggaran (RKAS) ke dalam ARKAS</b>.</p>
            <p>- Anda dapat menyalin Kegiatan Benahi pada <span className="underline">'3. Lembar Kerja RKJP'</span> yang membutuhkan biaya pada tabel di bawah ini.</p>
            <p>- Untuk melihat seluruh padanan Kegiatan ARKAS yang sesuai dengan Inspirasi Kegiatan Benahi, silakan buka: <a href="https://guru.kemendikdasmen.go.id/artikel/769" target="_blank" rel="noreferrer" className="text-blue-600 underline">https://guru.kemendikdasmen.go.id/artikel/769</a></p>
          </div>
          <div className="hidden sm:flex flex-col items-center justify-center p-2.5 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shrink-0">
            <div className="font-bold text-xs text-blue-600 dark:text-blue-400">Identifikasi</div>
            <div className="font-bold text-xs text-amber-600 dark:text-amber-400">Refleksi</div>
            <div className="font-bold text-xs text-emerald-600 dark:text-emerald-400">Benahi</div>
          </div>
        </div>

        {/* Spreadsheet Table matching exact template */}
        <div className="overflow-x-auto border border-slate-300 dark:border-slate-700 rounded-xl">
          <table className="w-full text-left text-xs border-collapse">
            <thead className="bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 font-bold border-b border-slate-300 dark:border-slate-700">
              <tr>
                <th className="border-r border-slate-300 dark:border-slate-700 px-3 py-3 text-center w-12 align-top">No</th>
                <th className="border-r border-slate-300 dark:border-slate-700 px-4 py-3 min-w-[200px] align-top">
                  <div>Kegiatan Benahi</div>
                  <div className="text-[10px] font-normal italic text-slate-600 dark:text-slate-400 mt-0.5">Kegiatan benahi dari RKJP yang membutuhkan biaya.</div>
                </th>
                <th className="border-r border-slate-300 dark:border-slate-700 px-4 py-3 min-w-[200px] align-top">
                  <div>Penjelasan Implementasi Kegiatan</div>
                  <div className="text-[10px] font-normal italic text-slate-600 dark:text-slate-400 mt-0.5">Rincian kegiatan yang lebih spesifik sebagai turunan dari kegiatan benahi.</div>
                </th>
                <th className="border-r border-slate-300 dark:border-slate-700 px-4 py-3 min-w-[180px] align-top">
                  <div>Kegiatan ARKAS</div>
                  <div className="text-[10px] font-normal italic text-slate-600 dark:text-slate-400 mt-0.5">Padanan nama kegiatan di ARKAS.</div>
                </th>
                <th className="border-r border-slate-300 dark:border-slate-700 px-4 py-3 min-w-[200px] align-top">
                  <div>Uraian Kegiatan ARKAS</div>
                  <div className="text-[10px] font-normal italic text-slate-600 dark:text-slate-400 mt-0.5">Rincian barang/jasa yang akan dibelanjakan untuk mendukung kegiatan dalam 1 tahun.</div>
                </th>
                <th className="border-r border-slate-300 dark:border-slate-700 px-3 py-3 text-center w-28 align-top">
                  <div>Bulan Dianggarkan</div>
                  <div className="text-[10px] font-normal italic text-slate-600 dark:text-slate-400 mt-0.5">Bulan di mana Anda akan membelanjakan barang/jasa yang diperlukan.</div>
                </th>
                <th className="border-r border-slate-300 dark:border-slate-700 px-3 py-3 text-center w-20 align-top">
                  <div>Jumlah</div>
                  <div className="text-[10px] font-normal italic text-slate-600 dark:text-slate-400 mt-0.5">Jumlah barang/jasa yang akan dibelanjakan dalam 1 tahun.</div>
                </th>
                <th className="border-r border-slate-300 dark:border-slate-700 px-3 py-3 text-center w-24 align-top">
                  <div>Satuan</div>
                  <div className="text-[10px] font-normal italic text-slate-600 dark:text-slate-400 mt-0.5">Satuan dari jumlah yang telah diisikan (misal: rim, kotak, dll).</div>
                </th>
                <th className="border-r border-slate-300 dark:border-slate-700 px-4 py-3 text-right w-32 align-top">
                  <div>Harga Satuan</div>
                  <div className="text-[10px] font-normal italic text-slate-600 dark:text-slate-400 mt-0.5">Harga barang/jasa untuk tiap satuan.</div>
                </th>
                <th className="border-r border-slate-300 dark:border-slate-700 px-4 py-3 text-right w-32 align-top">
                  <div>Total</div>
                  <div className="text-[10px] font-normal italic text-slate-600 dark:text-slate-400 mt-0.5">Jumlah barang/jasa dikalikan harga satuan.</div>
                </th>
                <th className="px-3 py-3 text-center w-20 align-top">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {filteredItems.length === 0 ? (
                <tr>
                  <td colSpan={11} className="text-center py-12 text-slate-400">
                    Tidak ada data rancangan ARKAS yang sesuai dengan pencarian.
                  </td>
                </tr>
              ) : (
                filteredItems.map((item, idx) => (
                  <tr key={item.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition">
                    <td className="border-r border-slate-200 dark:border-slate-800 px-3 py-4 text-center font-bold text-slate-500">{idx + 1}</td>
                    <td className="border-r border-slate-200 dark:border-slate-800 px-4 py-4 text-slate-800 dark:text-slate-200 font-medium">
                      {item.kegiatanBenahi}
                      <span className="block text-[10px] text-emerald-600 dark:text-emerald-400 mt-0.5 font-semibold">
                        Kategori: {item.kategori}
                      </span>
                    </td>
                    <td className="border-r border-slate-200 dark:border-slate-800 px-4 py-4 text-slate-600 dark:text-slate-300">
                      {item.penjelasanImplementasi}
                    </td>
                    <td className="border-r border-slate-200 dark:border-slate-800 px-4 py-4 text-slate-800 dark:text-slate-200 font-medium">
                      {item.kegiatanArkas}
                    </td>
                    <td className="border-r border-slate-200 dark:border-slate-800 px-4 py-4 text-slate-600 dark:text-slate-300">
                      {item.uraianKegiatanArkas}
                    </td>
                    <td className="border-r border-slate-200 dark:border-slate-800 px-3 py-4 text-center">
                      <span className="bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 px-2.5 py-1 rounded-md text-[11px] font-semibold">
                        {item.bulanDianggarkan}
                      </span>
                    </td>
                    <td className="border-r border-slate-200 dark:border-slate-800 px-3 py-4 text-center font-semibold text-slate-800 dark:text-slate-200">
                      {item.jumlah}
                    </td>
                    <td className="border-r border-slate-200 dark:border-slate-800 px-3 py-4 text-center text-slate-500 dark:text-slate-400">
                      {item.satuan}
                    </td>
                    <td className="border-r border-slate-200 dark:border-slate-800 px-4 py-4 text-right text-slate-600 dark:text-slate-300 font-mono">
                      {formatRupiah(item.hargaSatuan)}
                    </td>
                    <td className="border-r border-slate-200 dark:border-slate-800 px-4 py-4 text-right font-bold text-slate-900 dark:text-white font-mono text-emerald-600 dark:text-emerald-400">
                      {formatRupiah(item.total)}
                    </td>
                    <td className="px-3 py-4 text-center">
                      <div className="flex items-center justify-center space-x-1.5">
                        <button
                          onClick={() => handleOpenEditModal(item)}
                          className="p-1.5 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-lg transition"
                          title="Edit"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => {
                            if (confirm('Hapus baris kegiatan ini dari RKAS?')) {
                              onDeleteItem(item.id);
                            }
                          }}
                          className="p-1.5 hover:bg-rose-100 dark:hover:bg-rose-950/55 text-rose-600 rounded-lg transition"
                          title="Hapus"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
            <tfoot className="bg-slate-100 dark:bg-slate-800 font-bold border-t border-slate-300 dark:border-slate-700">
              <tr>
                <td colSpan={9} className="px-4 py-3.5 text-right uppercase text-slate-800 dark:text-slate-200">
                  Total Anggaran Keseluruhan:
                </td>
                <td className="px-4 py-3.5 text-right text-sm text-emerald-600 dark:text-emerald-400 font-mono">
                  {formatRupiah(totalBudget)}
                </td>
                <td></td>
              </tr>
            </tfoot>
          </table>
        </div>

        <div className="text-center italic text-xs text-slate-500 dark:text-slate-400">
          Silahkan tambahkan baris sesuai kebutuhan
        </div>
      </div>

      {/* Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 dark:border-slate-800 my-8">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
              {editingItem ? 'Edit Rincian Kegiatan ARKAS' : 'Tambah Baris Rancangan ARKAS'}
            </h3>

            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Kategori Prioritas
                  </label>
                  <select
                    value={formData.kategori}
                    onChange={(e) => setFormData({ ...formData, kategori: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white"
                  >
                    <option value="Kualitas Pembelajaran">Kualitas Pembelajaran</option>
                    <option value="Literasi">Literasi</option>
                    <option value="Numerasi">Numerasi</option>
                    <option value="Iklim Keamanan">Iklim Keamanan</option>
                    <option value="Iklim Kebinekaan">Iklim Kebinekaan</option>
                    <option value="Karakter">Karakter</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Bulan Dianggarkan
                  </label>
                  <select
                    value={formData.bulanDianggarkan}
                    onChange={(e) => setFormData({ ...formData, bulanDianggarkan: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white"
                  >
                    {['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'].map((m) => (
                      <option key={m} value={m}>{m}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Kegiatan Benahi
                </label>
                <input
                  type="text"
                  required
                  placeholder="Kegiatan benahi dari RKJP yang membutuhkan biaya..."
                  value={formData.kegiatanBenahi}
                  onChange={(e) => setFormData({ ...formData, kegiatanBenahi: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Penjelasan Implementasi Kegiatan
                </label>
                <input
                  type="text"
                  required
                  placeholder="Rincian kegiatan yang lebih spesifik sebagai turunan..."
                  value={formData.penjelasanImplementasi}
                  onChange={(e) => setFormData({ ...formData, penjelasanImplementasi: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Kegiatan ARKAS
                </label>
                <input
                  type="text"
                  required
                  placeholder="Padanan nama kegiatan di ARKAS..."
                  value={formData.kegiatanArkas}
                  onChange={(e) => setFormData({ ...formData, kegiatanArkas: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Uraian Kegiatan ARKAS
                </label>
                <input
                  type="text"
                  required
                  placeholder="Rincian barang/jasa yang akan dibelanjakan..."
                  value={formData.uraianKegiatanArkas}
                  onChange={(e) => setFormData({ ...formData, uraianKegiatanArkas: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Jumlah (Volume)
                  </label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={formData.jumlah}
                    onChange={(e) => setFormData({ ...formData, jumlah: parseInt(e.target.value) || 1 })}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Satuan
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="rim, kotak, orang/hari, paket"
                    value={formData.satuan}
                    onChange={(e) => setFormData({ ...formData, satuan: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Harga Satuan (Rp)
                  </label>
                  <input
                    type="number"
                    min="0"
                    required
                    value={formData.hargaSatuan}
                    onChange={(e) => setFormData({ ...formData, hargaSatuan: parseFloat(e.target.value) || 0 })}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 rounded-xl text-xs font-semibold text-emerald-700 dark:text-emerald-300 flex items-center justify-between">
                <span>Total Otomatis:</span>
                <span className="font-mono text-sm">{formatRupiah(formData.jumlah * formData.hargaSatuan)}</span>
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white shadow transition"
                >
                  {editingItem ? 'Simpan Perubahan' : 'Tambah ke Rancangan'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
