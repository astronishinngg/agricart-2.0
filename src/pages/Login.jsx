import React, { useState, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import OtpInput from '../components/OtpInput';

const DEMO_OTP = '123456';

function LoadingDots() {
  return (
    <span className="inline-flex items-center gap-1" aria-label="Loading">
      <span className="dot-1 w-1.5 h-1.5 rounded-full bg-white inline-block" />
      <span className="dot-2 w-1.5 h-1.5 rounded-full bg-white inline-block" />
      <span className="dot-3 w-1.5 h-1.5 rounded-full bg-white inline-block" />
    </span>
  );
}

/* Role card ─ large tap target */
function RoleCard({ emoji, title, subtitle, selected, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`flex-1 flex flex-col items-center gap-2 py-7 px-4 rounded-2xl border-2 transition-all duration-150 active:scale-95 cursor-pointer
        ${selected
          ? 'border-green-500 bg-green-50 shadow-md shadow-green-100'
          : 'border-gray-200 bg-white hover:border-green-300'
        }`}
    >
      <span className="text-5xl leading-none">{emoji}</span>
      <span className={`text-lg font-bold ${selected ? 'text-green-700' : 'text-gray-700'}`}>{title}</span>
      <span className="text-xs text-gray-400 text-center">{subtitle}</span>
      {selected && (
        <span className="mt-1 w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
          <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </span>
      )}
    </button>
  );
}

