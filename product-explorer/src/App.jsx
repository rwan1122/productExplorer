import { useState, useEffect, useCallback } from 'react';
import { useFavorites } from './hooks/useFavorites.js';
import { ProductList } from './components/ProductList.jsx';
import { ProductSkeleton } from './components/ProductSkeleton.jsx';
import { ProductModal } from './components/ProductModal.jsx';
import { fetchProducts } from './api/products.js';
import { UpperSection } from './components/UpperSection.jsx';
import './App.css';


function App() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const [retryCount, setRetryCount] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOption, setSortOption] = useState('');
  const {isFavorite, toggleFavorite} = useFavorites();
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [debouncedSearch, setDebouncedSearch] = useState('');

  const handleCloseModal = useCallback(() => {
    setSelectedProduct(null)
  }, [])
    
  useEffect(() => {
    let ignore = false;

    const loadProducts = async() => {
      try{
        const data = await fetchProducts(debouncedSearch);
        if(!ignore){
          setProducts(data.products); 
        }
      }
      catch(error){
        if(!ignore){
          console.error(error.message);
          setErrorMessage('Unable to load products. Please try again later.');                
        }
      }
      finally{
        if(!ignore){
          setIsLoading(false)
        }
      }
    };

    loadProducts();

    return () => {
      ignore = true;
    };
  }, [retryCount, debouncedSearch]);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setDebouncedSearch(searchQuery)
    }, 400)

    return() => {
      clearTimeout(timeoutId)
    }
  }, [searchQuery]);

  function handleRetry(){
    setErrorMessage('');
    setIsLoading(true);
    setRetryCount((count) => count + 1)
  }


  if (isLoading) {
    return (
      <div className='appContainer'>
        <UpperSection searchQuery={searchQuery} setSearchQuery={setSearchQuery} sortOption={sortOption} setSortOption={setSortOption} />

        <div className="productListContainer">
          {Array.from({ length: 6 }).map((_, index) => (
            <ProductSkeleton key={index} />
          ))}
        </div>
      </div>
    );
  }

  if(errorMessage){
    return (
      <div>
        <p role='alert'>
          {errorMessage}
        </p>

        <button type='button' onClick={handleRetry}>
          Try again
        </button>
      </div>
    );
  };


  ///// search localy
  // const normalizedSearchQuery = searchQuery.trim().toLowerCase();

  // const filteredProducts = normalizedSearchQuery === ''
  // ? products 
  // : products.filter((product) => product.title.toLowerCase().includes(normalizedSearchQuery));

  const filteredProducts = products;

  let sortedProducts = [...filteredProducts];
  sortedProducts = sortOption === 'name-asc'
  ? sortedProducts.sort(function(a, b){
      return a.title.toLowerCase().localeCompare(b.title.toLowerCase());
    })
  : sortOption === 'price-asc'
  ? sortedProducts.sort((a, b) => a.price - b.price)
  : sortOption === 'price-desc'
  ? sortedProducts.sort((a, b) => b.price - a.price)
  : sortedProducts;

  return (
    <div className='appContainer'>

      <UpperSection searchQuery={searchQuery} setSearchQuery={setSearchQuery} sortOption={sortOption} setSortOption={setSortOption} />

      <div className='resultsCountContainer'>
        <p className='resultsCount'>
          Showing {sortedProducts.length} products
        </p>
      </div>

      <>
        {filteredProducts.length === 0
          ? <div className='noProductsMsgContainer'>
              <h2 className='noProductsMsg'>
                NO PRODUCTS FOUND
              </h2>
              <p className='noProductsMsgDescription'>
                Try a different product name or change the sorting option
              </p>
            </div>
          : 
          <>
          <div className='productListContainer'>
            <ProductList products={sortedProducts}
            isFavorite={isFavorite}
            onToggleFavorite={toggleFavorite} 
            onOpenProduct={setSelectedProduct} />
          </div>
          
          {selectedProduct&&
            <ProductModal product={selectedProduct} onClose={handleCloseModal}/>
          }
          </>
        }
      </>
      
      
    </div>
  )
}

export default App;


