import React, { useRef } from "react";

const ProductCard = ({ product, onAdd }) => {
  const { title, description, price, image } = product;
  const imgRef = useRef(null);

  // when user clicks Add to Cart
  const handleAdd = () => {
    const imgEl = imgRef.current;
    const rect = imgEl.getBoundingClientRect();
    // call parent to animate and add to cart
    onAdd(image, rect);
  };

  return (
    <div className="card">
      <div className="image-wrap">
        <img ref={imgRef} src={image} alt={title} />
      </div>

      <h3>{title}</h3>
      <p>{description}</p>
      <p className="price">${price}</p>

     <button className="btn-add" onClick={handleAdd}>
       Add to Cart</button>

    </div>
  );
};

export default ProductCard;
