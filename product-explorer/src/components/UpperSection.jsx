import clearIcon from '../assets/clearIcon.svg';
import './UpperSection.css';

export function UpperSection({searchQuery, setSearchQuery, sortOption, setSortOption}){

  function handleClearSearch(){
    setSearchQuery('')
  }
  return(
    <>
      <header className='appHeader'>
        <h1 className='appTitle'>Product Explorer</h1>
        <p className='appDescription'>Browse products and search by name.</p>
      </header>

      <div className='searchBoxContainer'>
        <label 
          htmlFor='search-input' 
          className='searchLabel'>
          Search products
          <div className='searchInputContainer'>
            <input id='search-input' 
            type='text'
            autoComplete='off'
            className='searchInput' 
            placeholder='Enter product Name' 
            value={searchQuery}
            onChange={(event) => {
              setSearchQuery(event.target.value)
            }}/>
            {searchQuery && (
              <button type='button' className='clearSearchBtn' onClick={handleClearSearch}>
                <img src={clearIcon}/>
              </button>
            )}
          </div>
        </label>

        <select 
        value={sortOption}
        onChange = {((event) => {
          setSortOption(event.target.value)
        })}
        aria-label='Sort products'
        className='selectSortContainer'
        >
          <option value=''>Default order</option>
          <option value="name-asc">Name: A to Z</option>
          <option value="price-asc">Price: Low to high</option>
          <option value="price-desc">Price: High to low</option>
        </select>
      </div>
    </>
  )
}