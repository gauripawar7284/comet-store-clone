import React from "react";
import "./Hero.css";

const heroImage =
  "	https://www.wearcomet.com/cdn/shop/files/homepage_web_cortado_n.jpg?v=1776687970&width=2000";

export const Hero = () => {
  return (
    <div className="hero">
      <div className="hero-content">
        <div className="hero-text">
          <h2>Elevate your everyday</h2>
          <h1>X Lows Cartado</h1>
        </div>
        <div className="hero-button-container">
          <button className="shop-now">Shop Women</button>
          <button className="shop-now">Shop Men</button>
        </div>
      </div>

      <div className="hero-image-wrap">
        <img
          src={heroImage}
          alt="Comet X Lows Cartado sneaker"
          className="hero-image"
        />
      </div>
    </div>
  );
};
