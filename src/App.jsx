import { BrowserRouter, Route, Routes } from "react-router-dom";
import Header from "./Components/Header";
import Section from "./Components/Section";
import { ProductProvider } from "./context/ProductContext";
import Product from "./Components/Product";
import Footer from "./Components/Footer";
import ProductDetail from "./Components/ProductDetail"; // ✅ import detail page
import './App.css';
import { useRef } from "react";

const App = () => {
  const productRef = useRef(null);
  const footerRef = useRef(null);

  const scrollToMenu = () => {
    productRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToFooter = () => {
    footerRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <ProductProvider>
      <BrowserRouter>
        <Header onMenuClick={scrollToMenu} onAboutClick={scrollToFooter} />
        <Routes>
          <Route path="/" element={<><Section/><Product ref={productRef}/></>} />
          <Route path="/product/:id" element={<ProductDetail />} />
        </Routes>
        <div ref={footerRef}>
          <Footer />
        </div>
      </BrowserRouter>
    </ProductProvider>
  );
};

export default App;
