import { useRef } from 'react';

/**
 * OtpInput – renders 6 individual digit boxes.
 * Handles auto-advance, backspace, and paste.
 */
export default function OtpInput({ value, onChange, hasError }) {
  const inputs = useRef([]);
  const digits = value.split('').concat(Array(6).fill('')).slice(0, 6);

  const focusAt = (i) => {
    inputs.current[i]?.focus();
  };

  const handleKeyDown = (e, idx) => {
    if (e.key === 'Backspace') {
      if (digits[idx] === '') {
        // Delete previous digit
        const next = [...digits];
        if (idx > 0) {
          next[idx - 1] = '';
          onChange(next.join(''));
          focusAt(idx - 1);
        }
      } else {
        const next = [...digits];
        next[idx] = '';
        onChange(next.join(''));
      }
      e.preventDefault();
    }
  };

  const handleChange = (e, idx) => {
    const char = e.target.value.replace(/\D/g, '').slice(-1);
    if (!char) return;
    const next = [...digits];
    next[idx] = char;
    onChange(next.join(''));
    if (idx < 5) focusAt(idx + 1);
  };

  const handlePaste = (e) => {
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (pasted.length > 0) {
      onChange(pasted.padEnd(6, '').slice(0, 6));
      focusAt(Math.min(pasted.length, 5));
    }
    e.preventDefault();
  };

  return (
    <div
      className="flex gap-2 justify-center"
      role="group"
      aria-label="One-time password input"
    >
      {digits.map((d, i) => (
        <input
          key={i}
          id={`otp-digit-${i + 1}`}
          ref={(el) => (inputs.current[i] = el)}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={d}
          aria-label={`OTP digit ${i + 1}`}
          onChange={(e) => handleChange(e, i)}
          onKeyDown={(e) => handleKeyDown(e, i)}
          onPaste={handlePaste}
          onFocus={(e) => e.target.select()}
          className={`otp-box w-11 h-14 text-center text-xl font-bold rounded-xl border-2 outline-none bg-white
            ${hasError
              ? 'border-red-400 bg-red-50 text-red-600'
              : d
              ? 'border-green-500 bg-green-50 text-green-700'
              : 'border-gray-200 text-gray-800'
            }
          `}
        />
      ))}
    </div>
  );
}
