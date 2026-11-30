
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';

import {
  removeFromCart,
  updateQuantity
} from '../redux/features/cartSlice';

function Cart() {

  const dispatch = useDispatch();

  // Read cart items from Redux
  const cartItems = useSelector(
    state => state.cart.cartItems
  );

  // Calculate subtotal
  const cartTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const shipping = cartTotal >= 999 || cartTotal === 0 ? 0 : 50;
  const finalTotal = cartTotal + shipping;

  return (
    <div className="container my-5">

      <h2 className="fw-bold mb-4">Shopping Cart</h2>

      {cartItems.length === 0 ? (

        <h4 className="text-center py-5">
          Your cart is empty 🛒
        </h4>

      ) : (

        <div className="row">

          <div className="col-md-8">

            {cartItems.map((item) => (

              <div className="cart-item mb-3" key={item.id}>

                <img src={item.image} alt={item.name} />

                <div className="flex-grow-1">

                  <h5>{item.name}</h5>

                  <p>₹{item.price}</p>

                  <div className="d-flex gap-3 align-items-center">

                    <button
                      className="btn btn-outline-primary"
                      onClick={() =>
                        dispatch(updateQuantity({
                          id: item.id,
                          quantity: item.quantity - 1
                        }))
                      }
                      disabled={item.quantity === 1}
                    >
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      className="btn btn-outline-primary"
                      onClick={() =>
                        dispatch(updateQuantity({
                          id: item.id,
                          quantity: item.quantity + 1
                        }))
                      }
                    >
                      +
                    </button>

                    <button
                      className="btn btn-danger"
                      onClick={() =>
                        dispatch(removeFromCart(item.id))
                      }
                    >
                      Remove
                    </button>

                  </div>

                </div>

                <h5>₹{item.price * item.quantity}</h5>

              </div>

            ))}

          </div>

          <div className="col-md-4">

            <div className="cart-summary">

              <h4>Order Summary</h4>

              <p>Subtotal: ₹{cartTotal}</p>

              <p>Shipping: ₹{shipping}</p>

              <hr />

              <h5>Total: ₹{finalTotal}</h5>

              <Link
                to="/checkout"
                className="btn btn-primary w-100 mt-3"
              >
                Proceed to Checkout
              </Link>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}

export default Cart;
