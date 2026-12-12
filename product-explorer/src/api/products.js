export async function fetchProducts(searchTerm){
  const response = searchTerm === ''? await fetch('https://dummyjson.com/products'): await fetch(`https://dummyjson.com/products/search?q=${encodeURIComponent(searchTerm.trim())}`)
  if(!response.ok){
    throw new Error('Failed to fetch products.')
  }
  const data = await response.json();
  return data;
};
