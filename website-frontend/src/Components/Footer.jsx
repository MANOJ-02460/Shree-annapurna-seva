import React from 'react';
import { FaPhone, FaMapLocationDot, FaEnvelope, FaLayerGroup, FaVideo, FaLanguage, FaMapPin, FaGlobe, FaCircleCheck } from "react-icons/fa6"; // <-- CORRECTED IMPORT
import { Link } from "react-router-dom";


const footerLinks = {
    "Home": "/",
    "About Us": "/about",
    "Our Services": "/services",
    "Blog": "/blog",
    "Gallery": "/gallery",
    "Contact Us": "/contact"
};

const serviceLinks = {
  "Masikam ": "masikam",
  "Abdikam ": "abdikam",
  "Samvatsarikam": "samvatsarikam",
  "Mahalayam": "mahalayam"
};




// Data for Services by Region
// const regionServices = [
//     {
//         city: "Bangalore",
//         services: ["Hindi Pandits", "Kannada Vadhyars", "Tamil Vadhyars", "Telugu Purohits", "Maratha Priests", "Astrologers"]
//     },
//     {
//         city: "Chennai",
//         services: ["Tamil Vadhyars", "Telugu Purohits", "Kannada Pandits", "Brahmin Priests", "Grah Shanti", "Homam Experts"]
//     },
//     {
//         city: "Hyderabad",
//         services: ["Telugu Purohits", "Hindi Pandits", "Tamil Priests", "Satyanarayan Pooja", "Vastu Consultants", "Numerologists"]
//     },
//     {
//         city: "Delhi NCR",
//         services: ["Hindi Pandits", "Punjabi Granthis", "Bengali Priests", "Katyayani Pooja", "Mundan Ceremony", "Marriage Priests"]
//     },
//     {
//         city: "Mumbai",
//         services: ["Hindi Pandits", "Marathi Purohits", "Gujarati Pandits", "North Indian Brahmin", "Griha Pravesh", "Naamkaran"]
//     },
//     {
//         city: "Pune",
//         services: ["Marathi Purohits", "Hindi Pandits", "Kannada Pandits", "Satyanarayan Pooja", "Wedding Rituals", "Last Rites"]
//     },
//     {
//         city: "Kolkata",
//         services: ["Bengali Priests", "Hindi Pandits", "Durga Puja", "Lakshmi Puja", "Annaprashan", "Marriage"]
//     },
//     {
//         city: "Ahmedabad",
//         services: ["Gujarati Pandits", "Hindi Pandits", "Satyanarayan", "Grah Shanti", "Matru Pujan", "Jain Pujaris"]
//     }
// ];

