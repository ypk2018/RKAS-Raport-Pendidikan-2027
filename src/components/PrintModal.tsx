import React from 'react';
import { RkasItem, SCHOOL_INFO } from '../data/rkasData';
import { Printer, X, Download } from 'lucide-react';

interface PrintModalProps {
  isOpen: boolean;
  onClose: () => void;
  rkasItems: RkasItem[];
}

export const PrintModal: React.FC<PrintModalProps> = ({ isOpen, onClose, rkasItems }) => {
  if (!isOpen) return null;

  const totalBudget = rkasItems.reduce((acc, item) => acc + item.total, 0);

  const formatRupiah = (val: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(val);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleExportCsv = () => {
    const headers = ['No', 'Kegiatan Benahi', 'Penjelasan Implementasi Kegiatan', 'Kegiatan ARKAS', 'Uraian Kegiatan ARKAS', 'Bulan Dianggarkan', 'Jumlah', 'Satuan', 'Harga Satuan', 'Total'];
    const rows = rkasItems.map((item, idx) => [
      idx + 1,
      `"${item.kegiatanBenahi}"`,
      `"${item.penjelasanImplementasi}"`,
      `"${item.kegiatanArkas}"`,
      `"${item.uraianKegiatanArkas}"`,
      `"${item.bulanDianggarkan}"`,
      item.jumlah,
      `"${item.satuan}"`,
      item.hargaSatuan,
      item.total
    ]);

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `RKAS_${SCHOOL_INFO.name.replace(/\s+/g, '_')}_2027.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 overflow-y-auto">
      {/* Print CSS Injection for F4 Landscape & 1.25cm Margins */}
      <style>{`
        @media print {
          @page {
            size: 330mm 210mm landscape;
            margin: 1.25cm;
          }
          body {
            background: white !important;
            color: black !important;
          }
          .no-print {
            display: none !important;
          }
          .print-container {
            width: 100% !important;
            max-width: none !important;
            box-shadow: none !important;
            padding: 0 !important;
            margin: 0 !important;
          }
        }
      `}</style>

      <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-7xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 dark:border-slate-800 my-8 max-h-[92vh] flex flex-col print-container">
        {/* Modal Header Actions */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800 no-print">
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Format Lembar Kerja Rancangan ARKAS (F4 Landscape - Margin 1.25 cm)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {SCHOOL_INFO.name} — NPSN: {SCHOOL_INFO.npsn} (Tahun Anggaran 2027)
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={handleExportCsv}
              className="flex items-center space-x-1.5 bg-blue-600 hover:bg-blue-500 text-white px-3.5 py-2 rounded-xl text-xs font-semibold shadow transition"
            >
              <Download className="w-4 h-4" />
              <span>Ekspor CSV</span>
            </button>
            <button
              onClick={handlePrint}
              className="flex items-center space-x-1.5 bg-emerald-600 hover:bg-emerald-500 text-white px-3.5 py-2 rounded-xl text-xs font-semibold shadow transition"
            >
              <Printer className="w-4 h-4" />
              <span>Cetak F4 Landscape</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl text-slate-500 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Area - Exact Template Matching */}
        <div className="flex-1 overflow-y-auto py-4 space-y-4 text-slate-900 dark:text-slate-100 print:text-black">
          {/* Top Title & Badge */}
          <div className="flex items-start justify-between border-b pb-3 border-slate-300 dark:border-slate-700">
            <div className="space-y-1 text-xs text-slate-700 dark:text-slate-300 max-w-4xl">
              <div className="text-center font-extrabold text-sm underline tracking-wide uppercase mb-3 text-slate-900 dark:text-white">
                LEMBAR KERJA RANCANGAN ARKAS
              </div>
              <p>- Lembar ini digunakan untuk membantu Satuan Pendidikan merencanakan penggunaan <b>kegiatan yang memerlukan anggaran</b> dengan lebih rinci.</p>
              <p>- Informasi di dalam lembar ini nantinya dapat menjadi rujukan saat Satuan Pendidikan <b>memasukkan rencana kegiatan dan anggaran (RKAS) ke dalam ARKAS</b>.</p>
              <p>- Anda dapat menyalin Kegiatan Benahi pada <span className="underline">'3. Lembar Kerja RKJP'</span> yang membutuhkan biaya pada tabel di bawah ini.</p>
              <p>- Untuk melihat seluruh padanan Kegiatan ARKAS yang sesuai dengan Inspirasi Kegiatan Benahi, silakan buka: <a href="https://guru.kemendikdasmen.go.id/artikel/769" target="_blank" rel="noreferrer" className="text-blue-600 underline">https://guru.kemendikdasmen.go.id/artikel/769</a></p>
              <p>- Untuk melakukan penganggaran yang sesuai dengan perencanaan, Anda dapat mempelajari materi berikut: <a href="https://guru.kemendikdasmen.go.id/artikel/769" target="_blank" rel="noreferrer" className="text-blue-600 underline">https://guru.kemendikdasmen.go.id/artikel/769</a></p>
            </div>
            <div className="hidden sm:flex flex-col items-center justify-center p-2 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shrink-0">
              <div className="font-bold text-[11px] text-blue-600 dark:text-blue-400">Identifikasi</div>
              <div className="font-bold text-[11px] text-amber-600 dark:text-amber-400">Refleksi</div>
              <div className="font-bold text-[11px] text-emerald-600 dark:text-emerald-400">Benahi</div>
            </div>
          </div>

          {/* Exact Template Table */}
          <div className="overflow-x-auto border border-slate-400 dark:border-slate-600">
            <table className="w-full text-left text-[11px] border-collapse">
              <thead>
                <tr className="bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 font-bold border-b border-slate-400 dark:border-slate-600">
                  <th className="border-r border-slate-400 dark:border-slate-600 px-2 py-2 text-center w-10 align-top">No</th>
                  <th className="border-r border-slate-400 dark:border-slate-600 px-3 py-2 align-top">
                    <div>Kegiatan Benahi</div>
                    <div className="text-[10px] font-normal italic text-slate-600 dark:text-slate-400 mt-0.5">Kegiatan benahi dari RKJP yang membutuhkan biaya.</div>
                  </th>
                  <th className="border-r border-slate-400 dark:border-slate-600 px-3 py-2 align-top">
                    <div>Penjelasan Implementasi Kegiatan</div>
                    <div className="text-[10px] font-normal italic text-slate-600 dark:text-slate-400 mt-0.5">Rincian kegiatan yang lebih spesifik sebagai turunan dari kegiatan benahi.</div>
                  </th>
                  <th className="border-r border-slate-400 dark:border-slate-600 px-3 py-2 align-top">
                    <div>Kegiatan ARKAS</div>
                    <div className="text-[10px] font-normal italic text-slate-600 dark:text-slate-400 mt-0.5">Padanan nama kegiatan di ARKAS.</div>
                  </th>
                  <th className="border-r border-slate-400 dark:border-slate-600 px-3 py-2 align-top">
                    <div>Uraian Kegiatan ARKAS</div>
                    <div className="text-[10px] font-normal italic text-slate-600 dark:text-slate-400 mt-0.5">Rincian barang/jasa yang akan dibelanjakan untuk mendukung kegiatan dalam 1 tahun.</div>
                  </th>
                  <th className="border-r border-slate-400 dark:border-slate-600 px-2 py-2 text-center align-top">
                    <div>Bulan Dianggarkan</div>
                    <div className="text-[10px] font-normal italic text-slate-600 dark:text-slate-400 mt-0.5">Bulan di mana Anda akan membelanjakan barang/jasa yang diperlukan.</div>
                  </th>
                  <th className="border-r border-slate-400 dark:border-slate-600 px-2 py-2 text-center align-top">
                    <div>Jumlah</div>
                    <div className="text-[10px] font-normal italic text-slate-600 dark:text-slate-400 mt-0.5">Jumlah barang/jasa yang akan dibelanjakan dalam 1 tahun.</div>
                  </th>
                  <th className="border-r border-slate-400 dark:border-slate-600 px-2 py-2 text-center align-top">
                    <div>Satuan</div>
                    <div className="text-[10px] font-normal italic text-slate-600 dark:text-slate-400 mt-0.5">Satuan dari jumlah yang telah diisikan (misal: rim, kotak, dll).</div>
                  </th>
                  <th className="border-r border-slate-400 dark:border-slate-600 px-3 py-2 text-right align-top">
                    <div>Harga Satuan</div>
                    <div className="text-[10px] font-normal italic text-slate-600 dark:text-slate-400 mt-0.5">Harga barang/jasa untuk tiap satuan.</div>
                  </th>
                  <th className="px-3 py-2 text-right align-top">
                    <div>Total</div>
                    <div className="text-[10px] font-normal italic text-slate-600 dark:text-slate-400 mt-0.5">Jumlah barang/jasa dikalikan harga satuan.</div>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-300 dark:divide-slate-700">
                {rkasItems.map((item, idx) => (
                  <tr key={item.id} className="hover:bg-slate-50">
                    <td className="border-r border-slate-300 dark:border-slate-700 px-2 py-2 text-center font-medium">{idx + 1}</td>
                    <td className="border-r border-slate-300 dark:border-slate-700 px-3 py-2">{item.kegiatanBenahi}</td>
                    <td className="border-r border-slate-300 dark:border-slate-700 px-3 py-2">{item.penjelasanImplementasi}</td>
                    <td className="border-r border-slate-300 dark:border-slate-700 px-3 py-2">{item.kegiatanArkas}</td>
                    <td className="border-r border-slate-300 dark:border-slate-700 px-3 py-2">{item.uraianKegiatanArkas}</td>
                    <td className="border-r border-slate-300 dark:border-slate-700 px-2 py-2 text-center">{item.bulanDianggarkan}</td>
                    <td className="border-r border-slate-300 dark:border-slate-700 px-2 py-2 text-center">{item.jumlah}</td>
                    <td className="border-r border-slate-300 dark:border-slate-700 px-2 py-2 text-center">{item.satuan}</td>
                    <td className="border-r border-slate-300 dark:border-slate-700 px-3 py-2 text-right font-mono">{formatRupiah(item.hargaSatuan)}</td>
                    <td className="px-3 py-2 text-right font-mono font-bold">{formatRupiah(item.total)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="text-center italic text-xs text-slate-500 dark:text-slate-400 py-1">
            Silahkan tambahkan baris sesuai kebutuhan
          </div>

          <div className="flex justify-between pt-8 text-xs">
            <div className="text-center space-y-12">
              <p>Mengetahui,<br />Kepala {SCHOOL_INFO.name}</p>
              <p className="font-bold underline">( _______________________ )<br />NIP. ....................................</p>
            </div>
            <div className="text-center space-y-12">
              <p>Sentani, {new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}<br />Tim Penyusun ARKAS Sekolah</p>
              <p className="font-bold underline">( _______________________ )<br />NIP. ....................................</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
