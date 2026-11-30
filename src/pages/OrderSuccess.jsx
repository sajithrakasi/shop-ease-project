
import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

function OrderSuccess() {

  const location = useLocation();
  const navigate = useNavigate();

  const order = location.state?.order;

  if (!order) {
    return (
      <div className="container text-center my-5">
        <h3>No order information found.</h3>
        <button
          className="btn btn-primary mt-3"
          onClick={() => navigate('/home')}
        >
          Go Home
        </button>
      </div>
    );
  }

  return (
    <div className="container text-center my-5">

      <div className="card shadow-sm p-5">

        <h1 className="text-success">
          ✓
        </h1>

        <h2 className="fw-bold">
          Order Placed Successfully!
        </h2>

        <p className="text-muted mt-3">
          Thank you for shopping with ShopEase!
        </p>

        <hr />

        <h5>Delivery Details</h5>

        <p>{order.customer.name}</p>
        <p>{order.customer.address}, {order.customer.city}</p>
        <p>PIN: {order.customer.pincode}</p>

        <hr />

        <h5>Payment Method</h5>

        <p>
          {order.paymentMethod === "cod"
            ? "Cash on Delivery"
            : "Online Payment (Demo)"}
        </p>

        <h4 className="text-primary">
          Total Paid / Payable: ₹{order.total}
        </h4>

        <button
          className="btn btn-primary mt-4"
          onClick={() => navigate('/home')}
        >
          Continue Shopping
        </button>

      </div>

    </div>
  );
}

export default OrderSuccess;
