import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const navigate = useNavigate();
  const { items, removeItem, updateQty, total, itemCount } = useCart();

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6 max-w-lg mx-auto">
        <span className="text-7xl mb-4">🛒</span>
        <h2 className="text-2xl font-bold text-gray-700 mb-2">Cart is empty</h2>
        <p className="text-gray-400 text-sm mb-8">Add some fresh produce to get started!</p>
        <button onClick={() => navigate('/buyer')}
          className="px-8 py-4 rounded-2xl bg-green-600 hover:bg-green-700 text-white text-base font-bold active:scale-95 transition-all cursor-pointer">
          Shop Now
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col max-w-lg mx-auto">

      {/* Header */}
      <header className="bg-white border-b border-gray-100 px-4 py-4 sticky top-0 z-20 flex items-center gap-3">
        <button onClick={() => navigate('/buyer')} className="text-gray-400 hover:text-gray-600 cursor-pointer">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <div>
          <h1 className="text-lg font-bold text-gray-800">Your Cart</h1>
          <p className="text-xs text-gray-400">{itemCount} item{itemCount !== 1 ? 's' : ''}</p>
        </div>
      </header>

      {/* Items */}
      <main className="flex-1 px-4 pt-4 pb-4 space-y-3">
        {items.map((item) => {
          const cropLabel = item.cropName.en;
          return (
            <div key={item.listingId} className="bg-white rounded-2xl border border-gray-100 p-4 flex items-center gap-3">
              <div className="w-14 h-14 rounded-xl bg-green-50 flex items-center justify-center text-3xl shrink-0">
                {item.emoji}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-base font-bold text-gray-800 truncate">{cropLabel}</p>
                <p className="text-green-600 font-semibold">₹{item.price} / kg</p>
                <p className="text-xs text-gray-400 mt-0.5">₹{item.price * item.qty} total</p>
              </div>
              {/* Qty controls */}
              <div className="flex items-center gap-2 shrink-0">
                <button onClick={() => updateQty(item.listingId, item.qty - 1)}
                  className="w-9 h-9 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 text-xl font-bold flex items-center justify-center cursor-pointer active:scale-90 transition-all">
                  −
                </button>
                <span className="w-6 text-center text-base font-bold text-gray-800">{item.qty}</span>
                <button onClick={() => updateQty(item.listingId, item.qty + 1)}
                  className="w-9 h-9 rounded-xl bg-green-100 hover:bg-green-200 text-green-700 text-xl font-bold flex items-center justify-center cursor-pointer active:scale-90 transition-all">
                  +
                </button>
              </div>
              {/* Remove */}
              <button onClick={() => removeItem(item.listingId)}
                className="ml-1 text-gray-300 hover:text-red-400 transition-colors cursor-pointer">
                🗑️
              </button>
            </div>
          );
        })}
      </main>

      {/* Total + Checkout */}
      <div className="sticky bottom-0 bg-white border-t border-gray-100 px-4 py-5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-base text-gray-500 font-medium">Total</span>
          <span className="text-2xl font-bold text-gray-800">₹{total}</span>
        </div>
        <button id="checkout-btn" onClick={() => navigate('/checkout')}
          className="w-full py-4 rounded-2xl bg-green-600 hover:bg-green-700 active:scale-95 text-white text-lg font-bold transition-all cursor-pointer shadow-md shadow-green-100">
          Proceed to Checkout →
        </button>
      </div>
    </div>
  );
}
