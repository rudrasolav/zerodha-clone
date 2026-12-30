import React from 'react';
import ReactDOM from 'react-dom/client';
import {BrowserRouter, Routes, Route} from "react-router-dom";
import './index.css';
import HomePage from './landing_page/home/HomePage.js';
import SignUp from './landing_page/signup/Signup.js';
import AboutPage from './landing_page/about/AboutPage.js';
import ProductPage from './landing_page/products/ProductPage.js';
import PricingPage from './landing_page/pricing/PricingPage.js';
import SupportPage from './landing_page/support/SupportPage.js';
import Footer from './landing_page/Footer.js';
import TopNav from './landing_page/TopNav.js';
import NotFound from './landing_page/NotFound.js';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
   <TopNav></TopNav>
    <Routes>
      <Route path="/" element={<HomePage></HomePage>}></Route>
      <Route path="/signup" element={<SignUp></SignUp>}></Route>
      <Route path="/about" element={<AboutPage></AboutPage>}></Route>
      <Route path="/products" element={<ProductPage></ProductPage>}></Route>
      <Route path="/pricing" element={<PricingPage></PricingPage>}></Route>
      <Route path="/support" element={<SupportPage></SupportPage>}></Route>
      <Route path="*" element={<NotFound></NotFound>}></Route>
    </Routes>
   <Footer></Footer>
  </BrowserRouter>
);
