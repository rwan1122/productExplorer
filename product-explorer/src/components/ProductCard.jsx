import { useState } from 'react';
import './ProductCard.css';
import damagedImg from '../assets/failed.png';

export function ProductCard({product}){
  const [hasImgError, setHasImgError] = useState(false);
  const [isImgLoaded, setIsImgLoaded] = useState(false);

  return(
    <article className='productCardContainer'>
      <img 
      onError={() => {
        setHasImgError(true)
      }}
      onLoad={() => {
        setIsImgLoaded(true)
      }}
      src={hasImgError
        ? damagedImg
        : product.thumbnail} 
      alt={hasImgError
        ? "Product image unavailable"
        : product.title} 
      className={`productImg ${isImgLoaded}? productImgLoaded : productImgLoading`} 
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