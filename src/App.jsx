import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import { Home } from "./pages/home/Home";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Men from "./components/products/Men";
import Women from "./components/products/Women";
import Vault from "./components/products/Vault";

function App() {
  return (
    <>
      <BrowserRouter basename="/comet-store-clone">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/men" element={<Men />} />
          <Route path="/women" element={<Women />} />
          <Route path="/vault" element={<Vault />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
