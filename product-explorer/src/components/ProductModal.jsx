import { useEffect } from 'react';
import './ProductModal.css';

export function ProductModal({product, onClose}){
  useEffect(() => {
    function handleKeydown(event){
      if(event.key === "Escape"){
        onClose();
      }
    }

    window.addEventListener("keydown", handleKeydown);

    return() => {
      window.removeEventListener("keydown", handleKeydown);
    };
  },[onClose]);

  return(
    <div className="productModalBackdrop" onClick={onClose}>
      <div className="productModalContainer" 
      aria-modal="true"
      aria-labelledby="productModalTitle"
      onClick={(event) => event.stopPropagation()}
      >
        <div className='productModalImgContainer'>
          <img src={product.thumbnail} alt="" className="productModalImg"/> 
        </div>
        <h2 id="productModalTitle">{product.title}</h2>
        <p className="productModalDescription">{product.description}</p>
        <p className="productModalPrice">Price: ${product.price}</p>
        <p className="productModalRate">
          <span>Rating:</span>
          <img 
          className='ratingImg'
          src={`images/ratings/rating-${Math.floor(product.rating * 2) / 2 * 10}.png`} 
          alt='rating image'
          />
        </p>
        <p className="productModalStock">Stock: {product.stock}</p>
        <button type="button" onClick={onClose} aria-label="Close product details" className='closeModalBtn'>
          Close
        </button>
      </div>
    </div>
  )
}

