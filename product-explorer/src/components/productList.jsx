import { ProductCard } from './ProductCard.jsx';

export function ProductList({products, isFavorite, onToggleFavorite, onOpenProduct}){
  return products.map((product) => {
    return(
        <ProductCard key={product.id} 
        product={product} 
        isFavorite={isFavorite(product.id)} 
        onToggleFavorite={() => {
          onToggleFavorite(product.id)
        }}
        onOpenProduct={() => onOpenProduct(product)}
        />
    )
  })
}

