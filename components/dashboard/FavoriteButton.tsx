"use client";

import { favoriteKey, type EventFavorite } from "./events";
import { useApp } from "./AppProvider";

export function FavoriteButton({ favorite }: { favorite: EventFavorite }) {
  const { ready, favorites, toggleFavorite } = useApp();
  const saved = favorites.some((item) => favoriteKey(item) === favoriteKey(favorite));
  const label = saved ? `Remove ${favorite.name} from favorites` : `Save ${favorite.name} to favorites`;

  return <button
    className="favorite-button"
    type="button"
    aria-label={label}
    aria-pressed={saved}
    disabled={!ready}
    onClick={() => toggleFavorite(favorite)}
  >
    <span aria-hidden="true">{saved ? "♥" : "♡"}</span>
    {saved ? "Saved" : "Save"}
  </button>;
}
