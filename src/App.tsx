import React, { useState, useEffect } from 'react';
import { INITIAL_RKAS_ITEMS, RkasItem, RecommendationItem } from './data/rkasData';
import { Navbar } from './components/Navbar';
import { DashboardTab } from './components/DashboardTab';
import { RekomendasiTab } from './components/RekomendasiTab';
import { RkasLembarKerjaTab } from './components/RkasLembarKerjaTab';
import { AiAssistantTab } from './components/AiAssistantTab';
import { PrintModal } from './components/PrintModal';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isPrintModalOpen, setIsPrintModalOpen] = useState(false);

  // Load persistence from localStorage or default
  const [rkasItems, setRkasItems] = useState<RkasItem[]>(() => {
    const saved = localStorage.getItem('smpn7_sentani_rkas_2027');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    return INITIAL_RKAS_ITEMS;
  });

  useEffect(() => {
    localStorage.setItem('smpn7_sentani_rkas_2027', JSON.stringify(rkasItems));
  }, [rkasItems]);

  const totalBudget = rkasItems.reduce((acc, item) => acc + item.total, 0);

  const handleAddOrUpdateItem = (item: RkasItem, isEditing: boolean) => {
    if (isEditing) {
      setRkasItems((prev) => prev.map((i) => (i.id === item.id ? item : i)));
    } else {
      setRkasItems((prev) => [item, ...prev]);
    }
  };

  const handleDeleteItem = (id: string) => {
    setRkasItems((prev) => prev.filter((i) => i.id !== id));
  };

  const handleResetDefault = () => {
    setRkasItems(INITIAL_RKAS_ITEMS);
    localStorage.removeItem('smpn7_sentani_rkas_2027');
  };

  const handleAddRkasFromRecommendation = (rec: RecommendationItem, selectedArkasOption: string) => {
    let kategori = 'Kualitas Pembelajaran';
    if (rec.indikatorUtama.includes('Literasi')) kategori = 'Literasi';
    else if (rec.indikatorUtama.includes('Numerasi')) kategori = 'Numerasi';
    else if (rec.indikatorUtama.includes('Keamanan')) kategori = 'Iklim Keamanan';
    else if (rec.indikatorUtama.includes('Kebinekaan')) kategori = 'Iklim Kebinekaan';
    else if (rec.indikatorUtama.includes('Karakter')) kategori = 'Karakter';

    const newItem: RkasItem = {
      id: `rkas-${Date.now()}`,
      no: rkasItems.length + 1,
      kegiatanBenahi: rec.kegiatanBenahi,
      penjelasanImplementasi: rec.inspirasiBenahi[0] || 'Implementasi kegiatan benahi prioritas Rapor Pendidikan',
      kegiatanArkas: selectedArkasOption,
      uraianKegiatanArkas: `Dukungan operasional dan pengadaan terkait ${rec.akarMasalahLevel2}`,
      bulanDianggarkan: 'Juni',
      jumlah: 1,
      satuan: 'Paket',
      hargaSatuan: 2500000,
      total: 2500000,
      kategori,
    };

    setRkasItems((prev) => [newItem, ...prev]);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-white">
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        totalBudget={totalBudget}
        itemCount={rkasItems.length}
        onOpenPrint={() => setIsPrintModalOpen(true)}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {activeTab === 'dashboard' && (
          <DashboardTab rkasItems={rkasItems} setActiveTab={setActiveTab} />
        )}
        {activeTab === 'rekomendasi' && (
          <RekomendasiTab
            rkasItems={rkasItems}
            onAddRkasFromRecommendation={handleAddRkasFromRecommendation}
            setActiveTab={setActiveTab}
          />
        )}
        {activeTab === 'rkas' && (
          <RkasLembarKerjaTab
            rkasItems={rkasItems}
            onAddOrUpdateItem={handleAddOrUpdateItem}
            onDeleteItem={handleDeleteItem}
            onResetDefault={handleResetDefault}
            onOpenPrint={() => setIsPrintModalOpen(true)}
          />
        )}
        {activeTab === 'ai-advisor' && (
          <AiAssistantTab rkasItems={rkasItems} />
        )}
      </main>

      <PrintModal
        isOpen={isPrintModalOpen}
        onClose={() => setIsPrintModalOpen(false)}
        rkasItems={rkasItems}
      />
    </div>
  );
}
