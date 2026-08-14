import React from "react";
import "./BumblebeeBanner.css";
import bumblebeeImage from "../../../assets/BUMBLEBEE.webp";

export default function BumblebeeBanner({
  shopUrl = "/collections/bumblebee",
}) {
  return (
    <section className="bb-banner">
      <div className="bb-image-wrap">
        <img
          src={bumblebeeImage}
          alt=""
          className="bb-image"
          aria-hidden="true"
        />
      </div>

      <div className="bb-content">
        <p className="bb-eyebrow">Born from Sunshine</p>
        <h1 className="bb-headline">Bumblebee</h1>
        <a href={shopUrl} className="bb-shop-now">
          Shop Now
        </a>
      </div>
    </section>
  );
}
