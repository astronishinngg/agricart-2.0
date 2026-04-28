import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Checkout() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { items, total, clearCart } = useCart();

  const [name,    setName]    = useState('');
  const [address, setAddress] = useState('');
  const [phone,   setPhone]   = useState(user?.phone || '');
  const [errors,  setErrors]  = useState({});
  const [placed,  setPlaced]  = useState(false);

  const validate = () => {
    const e = {};
    if (!name.trim())    e.name    = 'Please enter your name.';
    if (!address.trim()) e.address = 'Please enter your address.';
    if (!/^\d{10}$/.test(phone)) e.phone = 'Enter a valid 10-digit number.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handlePlaceOrder = () => {
    if (!validate()) return;
    setPlaced(true);
    clearCart();
  };

  /* ── Success ── */
  if (placed) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6 max-w-lg mx-auto text-center">
        <div className="slide-up">
          <div className="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-5">
            <svg className="w-12 h-12 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Order Placed! 🎉</h2>
          <p className="text-gray-500 text-base mb-1">We'll contact you to confirm delivery.</p>
          <p className="text-gray-400 text-sm mb-8">+91 {phone}</p>
          <button onClick={() => navigate('/buyer')}
            className="px-8 py-4 rounded-2xl bg-green-600 hover:bg-green-700 text-white text-base font-bold active:scale-95 transition-all cursor-pointer">
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col max-w-lg mx-auto">

      {/* Header */}
      <header className="bg-white border-b border-gray-100 px-4 py-4 sticky top-0 z-20 flex items-center gap-3">
        <button onClick={() => navigate('/cart')} className="text-gray-400 hover:text-gray-600 cursor-pointer">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h1 className="text-lg font-bold text-gray-800">Checkout</h1>
      </header>

      <div className="flex-1 px-4 pt-5 pb-4 space-y-5 overflow-y-auto">

        {/* ── Order Summary ── */}
        <div className="bg-white rounded-2xl border border-gray-100 p-4">
          <h2 className="text-base font-bold text-gray-700 mb-3">Order Summary</h2>
          <div className="space-y-2">
            {items.map((item) => (
              <div key={item.listingId} className="flex items-center justify-between">
                <span className="text-sm text-gray-600">{item.emoji} {item.cropName.en} × {item.qty} kg</span>
                <span className="text-sm font-bold text-gray-800">₹{item.price * item.qty}</span>
              </div>
            ))}
          </div>
          <div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between">
            <span className="text-base font-bold text-gray-700">Total</span>
            <span className="text-xl font-bold text-green-600">₹{total}</span>
          </div>
        </div>

        {/* ── Delivery Details ── */}
        <div className="bg-white rounded-2xl border border-gray-100 p-4 space-y-4">
          <h2 className="text-base font-bold text-gray-700">Delivery Details</h2>

          {[
            { label: 'Your Name', id: 'name-input', value: name, set: setName, key: 'name', placeholder: 'e.g. Ramesh Kumar', type: 'text' },
            { label: 'Village / Address', id: 'address-input', value: address, set: setAddress, key: 'address', placeholder: 'e.g. Belgaum, Karnataka', type: 'text' },
            { label: 'Phone Number', id: 'phone-checkout-input', value: phone, set: setPhone, key: 'phone', placeholder: '98765 43210', type: 'tel' },
          ].map(({ label, id, value, set, key, placeholder, type }) => (
            <div key={key}>
              <label htmlFor={id} className={`block text-xs font-semibold uppercase tracking-widest mb-1.5 ${errors[key] ? 'text-red-500' : 'text-gray-400'}`}>
                {label}
              </label>
              <input
                id={id} type={type} placeholder={placeholder} value={value}
                onChange={(e) => { set(e.target.value); setErrors((er) => ({ ...er, [key]: '' })); }}
                className={`w-full px-4 py-3.5 rounded-xl border text-sm font-medium text-gray-800 outline-none transition-all bg-gray-50
                  focus:bg-white focus:ring-2 focus:ring-green-100 focus:border-green-500 placeholder:text-gray-300
                  ${errors[key] ? 'border-red-400' : 'border-gray-200'}`}
              />
              {errors[key] && <p className="mt-1 text-xs text-red-500">{errors[key]}</p>}
            </div>
          ))}
        </div>

        {/* ── Payment ── */}
        <div className="bg-white rounded-2xl border border-gray-100 p-4">
          <h2 className="text-base font-bold text-gray-700 mb-3">Payment</h2>
          <div className="flex items-center gap-3 p-3 rounded-xl border-2 border-green-500 bg-green-50">
            <div className="w-5 h-5 rounded-full border-2 border-green-500 bg-green-500 flex items-center justify-center shrink-0">
              <div className="w-2 h-2 rounded-full bg-white" />
            </div>
            <div>
              <p className="text-sm font-bold text-green-700">Cash on Delivery</p>
              <p className="text-xs text-green-600">Pay when your order arrives</p>
            </div>
            <span className="ml-auto text-xl">💵</span>
          </div>
        </div>

      </div>

      {/* ── Place Order ── */}
      <div className="sticky bottom-0 bg-white border-t border-gray-100 px-4 py-5">
        <button id="place-order-btn" onClick={handlePlaceOrder}
          className="w-full py-4 rounded-2xl bg-green-600 hover:bg-green-700 active:scale-95 text-white text-lg font-bold transition-all cursor-pointer shadow-md shadow-green-100">
          Place Order · ₹{total}
        </button>
      </div>
    </div>
  );
}
