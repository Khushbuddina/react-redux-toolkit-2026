import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const Header = () => {
  const cartSelector = useSelector((state) => state.cart.items);

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light shadow py-3">
      <div className="container">
        {/* Logo replaced with Shop text */}
        <Link className="navbar-brand fw-bold" to={`/`}>
          Shop
        </Link>

        {/* Toggle button for mobile */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navbar Links */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav mx-auto">
            <li className="nav-item mx-3">
              <Link className="nav-link active" to={`/`}>
                Home
              </Link>
            </li>

            <li className="nav-item mx-3">
              <a className="nav-link" href="#">
                About
              </a>
            </li>

            <li className="nav-item mx-3">
              <a className="nav-link" href="#">
                Shop
              </a>
            </li>
          </ul>

          {/* Cart Icon */}
          <div className="d-flex">
            <Link to={`/cart`} className="nav-link position-relative">
              <i className="bi bi-cart3 fs-4"></i>
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                {cartSelector.length || 0}
              </span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;
