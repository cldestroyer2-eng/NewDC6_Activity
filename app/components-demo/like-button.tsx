'use client';

import { useState } from 'react';

export default function LikeButton() {
  const [favorites, setFavorites] = useState(0);

  return (
    <button
      type="button"
      onClick={() => setFavorites((count) => count + 1)}
      className="rounded bg-blue-500 px-4 py-2 font-bold text-white hover:bg-blue-700"
    >
      Favorites ({favorites})
    </button>
  );
}
