import { useEffect, useRef } from 'react';
import './ProductModal.css';

export function ProductModal({product, onClose}){
  const closeBtnRef = useRef();
  const modalRef = useRef();

  useEffect(() => {
    function handleKeydown(event){
      if(event.key === "Escape"){
        onClose();
      }
    }

    window.addEventListener("keydown", handleKeydown);

    document.body.classList.add('modal-open');


    return() => {
      window.removeEventListener("keydown", handleKeydown);

      document.body.classList.remove('modal-open');
    };
  },[onClose]);

  useEffect(() => {
    const previouslyFocused = document.activeElement;
    
    closeBtnRef.current.focus();

    function modalFocusTrap(event){
      if(event.key === "Tab"){
        const focusedElelments = modalRef.current?.querySelectorAll('button, a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])');

        if(focusedElelments.length === 0) return;

        if(!modalRef.current.contains(document.activeElement)){
          event.preventDefault();
          focusedElelments[0].focus();
          return;
        }

        if(event.shiftKey){
          if(document.activeElement === focusedElelments[0]){
            event.preventDefault();
            focusedElelments[focusedElelments.length - 1].focus();
          }
        }else{
          if(document.activeElement === focusedElelments[focusedElelments.length - 1]){
            event.preventDefault();
            focusedElelments[0].focus();
          }
        }
      }
    }

    document.addEventListener("keydown", modalFocusTrap);

    return() => {
      document.removeEventListener("keydown", modalFocusTrap);

      previouslyFocused.focus();
    }
  }, []);

  return(
    <div className="productModalBackdrop" onClick={onClose}>
      <div className="productModalContainer" 
      aria-modal="true"
      aria-labelledby="productModalTitle"
      onClick={(event) => event.stopPropagation()}
      role="dialog"
      ref={modalRef}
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
        <button type="button" 
        onClick={onClose} 
        aria-label="Close product details" 
        className='closeModalBtn'
        ref={closeBtnRef}>
          Close
        </button>
      </div>
    </div>
  )
}

