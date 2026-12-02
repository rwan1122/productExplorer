import { useState, useEffect } from "react";
import { loadFavsFromStorage, saveFavsToStorage } from "../storage/storage.js";

export function useFavorites(){
  const [favorites, setFavorites] = useState(loadFavsFromStorage);

  function isFavorite(id){
    return favorites.includes(id)
  }

  function toggleFavorite(id){
    setFavorites((prev) => {
      return prev.includes(id)
      ? prev.filter((favId) => favId !== id)
      : [...prev, id]
    })
  }

  useEffect(() => {
    saveFavsToStorage(favorites)
  }, [favorites])


  return {favorites, isFavorite, toggleFavorite}
}
