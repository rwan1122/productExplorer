const FAVORIT_STORAGE_KEY = "favorites";

export function saveFavsToStorage(favArray){
  localStorage.setItem(FAVORIT_STORAGE_KEY, JSON.stringify(favArray))
};

export function loadFavsFromStorage(){
  try{
    const favorites = localStorage.getItem(FAVORIT_STORAGE_KEY);
  
    if(favorites === null) return [];
  
    return JSON.parse(favorites);
  }
  catch(err){
    console.error(err);
    return [];
  }
}