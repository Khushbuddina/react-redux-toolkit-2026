import React from "react";
import Header from "../Components/Header";
import "bootstrap/dist/css/bootstrap.min.css";
import { useDispatch, useSelector } from "react-redux";
import { removeItem, updateQuantity } from "../Slice/cartSlice";

function Cart() {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const handleQuantityChange = (id, newQty) => {
    dispatch(updateQuantity({ id, quantity: newQty }));
  };

  const totalPrice = cartItems
    .reduce((total, item) => total + item.price * item.quantity, 0)
    .toFixed(2);

  return (
    <>
      <Header />

      <div className="container mt-5">
        <h2 className="mb-4">Shopping Cart</h2>

        <div className="row">
          {/* Cart Items */}
          <div className="col-md-8">
            {cartItems.length > 0 ? (
              cartItems.map((item) => (
                <div key={item.id} className="card mb-3 shadow-sm">
                  <div className="row g-0 align-items-center">
                    <div className="col-md-3 text-center p-2">
                      <img
                        src={item.thumbnail}
                        alt={item.title}
                        className="img-fluid rounded w-50"
                      />
                    </div>

                    <div className="col-md-6">
                      <div className="card-body">
                        <h5 className="card-title">{item.title}</h5>
                        <p className="card-text text-muted">₹{item.price}</p>
                      </div>
                    </div>

                    <div className="col-md-3 text-center">
                      <div className="d-flex justify-content-center align-items-center gap-2">
                        <button
                          className="btn btn-outline-secondary btn-sm"
                          onClick={() =>
                            handleQuantityChange(item.id, item.quantity - 1)
                          }
                        >
                          -
                        </button>

                        <span>{item.quantity}</span>

                        <button
                          className="btn btn-outline-secondary btn-sm"
                          onClick={() =>
                            handleQuantityChange(item.id, item.quantity + 1)
                          }
                        >
                          +
                        </button>
                      </div>

                      <button
                        className="btn btn-danger btn-sm mt-2"
                        onClick={() => dispatch(removeItem(item.id))}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <h4>Empty Cart</h4>
            )}
          </div>

          {/* Summary */}
          <div className="col-md-4">
            <div className="card shadow-sm">
              <div className="card-body">
                <h5 className="card-title">Order Summary</h5>

                <div className="d-flex justify-content-between">
                  <span>Total</span>
                  <strong>₹{totalPrice}</strong>
                </div>

                <button className="btn btn-primary w-100 mt-3">Checkout</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Cart;
