import { useState } from 'react';
// import { ProductSkeleton } from './ProductListSkeleton.jsx';
import './ProductCard.css';
import damagedImg from '../assets/failed.png';

export function ProductCard({product}){
  const [hasImgError, setHasImgError] = useState(false);

  return(
    <article className='productCardContainer'>
      <img onError={() => {
        setHasImgError(true)
      }}
      src={hasImgError
        ? damagedImg
        : product.thumbnail} 
      alt={hasImgError
        ? "Product image unavailable"
        : product.title} 
      className='productImg'
      loading='lazy' 
      decoding='async'
      width='250px'
      height='250px'
      />
      <h3 className="productTitle">{product.title}</h3>
      <p className="productPrice">$ {product.price}</p>
      <p className="productCategory">{product.category}</p>
    </article>
  )
};