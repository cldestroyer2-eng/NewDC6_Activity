'use client';

import { useState } from 'react';

export default function LikeButton() {
  const [fav, setFav] = useState(0);

  return (
    <button
      onClick={() => setFav(fav + 1)}
        className="rounded bg-blue-500 px-4 py-2 font-bold text-white hover:bg-blue-700"
        >
        Favorites ({fav})
        </button>

  );

};