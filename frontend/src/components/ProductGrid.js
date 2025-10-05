import React from 'react';

const ProductGrid = ({ products, onAddToCart }) => {
  return (
    <div className="products-grid">
      {products.map(product => (
        <div key={product.id} className="product-card">
          <img 
            src={product.imageUrl} 
            alt={product.name}
            className="product-image"
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/300x200?text=No+Image';
            }}
          />
          <div className="product-info">
            <h3 className="product-name">{product.name}</h3>
            <div className="product-price">${product.price.toFixed(2)}</div>
            <button 
              className="add-to-cart-btn"
              onClick={() => onAddToCart(product)}
            >
              Add to Cart
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductGrid;
