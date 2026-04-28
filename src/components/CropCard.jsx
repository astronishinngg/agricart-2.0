/**
 * CropCard — displays a single listing with status toggle + delete.
 */
export default function CropCard({ listing, lang, t, onToggleStatus, onDelete }) {
  const isAvailable = listing.status === 'available';
  const cropLabel = listing.cropName[lang] || listing.cropName.en;

  return (
    <div
      className={`bg-white rounded-2xl border-2 p-4 transition-all duration-200
        ${isAvailable ? 'border-green-100' : 'border-gray-100 opacity-75'}`}
    >
      {/* Top row — emoji + name + status badge */}
      <div className="flex items-start gap-3">
        {/* Crop emoji */}
        <div className={`w-14 h-14 rounded-xl flex items-center justify-center shrink-0 text-3xl
          ${isAvailable ? 'bg-green-50' : 'bg-gray-100'}`}>
          {listing.emoji}
        </div>

        {/* Name + price */}
        <div className="flex-1 min-w-0">
          <h3 className="text-xl font-bold text-gray-800 leading-tight truncate">{cropLabel}</h3>
          <p className="text-green-600 text-lg font-bold mt-0.5">
            ₹{listing.price}
            <span className="text-sm font-medium text-gray-400 ml-1">{t.pricePerKg}</span>
          </p>
        </div>

        {/* Status badge */}
        <span className={`shrink-0 px-3 py-1.5 rounded-full text-sm font-bold
          ${isAvailable
            ? 'bg-green-100 text-green-700'
            : 'bg-gray-100 text-gray-500'
          }`}>
          {isAvailable ? t.available : t.soldOut}
        </span>
      </div>

      {/* Quantity row */}
      <div className="mt-3 flex items-center gap-2">
        <span className="text-gray-400 text-sm">⚖️</span>
        <span className="text-gray-600 text-base font-semibold">
          {listing.quantity} {t.kg}
        </span>
        <span className="text-gray-300 text-sm ml-1">{t.qty}</span>
      </div>

      {/* Action buttons */}
      <div className="mt-4 flex gap-2">
        <button
          onClick={() => onToggleStatus(listing.id)}
          className={`flex-1 py-3 rounded-xl text-base font-bold transition-all duration-150 active:scale-95 cursor-pointer
            ${isAvailable
              ? 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              : 'bg-green-100 text-green-700 hover:bg-green-200'
            }`}
        >
          {isAvailable ? t.markSold : t.markAvail}
        </button>
        <button
          onClick={() => onDelete(listing.id)}
          className="px-4 py-3 rounded-xl bg-red-50 text-red-500 text-base font-bold hover:bg-red-100 active:scale-95 transition-all duration-150 cursor-pointer"
          aria-label={`${t.delete} ${cropLabel}`}
        >
          🗑️
        </button>
      </div>
    </div>
  );
}
