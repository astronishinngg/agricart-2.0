import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useListings } from '../hooks/useListings';
import translations from '../data/translations';
import CropCard from '../components/CropCard';
import AddProductSheet from '../components/AddProductSheet';

const LANG_OPTIONS = [
  { code: 'en', label: 'EN' },
  { code: 'hi', label: 'हिं' },
  { code: 'kn', label: 'ಕನ್ನಡ' },
  { code: 'mr', label: 'मराठी' },
];

export default function FarmerHome() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { listings, addListing, toggleStatus, deleteListing } = useListings();

  const [lang,      setLang]      = useState('en');
  const [showAdd,   setShowAdd]   = useState(false);
  const [activeTab, setActiveTab] = useState('all');

  const t = translations[lang];

  const handleLogout = () => { logout(); navigate('/login', { replace: true }); };

  const filtered =
    activeTab === 'available' ? listings.filter((l) => l.status === 'available') :
    activeTab === 'soldout'   ? listings.filter((l) => l.status === 'soldout')   : listings;

  const availableCount = listings.filter((l) => l.status === 'available').length;
  const soldCount      = listings.filter((l) => l.status === 'soldout').length;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col max-w-lg mx-auto relative">

      {/* ── Top Bar ── */}
      <header className="bg-green-600 px-4 pt-5 pb-4 sticky top-0 z-30">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-white overflow-hidden flex items-center justify-center shrink-0">
              <img src="/logo.png" alt="AgriCart" className="w-7 h-7 object-contain" />
            </div>
            <div>
              <h1 className="text-white text-lg font-bold leading-none">{t.appName}</h1>
              <p className="text-green-200 text-xs leading-none mt-0.5">{t.tagline}</p>
            </div>
          </div>
          <div className="flex items-center gap-1 bg-green-700/60 rounded-xl p-1">
            {LANG_OPTIONS.map((l) => (
              <button key={l.code} onClick={() => setLang(l.code)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer
                  ${lang === l.code ? 'bg-white text-green-700 shadow-sm' : 'text-green-200 hover:text-white'}`}>
                {l.label}
              </button>
            ))}
          </div>
        </div>
        <p className="text-green-100 text-sm mt-3 font-medium">
          {t.greeting}
          {user?.phone && <span className="ml-1 opacity-60 text-xs">· +91 {user.phone}</span>}
        </p>
      </header>

      {/* ── Stats ── */}
      <div className="flex bg-white border-b border-gray-100 px-4 py-3 gap-4">
        {[
          { val: listings.length,  label: t.mycrops   },
          { val: availableCount,   label: t.available, green: true },
          { val: soldCount,        label: t.soldOut    },
        ].map(({ val, label, green }, i, arr) => (
          <div key={i} className={`flex-1 text-center ${i < arr.length - 1 ? 'border-r border-gray-100' : ''}`}>
            <p className={`text-2xl font-bold ${green ? 'text-green-600' : 'text-gray-800'}`}>{val}</p>
            <p className="text-xs text-gray-400 font-medium mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      {/* ── Action Buttons ── */}
      <div className="flex gap-3 px-4 pt-4 pb-2">
        <button id="add-product-btn" onClick={() => setShowAdd(true)}
          className="flex-1 flex flex-col items-center gap-1.5 py-5 rounded-2xl bg-green-600 hover:bg-green-700 active:scale-95 text-white transition-all cursor-pointer shadow-md shadow-green-200">
          <span className="text-3xl leading-none">➕</span>
          <span className="text-base font-bold">{t.addProduct}</span>
        </button>
        <button id="my-listings-btn" onClick={() => setActiveTab('all')}
          className={`flex-1 flex flex-col items-center gap-1.5 py-5 rounded-2xl border-2 active:scale-95 transition-all cursor-pointer
            ${activeTab === 'all' ? 'border-green-500 bg-green-50 text-green-700' : 'border-green-200 bg-white text-green-700 hover:bg-green-50'}`}>
          <span className="text-3xl leading-none">📋</span>
          <span className="text-base font-bold">{t.myListings}</span>
        </button>
      </div>

      {/* ── Filter Tabs ── */}
      <div className="flex gap-2 px-4 pt-3 pb-1">
        {[
          { key: 'all',       label: `${t.mycrops} (${listings.length})` },
          { key: 'available', label: `${t.available} (${availableCount})` },
          { key: 'soldout',   label: `${t.soldOut} (${soldCount})` },
        ].map(({ key, label }) => (
          <button key={key} onClick={() => setActiveTab(key)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer
              ${activeTab === key ? 'bg-green-600 text-white' : 'bg-white text-gray-500 border border-gray-200 hover:border-green-300'}`}>
            {label}
          </button>
        ))}
      </div>

      {/* ── Listings ── */}
      <main className="flex-1 px-4 pt-3 pb-28 space-y-3">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <span className="text-6xl mb-4">🌱</span>
            <p className="text-gray-400 text-lg font-medium whitespace-pre-line">{t.noListings}</p>
          </div>
        ) : (
          filtered.map((listing) => (
            <CropCard key={listing.id} listing={listing} lang={lang} t={t}
              onToggleStatus={toggleStatus} onDelete={deleteListing} />
          ))
        )}
      </main>

      {/* ── Bottom Nav ── */}
      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-lg bg-white border-t border-gray-100 flex z-30">
        <button className="flex-1 flex flex-col items-center gap-1 py-3 text-green-600 cursor-pointer" aria-current="page">
          <span className="text-xl">🏡</span>
          <span className="text-xs font-semibold">Home</span>
        </button>
        <button onClick={() => setShowAdd(true)} className="flex-1 flex flex-col items-center gap-1 py-3 text-gray-400 hover:text-green-600 transition-colors cursor-pointer">
          <span className="text-xl">➕</span>
          <span className="text-xs font-semibold">{t.addProduct}</span>
        </button>
        <button onClick={handleLogout} className="flex-1 flex flex-col items-center gap-1 py-3 text-gray-400 hover:text-red-500 transition-colors cursor-pointer">
          <span className="text-xl">🚪</span>
          <span className="text-xs font-semibold">Logout</span>
        </button>
      </nav>

      {/* ── Add Sheet ── */}
      {showAdd && (
        <AddProductSheet lang={lang} t={t}
          onSave={(l) => { addListing(l); setShowAdd(false); }}
          onClose={() => setShowAdd(false)} />
      )}
    </div>
  );
}
