import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItem, removeItem } from "../Slice/cartSlice";
import { fetchProducts } from "../Slice/productSlice";

const ProductCard = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const products = useSelector((state) => state.products.items);
  const status = useSelector((state) => state.products.status);
  const cartSelector = useSelector((state) => state.cart.items);

  if (status === "loading") {
    return <h2>Loading...</h2>;
  }

  if (status === "error") {
    return <h2>Something went wrong!</h2>;
  }

  return (
    <div className="container w-100">
      <div className="row">
        {products.map((product) => (
          <div className="col-md-3 mb-4" key={product.id}>
            <div className="card shadow-sm">
              <img
                src={product.thumbnail}
                className="card-img-top"
                alt={product.title}
                style={{ height: "200px", objectFit: "contain" }}
              />

              <div className="card-body text-center">
                <h6 className="card-title">{product.title}</h6>
                <h6 className="fw-bold mb-3">₹{product.price}</h6>
                {cartSelector.find((cartItem) => cartItem.id === product.id) ? (
                  <button
                    onClick={() => dispatch(removeItem(product))}
                    className="btn btn-warning w-100"
                  >
                    Remove from Cart
                  </button>
                ) : (
                  <button
                    className="btn btn-primary w-100"
                    onClick={() => dispatch(addItem(product))}
                  >
                    Add to Cart
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductCard;
