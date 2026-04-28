import { useState } from 'react';
import CROPS from '../data/crops';

export default function AddProductSheet({ lang, t, onSave, onClose }) {
  const [selectedCrop, setSelectedCrop] = useState(null);
  const [price, setPrice] = useState('');
  const [qty,   setQty]   = useState('');
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!selectedCrop)                        e.crop  = true;
    if (!price || isNaN(price) || Number(price) <= 0) e.price = true;
    if (!qty   || isNaN(qty)   || Number(qty)   <= 0) e.qty   = true;
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;
    onSave({
      id:       Date.now(),
      cropId:   selectedCrop.id,
      emoji:    selectedCrop.emoji,
      cropName: selectedCrop.name,
      price:    Number(price),
      quantity: Number(qty),
      status:   'available',
    });
  };

  return (
    <>
      <div className="fixed inset-0 bg-black/40 z-40" onClick={onClose} aria-hidden="true" />
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-white rounded-t-3xl max-h-[90vh] overflow-y-auto slide-up"
        role="dialog" aria-modal="true" aria-label={t.addProductTitle}>

        <div className="flex justify-center pt-3 pb-1">
          <div className="w-10 h-1 rounded-full bg-gray-200" />
        </div>

        <div className="px-5 pb-8 pt-2">
          <h2 className="text-2xl font-bold text-gray-800 mb-5">{t.addProductTitle}</h2>

          {/* Crop grid */}
          <p className={`text-base font-semibold mb-3 ${errors.crop ? 'text-red-500' : 'text-gray-500'}`}>
            {t.selectCrop} {errors.crop && '⚠️'}
          </p>
          <div className="grid grid-cols-3 gap-2 mb-6">
            {CROPS.map((crop) => (
              <button key={crop.id}
                onClick={() => { setSelectedCrop(crop); setErrors((e) => ({ ...e, crop: false })); }}
                className={`flex flex-col items-center gap-1 py-3 px-2 rounded-2xl border-2 transition-all cursor-pointer
                  ${selectedCrop?.id === crop.id
                    ? 'border-green-500 bg-green-50'
                    : 'border-gray-100 bg-gray-50 hover:border-green-300'}`}>
                <span className="text-3xl leading-none">{crop.emoji}</span>
                <span className="text-xs font-medium text-gray-600 text-center leading-tight">
                  {crop.name[lang] || crop.name.en}
                </span>
              </button>
            ))}
          </div>

          {/* Price */}
          <label className={`block text-base font-semibold mb-2 ${errors.price ? 'text-red-500' : 'text-gray-500'}`}>
            {t.enterPrice} {errors.price && '⚠️'}
          </label>
          <div className={`flex items-center rounded-2xl border-2 mb-5 overflow-hidden transition-all focus-within:border-green-500 focus-within:ring-2 focus-within:ring-green-100
            ${errors.price ? 'border-red-400' : 'border-gray-200'}`}>
            <span className="px-4 py-4 text-xl font-bold text-green-600 bg-green-50 border-r-2 border-gray-200 select-none">₹</span>
            <input id="price-input" type="number" inputMode="numeric" placeholder={t.pricePlaceholder}
              value={price} onChange={(e) => { setPrice(e.target.value); setErrors((er) => ({ ...er, price: false })); }}
              className="flex-1 px-4 py-4 text-xl font-bold text-gray-800 outline-none bg-white placeholder:text-gray-300" />
          </div>

          {/* Quantity */}
          <label className={`block text-base font-semibold mb-2 ${errors.qty ? 'text-red-500' : 'text-gray-500'}`}>
            {t.enterQty} {errors.qty && '⚠️'}
          </label>
          <div className={`flex items-center rounded-2xl border-2 mb-6 overflow-hidden transition-all focus-within:border-green-500 focus-within:ring-2 focus-within:ring-green-100
            ${errors.qty ? 'border-red-400' : 'border-gray-200'}`}>
            <span className="px-4 py-4 text-xl font-bold text-green-600 bg-green-50 border-r-2 border-gray-200 select-none">⚖️</span>
            <input id="qty-input" type="number" inputMode="numeric" placeholder={t.qtyPlaceholder}
              value={qty} onChange={(e) => { setQty(e.target.value); setErrors((er) => ({ ...er, qty: false })); }}
              className="flex-1 px-4 py-4 text-xl font-bold text-gray-800 outline-none bg-white placeholder:text-gray-300" />
          </div>

          <div className="flex gap-3">
            <button id="cancel-add-btn" onClick={onClose}
              className="flex-1 py-4 rounded-2xl border-2 border-gray-200 text-gray-600 text-lg font-semibold hover:bg-gray-50 active:scale-95 transition-all cursor-pointer">
              {t.cancel}
            </button>
            <button id="save-listing-btn" onClick={handleSave}
              className="flex-[2] py-4 rounded-2xl bg-green-600 hover:bg-green-700 active:scale-95 text-white text-lg font-bold transition-all cursor-pointer shadow-md shadow-green-100">
              {t.save}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
