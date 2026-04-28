import { useState, useEffect } from 'react';

const STORAGE_KEY = 'agricart_listings';

const DEFAULT_LISTINGS = [
  { id: 1, cropId: 'tomato',  emoji: '🍅', cropName: { en: 'Tomato',  hi: 'टमाटर',  kn: 'ಟೊಮೆಟೊ',    mr: 'टोमॅटो'  }, price: 25, quantity: 80,  status: 'available' },
  { id: 2, cropId: 'onion',   emoji: '🧅', cropName: { en: 'Onion',   hi: 'प्याज',  kn: 'ಈರುಳ್ಳಿ',   mr: 'कांदा'   }, price: 18, quantity: 120, status: 'available' },
  { id: 3, cropId: 'potato',  emoji: '🥔', cropName: { en: 'Potato',  hi: 'आलू',    kn: 'ಆಲೂಗಡ್ಡೆ',  mr: 'बटाटा'   }, price: 15, quantity: 50,  status: 'available' },
  { id: 4, cropId: 'corn',    emoji: '🌽', cropName: { en: 'Corn',    hi: 'मक्का',  kn: 'ಮೆಕ್ಕೆಜೋಳ', mr: 'मका'     }, price: 20, quantity: 0,   status: 'soldout'   },
];

export function useListings() {
  const [listings, setListings] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : DEFAULT_LISTINGS;
    } catch {
      return DEFAULT_LISTINGS;
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(listings));
  }, [listings]);

  const addListing    = (l)  => setListings((p) => [l, ...p]);
  const toggleStatus  = (id) =>
    setListings((p) =>
      p.map((l) =>
        l.id === id
          ? { ...l, status: l.status === 'available' ? 'soldout' : 'available' }
          : l
      )
    );
  const deleteListing = (id) => setListings((p) => p.filter((l) => l.id !== id));

  return { listings, addListing, toggleStatus, deleteListing };
}
