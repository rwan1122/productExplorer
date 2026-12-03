import { useState } from 'react';
import './ProductCard.css';
import damagedImg from '../assets/failed.png';
import regularHeart from '../assets/heart-regular-full.svg';
import solidHeart from '../assets/heart-solid-full.svg';


export function ProductCard({product, isFavorite, onToggleFavorite, onOpenProduct}){
  const [hasImgError, setHasImgError] = useState(false);

  return(
    <article className='productCardContainer'>
      <div className='imgContainer'>
        <button 
        type='button' 
        className='heartBtn' 
        onClick={onToggleFavorite}
        aria-pressed={isFavorite}
        aria-label={
          isFavorite
          ? `Remove ${product.title} from favorites`
          : `Add ${product.title} to favorites`
        }>
          <img 
          src={isFavorite? solidHeart : regularHeart} 
          className='heartImg'
          alt=''/>
        </button>
        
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
        width={250}
        height={250}
        />
      </div>
      <h3 className="productTitle">{product.title}</h3>
      <p className="productPrice">$ {product.price}</p>
      <p className="productCategory">{product.category}</p>
      <p className='viewDetailsContainer'>
        <button type='button' className='viewDetails' onClick={() => onOpenProduct(product)}>
          View details
        </button>
      </p>
    </article>
  )
};