export default function Login() {
  const navigate  = useNavigate();
  const { login } = useAuth();

  const [step,       setStep]       = useState('role');   // 'role' | 'phone' | 'otp'
  const [role,       setRole]       = useState('');       // 'farmer' | 'buyer'
  const [phone,      setPhone]      = useState('');
  const [otp,        setOtp]        = useState('');
  const [stage,      setStage]      = useState('idle');   // 'idle' | 'loading'
  const [phoneErr,   setPhoneErr]   = useState('');
  const [otpErr,     setOtpErr]     = useState('');
  const [resendTimer,setResendTimer]= useState(0);
  const formRef = useRef(null);
  const timerRef = useRef(null);

  const validatePhone = (n) => /^\d{10}$/.test(n.trim());

  const startCountdown = useCallback(() => {
    setResendTimer(30);
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setResendTimer((t) => { if (t <= 1) { clearInterval(timerRef.current); return 0; } return t - 1; });
    }, 1000);
  }, []);

  const shake = () => {
    formRef.current?.classList.remove('shake');
    void formRef.current?.offsetWidth;
    formRef.current?.classList.add('shake');
    setTimeout(() => formRef.current?.classList.remove('shake'), 500);
  };

  /* ── Step handlers ── */
  const handleRoleNext = () => { if (role) setStep('phone'); };

  const handleSendOtp = () => {
    if (!validatePhone(phone)) { setPhoneErr('Enter a valid 10-digit mobile number.'); shake(); return; }
    setPhoneErr('');
    setStage('loading');
    setTimeout(() => { setStage('idle'); setStep('otp'); setOtp(''); setOtpErr(''); startCountdown(); }, 1500);
  };

  const handleVerify = () => {
    if (otp.length < 6) { setOtpErr('Please enter all 6 digits.'); shake(); return; }
    setOtpErr('');
    setStage('loading');
    setTimeout(() => {
      if (otp === DEMO_OTP) {
        login(phone, role);
        navigate(role === 'farmer' ? '/farmer' : '/buyer', { replace: true });
      } else {
        setOtpErr('Incorrect OTP. Try 123456 for demo.');
        setStage('idle');
        shake();
      }
    }, 1500);
  };

  const handleResend = () => {
    if (resendTimer > 0) return;
    setOtp(''); setOtpErr('');
    setStage('loading');
    setTimeout(() => { setStage('idle'); startCountdown(); }, 1200);
  };

  const isLoading = stage === 'loading';

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-5">
      <div ref={formRef} className="bg-white rounded-2xl w-full max-w-xs border border-gray-100">

        {/* Logo header */}
        <div className="px-7 pt-8 pb-6 text-center border-b border-gray-100">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white border border-gray-100 shadow-sm mb-4 overflow-hidden">
            <img src="/logo.png" alt="AgriCart logo" className="w-12 h-12 object-contain" />
          </div>
          <h1 className="text-xl font-bold text-gray-800">AgriCart</h1>
          <p className="text-xs text-gray-400 mt-0.5">Direct from Farmer 🌾</p>
        </div>

        <div className="px-6 py-6">

          {/* ── STEP 1: Role ── */}
          {step === 'role' && (
            <div className="slide-up">
              <p className="text-sm font-semibold text-gray-500 mb-4 text-center">I am a…</p>
              <div className="flex gap-3 mb-6">
                <RoleCard emoji="👨‍🌾" title="Farmer"   subtitle="Sell my crops" selected={role === 'farmer'} onClick={() => setRole('farmer')} />
                <RoleCard emoji="🛒"  title="Buyer"    subtitle="Buy fresh produce" selected={role === 'buyer'}  onClick={() => setRole('buyer')}  />
              </div>
              <button
                id="role-next-btn"
                onClick={handleRoleNext}
                disabled={!role}
                className="w-full py-4 rounded-xl bg-green-600 hover:bg-green-700 active:scale-95 disabled:opacity-40 text-white text-base font-bold tracking-wide transition-all duration-150 cursor-pointer"
              >
                Continue →
              </button>
            </div>
          )}

          {/* ── STEP 2: Phone ── */}
          {step === 'phone' && (
            <div className="slide-up">
              <div className="flex items-center gap-2 mb-5">
                <button onClick={() => setStep('role')} className="text-gray-400 hover:text-gray-600 cursor-pointer">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" /></svg>
                </button>
                <p className="text-sm font-semibold text-gray-600">
                  Login as <span className="capitalize text-green-600">{role}</span>
                </p>
              </div>

              <label htmlFor="phone-input" className="block text-xs font-semibold text-gray-400 mb-2 uppercase tracking-widest">Mobile Number</label>
              <div className={`flex rounded-xl border overflow-hidden transition-all duration-150 focus-within:border-green-500 focus-within:ring-2 focus-within:ring-green-100 ${phoneErr ? 'border-red-400' : 'border-gray-200'}`}>
                <div className="flex items-center gap-1.5 px-3 bg-gray-50 border-r border-gray-200 shrink-0 select-none">
                  <span className="text-base">🇮🇳</span>
                  <span className="text-sm font-semibold text-gray-600">+91</span>
                </div>
                <input
                  id="phone-input" type="tel" inputMode="numeric"
                  placeholder="98765 43210" maxLength={10} value={phone}
                  onChange={(e) => { setPhone(e.target.value.replace(/\D/g,'').slice(0,10)); if (phoneErr) setPhoneErr(''); }}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendOtp()}
                  disabled={isLoading}
                  className="flex-1 px-3 py-3.5 text-sm font-medium text-gray-800 outline-none bg-white placeholder:text-gray-300 disabled:opacity-50"
                  autoComplete="tel-national"
                />
              </div>
              {phoneErr && <p role="alert" className="mt-2 text-xs text-red-500">{phoneErr}</p>}

              <button
                id="send-otp-btn" onClick={handleSendOtp} disabled={isLoading}
                className="mt-5 w-full py-3.5 rounded-xl bg-green-600 hover:bg-green-700 active:scale-95 disabled:opacity-60 text-white text-sm font-bold tracking-wide transition-all duration-150 flex items-center justify-center gap-2 cursor-pointer"
              >
                {isLoading ? <><LoadingDots /><span className="ml-1">Sending…</span></> : 'Send OTP'}
              </button>
            </div>
          )}

          {/* ── STEP 3: OTP ── */}
          {step === 'otp' && (
            <div className="slide-up">
              <div className="flex items-center gap-2 mb-4">
                <button onClick={() => { setStep('phone'); setOtp(''); setOtpErr(''); }} className="text-gray-400 hover:text-gray-600 cursor-pointer">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" /></svg>
                </button>
                <div>
                  <p className="text-sm font-semibold text-gray-700">Enter OTP</p>
                  <p className="text-xs text-gray-400">Sent to +91 {phone}</p>
                </div>
              </div>

              <p className="text-xs text-gray-400 mb-4">6-digit code · <span className="text-green-600 font-medium">Demo: 123456</span></p>

              <div className={otpErr ? 'shake' : ''}>
                <OtpInput value={otp} onChange={setOtp} hasError={!!otpErr} />
              </div>
              {otpErr && <p role="alert" className="mt-2 text-center text-xs text-red-500">{otpErr}</p>}

              <button
                id="verify-otp-btn" onClick={handleVerify} disabled={isLoading || otp.length < 6}
                className="mt-5 w-full py-3.5 rounded-xl bg-green-600 hover:bg-green-700 active:scale-95 disabled:opacity-60 text-white text-sm font-bold tracking-wide transition-all duration-150 flex items-center justify-center gap-2 cursor-pointer"
              >
                {isLoading ? <><LoadingDots /><span className="ml-1">Verifying…</span></> : 'Verify OTP'}
              </button>

              <p className="mt-4 text-center text-xs text-gray-400">
                Didn't receive it?{' '}
                <button id="resend-otp-btn" onClick={handleResend} disabled={resendTimer > 0}
                  className={`font-semibold cursor-pointer ${resendTimer > 0 ? 'text-gray-300' : 'text-green-600 hover:text-green-700'}`}>
                  {resendTimer > 0 ? `Resend in ${resendTimer}s` : 'Resend OTP'}
                </button>
              </p>
            </div>
          )}

        </div>

        <div className="px-7 pb-6 text-center">
          <p className="text-xs text-gray-300">
            By continuing you agree to our <a href="#" className="text-green-500 underline">Terms</a> &amp; <a href="#" className="text-green-500 underline">Privacy Policy</a>
          </p>
        </div>
      </div>
    </div>
  );
}
