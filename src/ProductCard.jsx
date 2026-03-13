import React from "react";

const ProductCard = ({ product }) => {

  return (
    <div>
      <img
        src={product.thumbnail}
        alt={product.title}
        width="200"
      />

      <h4>{product.title}</h4>

      <p>${product.price}</p>

    </div>
  );

};

export default ProductCard;