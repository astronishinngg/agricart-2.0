import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useListings } from '../hooks/useListings';
import translations from '../data/translations';

const LANG_OPTIONS = [
  { code: 'en', label: 'EN' },
  { code: 'hi', label: 'हिं' },
  { code: 'kn', label: 'ಕನ್ನಡ' },
  { code: 'mr', label: 'मराठी' },
];

function BuyerCropCard({ listing, lang, t, onAddToCart }) {
  const [added, setAdded] = useState(false);
  const cropLabel = listing.cropName[lang] || listing.cropName.en;

  const handleAdd = () => {
    onAddToCart(listing);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-4">
      <div className="flex items-start gap-3">
        <div className="w-14 h-14 rounded-xl bg-green-50 flex items-center justify-center shrink-0 text-3xl">
          {listing.emoji}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-xl font-bold text-gray-800 truncate">{cropLabel}</h3>
          <p className="text-green-600 text-lg font-bold">
            ₹{listing.price}
            <span className="text-sm font-medium text-gray-400 ml-1">{t.pricePerKg}</span>
          </p>
          <p className="text-gray-400 text-sm mt-0.5">⚖️ {listing.quantity} {t.kg} {t.available}</p>
        </div>
      </div>
      <button
        onClick={handleAdd}
        className={`mt-4 w-full py-3.5 rounded-xl text-base font-bold transition-all duration-200 active:scale-95 cursor-pointer
          ${added
            ? 'bg-green-100 text-green-700'
            : 'bg-green-600 hover:bg-green-700 text-white shadow-sm shadow-green-100'
          }`}
      >
        {added ? `✓ ${t.addedToCart}` : `🛒 ${t.addToCart}`}
      </button>
    </div>
  );
}

export default function BuyerHome() {
  const navigate = useNavigate();
  const { user, logout }   = useAuth();
  const { addItem, itemCount } = useCart();
  const { listings } = useListings();

  const [lang, setLang] = useState('en');
  const t = translations[lang];

  const handleLogout = () => { logout(); navigate('/login', { replace: true }); };

  // Only show available listings
  const available = listings.filter((l) => l.status === 'available');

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

          <div className="flex items-center gap-2">
            {/* Language */}
            <div className="flex items-center gap-1 bg-green-700/60 rounded-xl p-1">
              {LANG_OPTIONS.map((l) => (
                <button key={l.code} onClick={() => setLang(l.code)}
                  className={`px-2 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer
                    ${lang === l.code ? 'bg-white text-green-700 shadow-sm' : 'text-green-200 hover:text-white'}`}>
                  {l.label}
                </button>
              ))}
            </div>

            {/* Cart icon */}
            <button id="cart-btn" onClick={() => navigate('/cart')}
              className="relative w-10 h-10 rounded-xl bg-white flex items-center justify-center cursor-pointer hover:bg-green-50 transition-colors">
              <span className="text-xl">🛒</span>
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-500 text-white text-xs font-bold flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </button>
          </div>
        </div>

        <div className="mt-3">
          <h2 className="text-white text-base font-bold">{t.browseTitle}</h2>
          <p className="text-green-200 text-xs mt-0.5">{t.browseSubtitle}</p>
        </div>
      </header>

      {/* ── Listings ── */}
      <main className="flex-1 px-4 pt-4 pb-28 space-y-3">
        {available.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <span className="text-6xl mb-4">🌱</span>
            <p className="text-gray-400 text-lg font-medium">No produce available right now.</p>
            <p className="text-gray-300 text-sm mt-1">Check back soon!</p>
          </div>
        ) : (
          available.map((listing) => (
            <BuyerCropCard key={listing.id} listing={listing} lang={lang} t={t} onAddToCart={addItem} />
          ))
        )}
      </main>

      {/* ── Bottom Nav ── */}
      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-lg bg-white border-t border-gray-100 flex z-30">
        <button className="flex-1 flex flex-col items-center gap-1 py-3 text-green-600 cursor-pointer" aria-current="page">
          <span className="text-xl">🏪</span>
          <span className="text-xs font-semibold">Shop</span>
        </button>
        <button onClick={() => navigate('/cart')} className="flex-1 flex flex-col items-center gap-1 py-3 text-gray-400 hover:text-green-600 transition-colors cursor-pointer relative">
          <span className="text-xl">🛒</span>
          <span className="text-xs font-semibold">{t.cart}</span>
          {itemCount > 0 && (
            <span className="absolute top-2 right-6 w-4 h-4 rounded-full bg-red-500 text-white text-xs font-bold flex items-center justify-center">
              {itemCount}
            </span>
          )}
        </button>
        <button onClick={handleLogout} className="flex-1 flex flex-col items-center gap-1 py-3 text-gray-400 hover:text-red-500 transition-colors cursor-pointer">
          <span className="text-xl">🚪</span>
          <span className="text-xs font-semibold">Logout</span>
        </button>
      </nav>
    </div>
  );
}
