
import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import { clearCart } from '../redux/features/cartSlice';

function Checkout() {

  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Get cart items from Redux
  const cartItems = useSelector(
    state => state.cart.cartItems
  );

  // Calculate subtotal
  const cartTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const [paymentMethod, setPaymentMethod] = useState("cod");

  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    mobile: "",
    address: "",
    city: "",
    pincode: ""
  });

  const shipping = cartTotal >= 999 ? 0 : 50;
  const finalTotal = cartTotal + shipping;

  // Handle input changes
  function handleChange(e) {
    const { name, value } = e.target;

    setCustomer({
      ...customer,
      [name]: value
    });
  }

  // Place order
  function handleSubmit(e) {
    e.preventDefault();

    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    const order = {
      customer,
      products: cartItems,
      subtotal: cartTotal,
      shipping,
      total: finalTotal,
      paymentMethod,
      orderDate: new Date().toLocaleString()
    };

    if (paymentMethod === "online") {
      alert("Demo payment successful! No real money has been charged.");
    }

    dispatch(clearCart());

    navigate('/order-success', {
      state: { order }
    });
  }

  if (cartItems.length === 0) {
    return (
      <div className="container text-center my-5">
        <h3>Your cart is empty 🛒</h3>
        <button
          className="btn btn-primary mt-3"
          onClick={() => navigate('/')}
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="container my-5">

      <h2 className="fw-bold mb-4">
        Checkout
      </h2>

      <form onSubmit={handleSubmit}>

        <div className="row">

          {/* Delivery Address */}
          <div className="col-md-7">

            <div className="card p-4 shadow-sm">

              <h4 className="mb-4">📦 Delivery Address</h4>

              <div className="mb-3">
                <label className="form-label">Full Name</label>
                <input
                  type="text"
                  name="name"
                  className="form-control"
                  placeholder="Enter your full name"
                  value={customer.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="row">

                <div className="col-md-6 mb-3">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    placeholder="Enter email"
                    value={customer.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">Mobile Number</label>
                  <input
                    type="tel"
                    name="mobile"
                    className="form-control"
                    placeholder="10 digit mobile number"
                    pattern="[0-9]{10}"
                    value={customer.mobile}
                    onChange={handleChange}
                    required
                  />
                </div>

              </div>

              <div className="mb-3">
                <label className="form-label">Full Address</label>
                <textarea
                  name="address"
                  className="form-control"
                  rows="3"
                  placeholder="House number, street, area"
                  value={customer.address}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="row">

                <div className="col-md-6 mb-3">
                  <label className="form-label">City</label>
                  <input
                    type="text"
                    name="city"
                    className="form-control"
                    placeholder="Enter city"
                    value={customer.city}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">PIN Code</label>
                  <input
                    type="text"
                    name="pincode"
                    className="form-control"
                    placeholder="6 digit PIN code"
                    pattern="[0-9]{6}"
                    value={customer.pincode}
                    onChange={handleChange}
                    required
                  />
                </div>

              </div>

            </div>

            {/* Payment Method */}
            <div className="card p-4 shadow-sm mt-4">

              <h4 className="mb-4">💳 Payment Method</h4>

              <div className="form-check border rounded p-3 mb-3">
                <input
                  className="form-check-input"
                  type="radio"
                  name="payment"
                  id="cod"
                  value="cod"
                  checked={paymentMethod === "cod"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />

                <label className="form-check-label ms-2" htmlFor="cod">
                  <strong>Cash on Delivery</strong>
                  <br />
                  <small className="text-muted">
                    Pay when your order arrives.
                  </small>
                </label>
              </div>

              <div className="form-check border rounded p-3">
                <input
                  className="form-check-input"
                  type="radio"
                  name="payment"
                  id="online"
                  value="online"
                  checked={paymentMethod === "online"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />

                <label className="form-check-label ms-2" htmlFor="online">
                  <strong>Online Payment</strong>
                  <br />
                  <small className="text-muted">
                    UPI, Debit Card or Credit Card.
                  </small>
                </label>
              </div>

              {paymentMethod === "online" && (
                <div className="alert alert-info mt-3 mb-0">
                  Online payment is currently in demo mode.
                  No real transaction will take place.
                </div>
              )}

            </div>

          </div>

          {/* Order Summary */}
          <div className="col-md-5">

            <div className="card p-4 shadow-sm">

              <h4 className="mb-4">🛒 Order Summary</h4>

              {cartItems.map((item) => (
                <div
                  className="d-flex justify-content-between mb-3"
                  key={item.id}
                >
                  <div>
                    <strong>{item.name}</strong>
                    <p className="text-muted mb-0">
                      Qty: {item.quantity}
                    </p>
                  </div>

                  <span>₹{item.price * item.quantity}</span>
                </div>
              ))}

              <hr />

              <div className="d-flex justify-content-between mb-2">
                <span>Subtotal</span>
                <span>₹{cartTotal}</span>
              </div>

              <div className="d-flex justify-content-between mb-2">
                <span>Shipping</span>
                <span>
                  {shipping === 0 ? "FREE" : `₹${shipping}`}
                </span>
              </div>

              <hr />

              <div className="d-flex justify-content-between">
                <h5>Total</h5>
                <h5 className="text-primary">₹{finalTotal}</h5>
              </div>

              <button
                type="submit"
                className="btn btn-primary w-100 mt-4"
              >
                Place Order →
              </button>

            </div>

          </div>

        </div>

      </form>

    </div>
  );
}

export default Checkout;
