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
    const headers = ['No', 'Kegiatan Benahi', 'Penjelasan Implementasi', 'Kegiatan ARKAS', 'Uraian Kegiatan ARKAS', 'Bulan', 'Jumlah', 'Satuan', 'Harga Satuan', 'Total'];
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

      <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-5xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 dark:border-slate-800 my-8 max-h-[90vh] flex flex-col print-container">
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800 no-print">
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Pratinjau Lembar Kerja Rancangan ARKAS (F4 Landscape - Margin 1.25 cm)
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

        {/* Printable Area */}
        <div className="flex-1 overflow-y-auto py-6 space-y-6 text-slate-900 dark:text-slate-100 print:text-black">
          <div className="text-center space-y-1">
            <h2 className="text-xl font-extrabold uppercase">LEMBAR KERJA RANCANGAN ARKAS</h2>
            <h3 className="text-sm font-bold">{SCHOOL_INFO.name} (NPSN: {SCHOOL_INFO.npsn})</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Rujukan Rencana Kegiatan dan Anggaran Sekolah (RKAS) Tahun 2027 Berbasis Rapor Pendidikan {SCHOOL_INFO.tahunRujukan}
            </p>
          </div>

          <div className="overflow-x-auto border border-slate-300 dark:border-slate-700 rounded-lg">
            <table className="w-full text-left text-[11px] border-collapse">
              <thead>
                <tr className="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border-b border-slate-300 dark:border-slate-700">
                  <th className="border-r border-slate-300 dark:border-slate-700 px-2 py-2 text-center w-10">No</th>
                  <th className="border-r border-slate-300 dark:border-slate-700 px-3 py-2">Kegiatan Benahi (RKJP)</th>
                  <th className="border-r border-slate-300 dark:border-slate-700 px-3 py-2">Penjelasan Implementasi</th>
                  <th className="border-r border-slate-300 dark:border-slate-700 px-3 py-2">Kegiatan ARKAS</th>
                  <th className="border-r border-slate-300 dark:border-slate-700 px-3 py-2">Uraian Kegiatan ARKAS</th>
                  <th className="border-r border-slate-300 dark:border-slate-700 px-2 py-2 text-center">Bulan</th>
                  <th className="border-r border-slate-300 dark:border-slate-700 px-2 py-2 text-center">Jumlah</th>
                  <th className="border-r border-slate-300 dark:border-slate-700 px-2 py-2 text-center">Satuan</th>
                  <th className="border-r border-slate-300 dark:border-slate-700 px-3 py-2 text-right">Harga Satuan</th>
                  <th className="px-3 py-2 text-right">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-300 dark:divide-slate-700">
                {rkasItems.map((item, idx) => (
                  <tr key={item.id} className="hover:bg-slate-50">
                    <td className="border-r border-slate-300 dark:border-slate-700 px-2 py-2 text-center">{idx + 1}</td>
                    <td className="border-r border-slate-300 dark:border-slate-700 px-3 py-2 font-medium">{item.kegiatanBenahi}</td>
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
              <tfoot>
                <tr className="bg-slate-100 dark:bg-slate-800 font-bold border-t border-slate-300 dark:border-slate-700">
                  <td colSpan={9} className="px-3 py-3 text-right uppercase">Total Keseluruhan Anggaran:</td>
                  <td className="px-3 py-3 text-right font-mono text-emerald-700 dark:text-emerald-400">{formatRupiah(totalBudget)}</td>
                </tr>
              </tfoot>
            </table>
          </div>

          <div className="flex justify-between pt-12 text-xs">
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
