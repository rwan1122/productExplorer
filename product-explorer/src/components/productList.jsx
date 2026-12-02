import { ProductCard } from './ProductCard.jsx';

export function ProductList({products, isFavorite, onToggleFavorite}){
  return products.map((product) => {
    return(
      <ProductCard key={product.id} 
      product={product} 
      isFavorite={isFavorite(product.id)} 
      onToggleFavorite={() => {
        onToggleFavorite(product.id)
      }}/>
    )
  })
}

