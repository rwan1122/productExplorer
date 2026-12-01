import { ProductCard } from './ProductCard.jsx';

export function ProductList({products, favorites, onToggleFavorite}){
  // console.log('favorites', favorites)
  return products.map((product) => {
    return(
      <ProductCard key={product.id} 
      product={product} 
      isFavorite={favorites.includes(product.id)} 
      onToggleFavorite={() => {
        onToggleFavorite(product.id)
      }}/>
    )
  })
}

