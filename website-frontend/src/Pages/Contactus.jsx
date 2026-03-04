import React from "react";
import {
  FaLocationDot,
  FaPhoneVolume,
  FaLanguage
} from "react-icons/fa6";
import { FaEnvelope, FaPrayingHands, FaPaperPlane } from "react-icons/fa";
import { Helmet } from "react-helmet-async";

const Contact = () => {
  return (
    <>
      <Helmet>
      <title>
        Contact Shree Annapurna Brahmana Seva Samstha | Book Ritual Services in Hyderabad
      </title>

      <meta
        name="description"
        content="Contact Shree Annapurna Brahmana Seva Samstha for Masikam, Abdikam, Samvatsarikam and Mahalayam rituals in Hyderabad. Call or WhatsApp us to schedule your Vedic ceremony."
      />

      <link
        rel="canonical"
        href="https://shreeannapurnabrahmanasevasamstha.com/contact"
      />

      <meta property="og:title" content="Contact Shree Annapurna Brahmana Seva Samstha" />
      <meta
        property="og:description"
        content="Reach out for personalized ritual support and Vedic services."
      />
      <meta
        property="og:url"
        content="https://shreeannapurnabrahmanasevasamstha.com/contact"
      />
      <meta property="og:type" content="website" />

      {/* ✅ Local Business Structured Data */}
      <script type="application/ld+json">
        {`
        {
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          "name": "Shree Annapurna Brahmana Seva Samstha",
          "image": "https://shreeannapurnabrahmanasevasamstha.com/image13.jpg",
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "Hyderabad",
            "addressRegion": "Telangana",
            "addressCountry": "IN"
          },
          "telephone": "+91-9182012421",
          "email": "padmajadevaraju63@gmail.com",
          "areaServed": ["Hyderabad", "Telangana", "Andhra Pradesh"]
        }
        `}
      </script>
    </Helmet>
    <main className="pt-28 bg-[#fdfbf7] min-h-screen">
      
      {/* ================= HERO / HEADER ================= */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <img
          src="/image13.jpg"
          alt="Contact Sri Annapurna Brahmana Seva Samastha"
          className="absolute inset-0 w-full h-full object-cover"
        />
        
        {/* Light Gradient Overlay (No Dark Colors) */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#fdfbf7] via-[#fdfbf7]/90 to-white/20"></div>
        
        {/* Texture Overlay */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')] opacity-30"></div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-100/80 border border-amber-200 text-amber-800 text-xs font-bold tracking-widest uppercase mb-6 shadow-sm backdrop-blur-md animate-bounce-short">
            <FaPrayingHands />
           Contact Us
          </span>

          <h1 className="text-4xl md:text-6xl font-serif font-bold text-stone-800 mb-6 leading-tight">
           Contact Us for <br/>
            <span className="text-amber-600">Personalized Ritual Support</span>
          </h1>

          <p className="max-w-2xl mx-auto text-stone-600 text-lg font-light bg-white/40 backdrop-blur-sm p-4 rounded-xl border border-white/50">
           Reach out to us for scheduling, questions, or guidance on Shraddha, Brahmin Bhoj,
Pitrukarma, or any other Vedic service you need.
          </p>
        </div>
      </section>

      {/* ================= CONTACT CONTENT ================= */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-start">
          
          {/* -------- LEFT: CONTACT INFO CARDS (Span 5) -------- */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="mb-8">
              <h2 className="text-3xl font-serif font-bold text-stone-800 mb-2">
                Contact Information
              </h2>
              <div className="h-1 w-20  bg-gradient-to-r from-red-900 to-amber-700  rounded-full"></div>
            </div>

            {/* Info Cards Loop */}
            {[
              {
                icon: <FaLocationDot />,
                label: "Our Location",
                value: "Hyderabad, Telanagana, India"
              },
              {
                icon: <FaPhoneVolume />,
                label: "Phone",
                values: [
                  {
                    text: "+91 91820 12421",
                    link: "tel:+919182012421"
                  },
                  {
                    text: "+91 8374571463",
                    link: "tel:+918374571463"
                  }],
                link: "tel:+919182012421"
              },
              {
                icon: <FaEnvelope />,
                label: "Email",
                value: "padmajadevaraju63@gmail.com",
                link: "mailto:padmajadevaraju63@gmail.com"
              },
              // {
              //   icon: <FaLanguage />,
              //   label: "Languages",
              //   value: " Telugu"
              // },
            ].map((item, index) => (
              <div
                key={index}
                className="group bg-white p-6 rounded-2xl border border-amber-100 shadow-sm hover:shadow-lg hover:shadow-amber-100/30 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex items-start gap-5">
                  <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-amber-50 text-white flex items-center justify-center text-xl group-hover: bg-gradient-to-r from-red-900 to-amber-700  group-hover:text-white transition-colors duration-300">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-stone-800 mb-1 group-hover:text-amber-700 transition-colors">
                      {item.label}
                    </h4>
                    {item.values ? (
      <div className="flex flex-col gap-1">
        {item.values.map((val, index) => (
          <a
            key={index}
            href={val.link}
            className="text-stone-500 text-sm 
                       hover:text-amber-600 
                       transition-colors"
          >
            {val.text}
          </a>
        ))}
      </div>
    ) : item.link ? (
      <a
        href={item.link}
        className="text-stone-500 text-sm 
                   hover:text-amber-600 
                   transition-colors"
      >
        {item.value}
      </a>
    ) : (
      <p className="text-stone-500 text-sm">{item.value}</p>
    )}
                  </div>
                </div>
              </div>
            ))}

          </div>

          {/* -------- RIGHT: CONTACT FORM (Span 7) -------- */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl border border-stone-100 shadow-xl p-8 md:p-10 relative overflow-hidden">
              
              {/* Decorative Top Border */}
              <div className="absolute top-0 left-0 w-full h-2  bg-gradient-to-r from-red-900 to-amber-700"></div>

              <div className="text-center md:text-left mb-8">
                <h3 className="text-2xl font-serif font-bold text-stone-800 mb-2">
                  Send Us a Message
                </h3>
                <p className="text-stone-500 text-sm">
                  Fill the form below and we will get back to you shortly.
                </p>
              </div>

              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-stone-500 uppercase tracking-wider ml-1">Name</label>
                    <input
                      type="text"
                      placeholder="Your Name"
                      className="w-full px-4 py-3 rounded-xl bg-[#fdfbf7] border border-stone-200 focus:bg-white focus:border-amber-400 focus:ring-4 focus:ring-amber-100 outline-none transition-all duration-300"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-stone-500 uppercase tracking-wider ml-1">Phone</label>
                    <input
                      type="tel"
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full px-4 py-3 rounded-xl bg-[#fdfbf7] border border-stone-200 focus:bg-white focus:border-amber-400 focus:ring-4 focus:ring-amber-100 outline-none transition-all duration-300"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-stone-500 uppercase tracking-wider ml-1">Email Address</label>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-[#fdfbf7] border border-stone-200 focus:bg-white focus:border-amber-400 focus:ring-4 focus:ring-amber-100 outline-none transition-all duration-300"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-stone-500 uppercase tracking-wider ml-1">Message</label>
                  <textarea
                    rows="4"
                    placeholder="Tell us about the ritual or service you need"
                    className="w-full px-4 py-3 rounded-xl bg-[#fdfbf7] border border-stone-200 focus:bg-white focus:border-amber-400 focus:ring-4 focus:ring-amber-100 outline-none transition-all duration-300 resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-xl  bg-gradient-to-r from-red-900 to-amber-700 text-white font-serif font-bold text-lg shadow-md hover:shadow-lg hover:shadow-amber-200 hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <span>Submit Request</span>
                  <FaPaperPlane />
                </button>
              </form>
            </div>
          </div>

        </div>
      </section>

      {/* Custom Animation for Short Bounce (if not in tailwind config) */}
      <style jsx>{`
        @keyframes bounce-short {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        .animate-bounce-short {
          animation: bounce-short 2s infinite;
        }
      `}</style>

    </main>
    </>
  );
};

export default Contact;