const Footer = () => {
    return (
        <footer className="bg-[#fbf8f3] text-stone-700 pt-16 pb-8 font-sans relative">

            {/* Soft Top Border */}
            <div className="w-full h-[3px] bg-gradient-to-r from-[#fbf8f3] via-orange-300 to-[#fbf8f3] mx-auto mb-12"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* ================= TOP SECTION: 4 Columns ================= */}
                {/* Mobile: 1 Col, Tablet: 2 Col, Desktop: 4 Col */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-16">

                    {/* 1. Contact Info */}
                    <div>
                        <div className="flex flex-col items-start mb-6">
                            <h3 className="text-xl font-serif font-bold text-[#8c6b4e] tracking-widest uppercase">Contact</h3>
                            <div className="h-[1px] w-16 bg-orange-200 mt-2 rounded-full"></div>
                        </div>

                        <p className="mb-6 text-stone-500 text-sm leading-relaxed font-light">
                            Preserving purity of ancient Indian ceremonies with devotion and care.
                        </p>
                        <ul className="space-y-4 text-sm">
                            <li className="flex items-center gap-3 group">
                                <span className="bg-orange-50 p-2 rounded-full text-[#d97706] group-hover:bg-[#d97706] group-hover:text-white transition-all">
                                    <FaMapLocationDot />
                                </span>
                                <span className="text-stone-600 group-hover:text-stone-800">Hyderabad, Telangana</span>
                            </li>
                            <li className="flex items-start gap-3 group">
  <span className="bg-orange-50 p-2 rounded-full 
                   text-[#d97706] 
                   group-hover:bg-[#d97706] 
                   group-hover:text-white 
                   transition-all">
    <FaPhone />
  </span>

  <div className="flex flex-col">
    {[
      { text: "+91 9182012421", link: "tel:+919182012421" },
      { text: "+91 8374571463", link: "tel:+918374571463" }
    ].map((phone, index) => (
      <a
        key={index}
        href={phone.link}
        className="text-stone-600 text-sm 
                   hover:text-stone-800 
                   transition-colors"
      >
        {phone.text}
      </a>
    ))}
  </div>
</li>

                           <li className="flex items-center gap-3 group">
  <a
    href="mailto:info@shreeannapurnabrahmanasevasamstha.com"
    className="flex items-center gap-3"
    aria-label="Send email to Shree Annapurna Brahmana Seva Samstha"
  >
    <span className="bg-orange-50 p-2 rounded-full text-[#d97706] 
      group-hover:bg-[#d97706] group-hover:text-white 
      transition-all duration-300">
      <FaEnvelope />
    </span>

    <span className="text-stone-600 break-all 
      group-hover:text-stone-800 transition-colors duration-300">
      info@shreeannapurnabrahmanasevasamstha.com
    </span>
  </a>
</li>

                        </ul>
                    </div>

                    {/* 2. Main Links */}
                    <div>
                        <div className="flex flex-col items-start mb-6">
                            <h3 className="text-xl font-serif font-bold text-[#8c6b4e] tracking-widest uppercase">Links</h3>
                            <div className="h-[1px] w-16 bg-orange-200 mt-2 rounded-full"></div>
                        </div>
                        <ul className="space-y-3 text-sm">
                            {['Home', 'About Us', 'Our Services', 'Blog', 'Gallery', 'Contact Us'].map((link) => (
                                <li key={link}>
                                    <Link
                                        to={footerLinks[link]}
                                        className="flex items-center gap-2 text-stone-500 hover:text-[#d97706] transition-colors duration-300 border-b border-transparent hover:border-orange-200 pb-1 w-max"
                                    >
                                        <span className="text-[#d97706] opacity-0 hover:opacity-100 text-xs">❧</span>
                                        {link}
                                    </Link>
                                </li>
                            ))}
                        </ul>

                    </div>

                    {/* 3. Policy Info */}
                   <div>
  <div className="flex flex-col items-start mb-6">
    <h3 className="text-xl font-serif font-bold text-[#8c6b4e] tracking-widest uppercase">
      Services
    </h3>
    <div className="h-[1px] w-16 bg-orange-200 mt-2 rounded-full"></div>
  </div>

 <ul className="space-y-3 text-sm">
  {Object.entries(serviceLinks).map(([name, slug]) => (
    <li key={slug}>
      <Link
        to={`/services/${slug}`}
        className="flex items-center gap-2 text-stone-500 hover:text-[#d97706] transition-colors duration-300 border-b border-transparent hover:border-orange-200 pb-1 w-max"
      >
        <span className="text-[#d97706] opacity-0 hover:opacity-100 text-xs">
          ❧
        </span>
        {name}
      </Link>
    </li>
  ))}
</ul>

</div>


                    {/* 4. Payment Partners */}
                    <div>
                        <div className="flex flex-col items-start mb-6">
                            <h3 className="text-xl font-serif font-bold text-[#8c6b4e] tracking-widest uppercase">Payments</h3>
                            <div className="h-[1px] w-16 bg-orange-200 mt-2 rounded-full"></div>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                            {['UPI', 'Phonepay', 'GooglePay'].map((method) => (
                                <div key={method} className="bg-white border border-stone-200 hover:border-orange-200 rounded-sm text-center py-2 text-xs font-bold text-stone-400 hover:text-[#d97706] transition-all duration-300 cursor-default shadow-sm">
                                    {method}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* ================= MIDDLE SECTION: Services by Region ================= */}
              <div className="border-t border-stone-200 pt-14 pb-14">

  <div className="text-center mb-12">
    <div className="inline-block p-3 rounded-full bg-orange-50 text-[#d97706] mb-3">
      <FaLayerGroup />
    </div>
    <h2 className="text-2xl font-serif font-bold text-stone-800 mb-2">
      Services by Region
    </h2>
    <p className="text-stone-500 text-sm font-light max-w-2xl mx-auto">
      Bringing sacred rituals to your doorstep, no matter where you are. Experience authentic ceremonies with our dedicated service approach.
    </p>
  </div>

  {/* Two-Column Layout */}
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
    
    {/* Left Column - Service Details */}
    <div className="space-y-6">
      <div className="flex items-start gap-4 group">
        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-orange-100 to-orange-50 flex items-center justify-center text-[#d97706] group-hover:scale-110 transition-transform">
          <FaMapPin />
        </div>
        <div>
          <h4 className="font-serif font-bold text-stone-700 mb-2">
            In-Person Services
          </h4>
          <p className="text-stone-600 text-sm leading-relaxed">
            All services are conducted at our sacred premises in Hyderabad, providing an authentic atmosphere for your rituals. Our traditional space is designed to uphold the sanctity of every ceremony.
          </p>
        </div>
      </div>

      <div className="flex items-start gap-4 group">
        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-orange-100 to-orange-50 flex items-center justify-center text-[#d97706] group-hover:scale-110 transition-transform">
          <FaVideo />
        </div>
        <div>
          <h4 className="font-serif font-bold text-stone-700 mb-2">
            Virtual Participation
          </h4>
          <p className="text-stone-600 text-sm leading-relaxed">
            For customers in other regions, we perform rituals at our premises and livestream them through video calls. Participate remotely while maintaining the spiritual connection.
          </p>
        </div>
      </div>

      <div className="flex items-start gap-4 group">
        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-orange-100 to-orange-50 flex items-center justify-center text-[#d97706] group-hover:scale-110 transition-transform">
          <FaLanguage />
        </div>
        <div>
          <h4 className="font-serif font-bold text-stone-700 mb-2">
            Language & Tradition
          </h4>
          <p className="text-stone-600 text-sm leading-relaxed">
            While we welcome people from all language backgrounds, our rituals are conducted exclusively in Telugu to preserve the authentic pronunciation and spiritual essence of the mantras.
          </p>
        </div>
      </div>
    </div>

    {/* Right Column - Visual Info Box */}
    <div className="bg-gradient-to-br from-orange-50 to-white rounded-2xl p-8 border border-orange-100 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-orange-100 rounded-full -mr-16 -mt-16 opacity-50"></div>
      <div className="relative z-10">
        <h3 className="font-serif text-xl font-bold text-stone-800 mb-6">
          Our Service Commitment
        </h3>
        
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <FaCircleCheck className="text-orange-400 flex-shrink-0" />
            <span className="text-stone-600 text-sm">
              Authentic Vedic rituals performed by experienced priests
            </span>
          </div>
          <div className="flex items-center gap-3">
            <FaCircleCheck className="text-orange-400 flex-shrink-0" />
            <span className="text-stone-600 text-sm">
              High-quality video streaming for remote participation
            </span>
          </div>
          <div className="flex items-center gap-3">
            <FaCircleCheck className="text-orange-400 flex-shrink-0" />
            <span className="text-stone-600 text-sm">
              Traditional Telugu mantras for maximum spiritual benefit
            </span>
          </div>
          <div className="flex items-center gap-3">
            <FaCircleCheck className="text-orange-400 flex-shrink-0" />
            <span className="text-stone-600 text-sm">
              Personalized attention to every ritual detail
            </span>
          </div>
          <div className="flex items-center gap-3">
            <FaCircleCheck className="text-orange-400 flex-shrink-0" />
            <span className="text-stone-600 text-sm">
              Inclusive services for all customers worldwide
            </span>
          </div>
        </div>

        <div className="mt-8 p-4 bg-white rounded-lg border border-orange-200">
          <div className="flex items-center gap-2 text-stone-700">
            <FaGlobe className="text-orange-400" />
            <span className="font-semibold text-sm">
              Serving Customers Globally
            </span>
          </div>
          <p className="text-stone-500 text-xs mt-2">
            From Hyderabad to the world, we bring sacred traditions to your home.
          </p>
        </div>
      </div>
    </div>
  </div>
</div>


                {/* ================= BOTTOM SECTION: Copyright ================= */}
                <div className="border-t border-stone-200 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-stone-400 gap-4">
                    <p className="font-serif italic text-stone-500">&copy; 2026 Shree Annapurna Brahmana Seva Samstha. Honoring Divine.</p>
                    <div className="flex gap-4">
                        <a href="#" className="hover:text-[#d97706] transition-colors">Privacy</a>
                        <a href="#" className="hover:text-[#d97706] transition-colors">Terms</a>
                    </div>
                </div>

            </div>
        </footer>
    );
};

export default Footer;