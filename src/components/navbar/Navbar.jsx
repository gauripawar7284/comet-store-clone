import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function SearchIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="9" cy="9" r="6.5" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M18 18L14 14"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="10"
        cy="6.5"
        r="3.25"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M3.5 18c0-3.6 2.9-6.5 6.5-6.5s6.5 2.9 6.5 6.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg
      width="20"
      height="16"
      viewBox="0 0 20 16"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="1"
        y="3"
        width="18"
        height="12"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M5.5 3V1.8A2.8 2.8 0 0 1 8.3 -1h3.4a2.8 2.8 0 0 1 2.8 2.8V3"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export const Navbar = () => {
  const [cartCount] = useState(0);
  return (
    <div className="navbar">
      <div className="nav-container">
        <div className="logo">
          <img
            src="https://www.wearcomet.com/cdn/shop/files/logo.png?v=1725973753&width=210"
            alt="Logo"
          />
        </div>

        <div className="nav-items">
          <Link to="/">
            Men{" "}
            <svg
              className="comet-caret"
              width="10"
              height="6"
              viewBox="0 0 10 6"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M1 1L5 5L9 1"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
          <Link to="/products">
            Women{" "}
            <svg
              className="comet-caret"
              width="10"
              height="6"
              viewBox="0 0 10 6"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M1 1L5 5L9 1"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
          <Link to="/products">The Vault</Link>
          <Link to="/products">About Us</Link>
          <div className="comet-nav-icons">
            <button className="comet-icon-btn" aria-label="Search">
              <SearchIcon />
            </button>
            <button className="comet-icon-btn" aria-label="Account">
              <UserIcon />
            </button>
            <button className="comet-icon-btn comet-cart" aria-label="Cart">
              <CartIcon />
              <span className="comet-cart-badge">{cartCount}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
