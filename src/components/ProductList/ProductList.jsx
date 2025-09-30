import React from "react";
import { useContext } from "react";
import { ShopContext } from "../ShopContext/ShopContext";
import "./ProductList.css";

const ProductList = () => {
  const { filteredProducts } = useContext(ShopContext);

  return (
    <div className="product-container">
      <div className="product-header">
        <h2>Our Elegant Collections</h2>
      </div>
      <div className="product-grid">
        {filteredProducts.map((product) => {
          const { id, image, title, price } = product;
          return (
            <div key={id} className="product-card">
              <img src={image} alt={product.id} className="product-image" />
              <div className="product-info">
                <h3 className="product-title">{title}</h3>
                <p className="product price">£{price}</p>
              </div>
              <div className="btn-container">
              <button className="add-to-cart">ADD TO CART</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProductList;
