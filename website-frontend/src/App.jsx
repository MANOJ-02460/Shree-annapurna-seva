import React from 'react';
import Navbar from './Components/Navbar';
import Footer from './Components/Footer';
import Home from './Pages/Home';
import About from './Pages/Aboutus';
import Services from './Pages/Ourservices';
import Blog from './Pages/Blog';
import BlogDetail from './Pages/Blogdetails';
import Gallery from './Pages/Gallery';
import Contact from './Pages/Contactus';
import ServiceDetail from './Pages/Servicedetails';
// import PrivacyPolicy from './Legals/Privacypolicy';
// import RefundPolicy from './Legals/Refundpolicy';
// import FAQ from './Legals/Faqs';
import { Routes, Route } from 'react-router-dom';
import "./App.css"
// import TermsConditions from './Legals/Termsconditions';
import { Helmet } from "react-helmet-async";

const App = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      {/* Your Page Content
      <main className="flex-grow bg-orange-50 py-20 px-4 text-center">
        <h1 className="text-4xl font-serif font-bold text-gray-800 mb-6">About Indian Rituals</h1>
        <p className="text-gray-600 mb-8 leading-relaxed">
            This page demonstrates the separate Navbar and Footer components.
        </p>
      </main> */}
       <Routes>
          {/* Home Route */}
          <Route path="/" element={<Home />} />

          {/* Standard Routes */}
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogDetail/>}/>
          <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact" element={<Contact />} />
        
        {/* <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<TermsConditions />} />
        <Route path="/refund-policy" element={<RefundPolicy />} />
        <Route path="/faqs" element={<FAQ />} /> */}

          {/* Dynamic Route for Service Details (matches links in Navbar dropdown) */}
          <Route path="/services/:slug" element={<ServiceDetail />} />
        </Routes>


      <Footer />
    </div>
  );
};

export default App;