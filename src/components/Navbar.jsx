import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

function Navbar() {

  const cartItems = useSelector(
    state => state.cart.cartItems
  );

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <nav className="navbar navbar-expand-lg bg-white shadow-sm py-3">
      <div className="container">

        {/* Logo */}
        <a className="navbar-brand fw-bold text-primary fs-3" href="#">
          ShopEase
        </a>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarMenu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarMenu">

          {/* Navigation Links */}
          <ul className="navbar-nav mx-auto">
            <li className="nav-item">
              <a className="nav-link" href="/home">Home</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="/shop">Shop</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="/categories">Categories</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="/about">About</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="/contact">Contact</a>
            </li>
          </ul>

          {/* Search */}
          <form className="d-flex me-lg-3 my-3 my-lg-0">
            <input
              className="form-control"
              type="search"
              placeholder="Search products..."
            />
            <button className="btn btn-outline-primary ms-2" type="submit">
              🔍
            </button>
          </form>

          {/* Login */}
          <button className="btn btn-outline-primary me-2">
            <a className="nav-link" href="/login">Login</a>
          </button>

          {/* Account Profile */}
          <button className="btn btn-light me-2">
            👤 Account
          </button>

          {/* Shopping Cart */}
          <Link to="/cart" className="btn btn-primary">
            🛒 Cart ({cartCount})
          </Link>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;