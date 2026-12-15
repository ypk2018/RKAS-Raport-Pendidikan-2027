import React, { useState } from 'react';
import { SCHOOL_INFO, RkasItem } from '../data/rkasData';
import { Sparkles, Send, Bot, User, Loader2, CheckCircle2 } from 'lucide-react';

interface AiAssistantTabProps {
  rkasItems: RkasItem[];
}

export const AiAssistantTab: React.FC<AiAssistantTabProps> = ({ rkasItems }) => {
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'assistant'; content: string }>>([
    {
      role: 'assistant',
      content: `Halo! Saya adalah AI Budget Advisor & Perencana ARKAS untuk **${SCHOOL_INFO.name}** (NPSN: ${SCHOOL_INFO.npsn}). Saya telah menganalisis Lembar Rekomendasi Prioritas Rapor Pendidikan 2026 dan rancangan anggaran 2027 Anda. Ada yang ingin Anda tanyakan atau optimalkan terkait alokasi anggaran BOS Reguler?`,
    },
  ]);
  const [inputPrompt, setInputPrompt] = useState('');
  const [loading, setLoading] = useState(false);

  const totalBudget = rkasItems.reduce((acc, item) => acc + item.total, 0);

  const formatRupiah = (val: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(val);
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputPrompt.trim() || loading) return;

    const userMsg = inputPrompt.trim();
    setInputPrompt('');
    setMessages((prev) => [...prev, { role: 'user', content: userMsg }]);
    setLoading(true);

    try {
      const contextSummary = `
      Informasi Sekolah:
      - Nama: ${SCHOOL_INFO.name}
      - NPSN: ${SCHOOL_INFO.npsn}
      - Kabupaten: ${SCHOOL_INFO.kabupaten}
      - Total Anggaran RKAS 2027 saat ini: ${formatRupiah(totalBudget)}
      - Jumlah Kegiatan Rinci: ${rkasItems.length} kegiatan
      
      Daftar Kegiatan ARKAS Saat Ini:
      ${rkasItems.map((item, i) => `${i+1}. [${item.kategori}] Benahi: ${item.kegiatanBenahi} | ARKAS: ${item.kegiatanArkas} | Uraian: ${item.uraianKegiatanArkas} | Total: ${formatRupiah(item.total)}`).join('\n')}
      `;

      const systemInstruction = `Anda adalah ahli perencanaan keuangan sekolah dan Rapor Pendidikan di Indonesia yang berpengalaman dalam penyusunan ARKAS (Rencana Kegiatan dan Anggaran Satuan Pendidikan) untuk SMP Negeri 7 Sentani. Berikan jawaban yang profesional, solutif, akurat sesuai regulasi BOSP (Bantuan Operasional Satuan Pendidikan), dan ramah.`;

      const prompt = `Context data:\n${contextSummary}\n\nPertanyaan Pengguna:\n${userMsg}`;

      const res = await fetch('/api/gemini', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, systemInstruction }),
      });

      const data = await res.json();
      if (data.error) {
        throw new Error(data.error);
      }

      setMessages((prev) => [...prev, { role: 'assistant', content: data.text }]);
    } catch (err: any) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: `Maaf, terjadi kesalahan saat memproses permintaan AI: ${err.message || 'Unknown error'}. Pastikan API key Gemini sudah dikonfigurasi.`,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleQuickPrompt = (q: string) => {
    setInputPrompt(q);
  };

  return (
    <div className="space-y-6 pb-12 max-w-5xl mx-auto">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-2xl p-6 sm:p-8 text-white shadow-xl border border-slate-800 flex items-center justify-between">
        <div>
          <div className="flex items-center space-x-2 text-amber-400 text-xs font-semibold mb-1">
            <Sparkles className="w-4 h-4" />
            <span>Asisten Cerdas Gemini untuk RKAS SMPN 7 Sentani</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold">AI Budget Advisor & Analisis Rapor Pendidikan</h2>
          <p className="text-slate-300 text-xs sm:text-sm mt-1">
            Tanyakan rekomendasi alokasi anggaran, validasi kesesuaian dengan Rapor Pendidikan 2026, atau buat draf narasi kegiatan.
          </p>
        </div>
      </div>

      {/* Quick Suggestions */}
      <div className="flex flex-wrap gap-2">
        {[
          "Analisis kelayakan total anggaran RKAS 2027 kami",
          "Berikan saran tambahan kegiatan untuk Literasi dan Numerasi",
          "Bagaimana cara mengoptimalkan anggaran Iklim Keamanan Satuan Pendidikan?",
          "Buat ringkasan eksekutif rancangan ARKAS ini untuk Kepala Sekolah"
        ].map((q, idx) => (
          <button
            key={idx}
            onClick={() => handleQuickPrompt(q)}
            className="text-xs bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 transition text-left shadow-sm"
          >
            💡 {q}
          </button>
        ))}
      </div>

      {/* Chat Container */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 flex flex-col h-[550px]">
        {/* Messages List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex items-start space-x-3 ${
                msg.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''
              }`}
            >
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                  msg.role === 'user'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-indigo-600 text-white shadow-md'
                }`}
              >
                {msg.role === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
              </div>
              <div
                className={`max-w-[80%] rounded-2xl p-4 text-sm leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-emerald-600 text-white rounded-tr-none'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-tl-none border border-slate-200 dark:border-slate-700'
                }`}
              >
                <div className="whitespace-pre-wrap">{msg.content}</div>
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center">
                <Bot className="w-5 h-5" />
              </div>
              <div className="bg-slate-100 dark:bg-slate-800 px-4 py-3 rounded-2xl rounded-tl-none border border-slate-200 dark:border-slate-700 flex items-center space-x-2 text-slate-500 text-sm">
                <Loader2 className="w-4 h-4 animate-spin text-indigo-500" />
                <span>Gemini sedang menganalisis data ARKAS SMPN 7 Sentani...</span>
              </div>
            </div>
          )}
        </div>

        {/* Input Bar */}
        <form onSubmit={handleSendMessage} className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 rounded-b-2xl flex items-center space-x-3">
          <input
            type="text"
            placeholder="Ketik pertanyaan atau minta saran anggaran untuk SMPN 7 Sentani..."
            value={inputPrompt}
            onChange={(e) => setInputPrompt(e.target.value)}
            className="flex-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-900 dark:text-white"
          />
          <button
            type="submit"
            disabled={loading || !inputPrompt.trim()}
            className="bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white px-5 py-3 rounded-xl font-semibold text-sm transition flex items-center space-x-2 shadow"
          >
            <span>Kirim</span>
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
