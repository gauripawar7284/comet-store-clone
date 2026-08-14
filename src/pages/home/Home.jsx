import React, { useState } from "react";
import { Navbar } from "../../components/navbar/Navbar";
import { Hero } from "../../components/hero/Hero";
import { Products } from "../../components/products/Products";
import ImageContents from "../../components/ImageContents/ImageContents";
import BumblebeeBanner from "../../components/ImageContents/banner/BumblebeeBanner";
import CategoryShowcase from "../../components/ImageContents/categories/CategoryShowcase";
import Testimonial from "../../components/testimonial/Testimonial";
import Footer from "../../components/footer/Footer";
import LogoStrip from "../../components/ImageContents/comet-logos-strip/LogoStrip";

export const Home = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <ImageContents />
      <BumblebeeBanner />
      <CategoryShowcase />
      <Testimonial />
      <LogoStrip />
      <Footer />
    </>
  );
};
