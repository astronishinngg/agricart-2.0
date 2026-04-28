# AgriCart 🌾

> **Direct from Farmer** — A farmer-first marketplace connecting local farmers directly with buyers.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-7-CA4245?logo=reactrouter&logoColor=white)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?logo=vercel&logoColor=white)

---

## ✨ Features

### 👨‍🌾 Farmer Dashboard (`/farmer`)
- Add crop listings with emoji icons, price per kg, and quantity
- View, filter, and manage listings (Available / Sold Out)
- Toggle status and delete listings
- Multi-language support: **English · Hindi · Kannada · Marathi**

### 🛒 Buyer Marketplace (`/buyer`)
- Browse fresh produce listed directly by farmers
- Add items to cart with live feedback
- Cart icon with item count badge

### 🧺 Cart (`/cart`)
- Adjust quantities with `+` / `−` controls
- Per-item subtotals and running total
- Remove individual items

### 📦 Checkout (`/checkout`)
- Delivery details form (name, address, phone)
- Cash on Delivery payment
- Order success screen

### 🔐 Auth Flow (`/login`)
- Choose role: **Farmer** or **Buyer**
- OTP login with +91 country code (demo OTP: `123456`)
- Protected routes redirect unauthenticated users

---

## 🗂 Project Structure

```
agriconnect/
├── public/
│   └── logo.png
├── src/
│   ├── context/
│   │   ├── AuthContext.jsx       # Auth state (role, phone)
│   │   └── CartContext.jsx       # Cart items and totals
│   ├── data/
│   │   ├── crops.js              # 12-crop catalogue with emoji
│   │   └── translations.js       # EN / हिं / ಕನ್ನಡ / मराठी
│   ├── hooks/
│   │   └── useListings.js        # localStorage-backed listings
│   ├── pages/
│   │   ├── Login.jsx             # Role → Phone → OTP flow
│   │   ├── FarmerHome.jsx        # Farmer dashboard
│   │   ├── BuyerHome.jsx         # Buyer marketplace
│   │   ├── Cart.jsx              # Shopping cart
│   │   └── Checkout.jsx          # Order checkout
│   ├── components/
│   │   ├── OtpInput.jsx          # 6-box OTP input
│   │   ├── CropCard.jsx          # Farmer listing card
│   │   └── AddProductSheet.jsx   # Bottom sheet for adding crops
│   ├── App.jsx                   # Router + providers
│   ├── main.jsx                  # Entry point
│   └── index.css                 # Tailwind + animations
├── index.html
├── vite.config.js
├── vercel.json                   # SPA rewrite for Vercel
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm

### Install & Run

```bash
# Clone the repo
git clone https://github.com/your-username/agriconnect.git
cd agriconnect

# Install dependencies
npm install

# Start dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

Output is in the `dist/` folder — ready for Vercel or any static host.

---

## 🌐 Deploy on Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

1. Push this repo to GitHub
2. Import it in [vercel.com](https://vercel.com)
3. Vercel auto-detects Vite — no config needed
4. `vercel.json` handles client-side routing automatically

---

## 🛠 Tech Stack

| Tool | Version | Purpose |
|---|---|---|
| React | 19 | UI framework |
| Vite | 8 | Build tool & dev server |
| Tailwind CSS | 4 | Styling |
| React Router | 7 | Client-side routing |
| localStorage | — | Persisted listings (no backend) |

---

## 🌍 Languages Supported

| Language | Code |
|---|---|
| English | `en` |
| Hindi (हिंदी) | `hi` |
| Kannada (ಕನ್ನಡ) | `kn` |
| Marathi (मराठी) | `mr` |

---

## 📱 Demo Credentials

| Field | Value |
|---|---|
| Phone | Any 10-digit number |
| OTP | `123456` |

---

## 📄 License

MIT © AgriCart
