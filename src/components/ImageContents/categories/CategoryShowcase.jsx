import React from "react";
import "./CategoryShowcase.css";
import Aeres from "../../../assets/AERES.jpg";
import Apex from "../../../assets/APEX.jpg";
import XLOWS from "../../../assets/X LOWS.jpg";
import Aeon from "../../../assets/AEON.jpg";

const CATEGORIES = [
  {
    id: "x-lows",
    name: "X Lows",
    image: XLOWS,
    url: "/collections/x-lows",
    displayName: true,
  },
  {
    id: "apex",
    name: "Apex",
    image: Apex,
    url: "/collections/apex",
    displayName: false,
  },
  {
    id: "aeon",
    name: "Aeon",
    image: Aeon,
    url: "/collections/aeon",
    displayName: false,
  },
  {
    id: "aeres",
    name: "Aeres",
    image: Aeres,
    url: "/collections/aeres",
    displayName: false,
  },
];

export default function CategoryShowcase({ categories = CATEGORIES }) {
  return (
    <section className="cs-grid">
      {categories.map((category) => (
        <a href={category.url} className="cs-tile" key={category.id}>
          <img
            src={category.image}
            alt={category.name}
            className="cs-tile-image"
          />
          <div className="cs-tile-overlay" aria-hidden="true" />
          <h2 className={category.displayName ? "cs-tile-title" : ""}>
            {category.name}
          </h2>
          <span className="cs-tile-shop">Shop Now</span>
        </a>
      ))}
    </section>
  );
}
