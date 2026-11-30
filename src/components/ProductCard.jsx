import React from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/features/cartSlice';

function ProductCard({ product, onAddToCart }) {

  const dispatch = useDispatch();

  return (
    <div className="col-lg-3 col-md-6 col-sm-6 mb-4">

      <div className="product-card">

        <span className="discount-badge">
          {product.discount} OFF
        </span>

        <img
          src={product.image}
          alt={product.name}
          className="product-image"
        />

        <div className="product-info">

          <h5>{product.name}</h5>

          <div className="product-price">
            ₹{product.price}
            <del>₹{product.oldPrice}</del>
          </div>

          <button
            className="btn add-cart-btn"
            onClick={() => dispatch(addToCart(product))}
          >
            🛒 Add to Cart
          </button>

          <Link
            to={`/product/${product.id}`}
            className="btn btn-outline-primary w-100 mt-2"
          >
            View Details
          </Link>

        </div>
      </div>

    </div>
  );
}

export default ProductCard;