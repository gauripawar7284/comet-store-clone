import React from "react";
import "./ImageContents.css";
import Chestnut from "../../assets/CHESTNUT.jpg";
import Nimbus from "../../assets/NIMBUS.png";
import Moonshadow from "../../assets/MOONSHADOW.jpg";
import Madagscar from "../../assets/MADAGSCAR.jpg";

const PRODUCTS = [
  {
    id: 1,
    name: "Chestnut",
    category: "X Lows",
    price: 4299,
    image: Chestnut,
    badge: null,
    url: "/products/chestnut",
  },
  {
    id: 2,
    name: "Madagascar",
    category: "X Lows",
    price: 4299,
    image: Madagscar,
    badge: null,
    url: "/products/madagascar",
  },
  {
    id: 3,
    name: "Nimbus",
    category: "Aeon V2",
    price: 4499,
    image: Nimbus,
    badge: null,
    url: "/products/aeon-v2-nimbus",
  },
  {
    id: 4,
    name: "Moonshadow",
    category: "X Lows",
    price: 4299,
    image: Moonshadow,
    badge: "New Launch",
    url: "/products/moonshadow",
  },
];

export default function ImageContents() {
  return (
    <section className="ff-root">
      <PromoBanner />
      <ProductGrid products={PRODUCTS} />
    </section>
  );
}

function PromoBanner() {
  return (
    <div className="ff-banner">
      <img
        className="ff-banner-shoe ff-banner-shoe-left"
        src="/images/promo/shoe-left.png"
        alt=""
        aria-hidden="true"
        onError={(e) => (e.currentTarget.style.display = "none")}
      />

      <div className="ff-banner-content">
        <p className="ff-banner-line">
          <span className="ff-banner-missed">Sorry you missed</span>{" "}
          <span className="ff-banner-drop">Rocketman</span>
          <span className="ff-sold-out">Sold Out</span>
          <button className="ff-banner-arrow" aria-label="Next promo">
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M4 1.5L10.5 7L4 12.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </p>
        <p className="ff-banner-sub">Explore our fan favourites now.</p>
      </div>

      <img
        className="ff-banner-shoe ff-banner-shoe-right"
        src="/images/promo/shoe-right.png"
        alt=""
        aria-hidden="true"
        onError={(e) => (e.currentTarget.style.display = "none")}
      />
    </div>
  );
}

function ProductGrid({ products }) {
  return (
    <div className="ff-grid-wrap">
      <div className="ff-grid">
        {products.map((product) => (
          <a href={product.url} className="ff-card" key={product.id}>
            {product.badge && <span className="ff-badge">{product.badge}</span>}
            <div className="ff-card-image-wrap">
              <img
                src={product.image}
                alt={product.name}
                className="ff-card-image"
              />
            </div>
            <div className="ff-card-info">
              <div className="ff-card-title-row">
                <h3 className="ff-card-name">{product.name}</h3>
                <span className="ff-card-price">
                  &#8377; {product.price.toLocaleString("en-IN")}
                </span>
              </div>
              <p className="ff-card-category">{product.category}</p>
            </div>
          </a>
        ))}
      </div>

      <button className="ff-grid-next" aria-label="Next products">
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M5 2.5L12 8L5 13.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </div>
  );
}
