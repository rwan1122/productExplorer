import './ProductSkeleton.css';

export function ProductSkeleton(){
  return(
    <article className='skeletonContainer productCardContainer'>
      <div className="skeleton productImgSkeleton"></div>
      <div className="skeleton productTitleSkeleton"></div>
      <div className="skeleton productPriceSkeleton"></div>
      <div className="skeleton productCategorySkeleton"></div>
    </article>
  )
}


