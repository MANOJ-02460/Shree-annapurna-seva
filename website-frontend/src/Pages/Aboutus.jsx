import React from "react";
import { Link } from "react-router-dom";
import {
  FaPrayingHands,
  FaUsers,
  FaAward,
  FaBookOpen,
  FaCheckCircle,
  FaMapMarkedAlt,
  FaHandHoldingHeart,
} from "react-icons/fa";

const About = () => {
  return (
    <main className="pt-30 bg-[#fdfbf7] min-h-screen font-sans text-stone-800">

      {/* ================= PAGE HEADER ================= */}
     <section className="relative overflow-hidden bg-gradient-to-br from-red-950 via-red-900 to-amber-950 text-white">
        
        <div className="grid lg:grid-cols-2 min-h-[600px]">
            
            {/* LEFT SIDE: Content */}
            <div className="flex flex-col justify-center px-6 py-20 md:px-16 relative z-10 order-2 lg:order-1">
                
                {/* Decorative Border */}
                <div className="absolute top-10 left-0 w-1 h-32 bg-gradient-to-b from-amber-400 to-transparent"></div>

                {/* Badge */}
                <span className="inline-flex items-center self-start gap-2 px-4 py-2.5 rounded-full border border-amber-500/30 bg-white/5 text-amber-200 text-xs font-bold tracking-widest uppercase mb-8 backdrop-blur-sm shadow-lg">
                    <FaPrayingHands className="animate-pulse" />
                    About Us
                </span>

                {/* Title */}
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6 leading-tight drop-shadow-lg">
                    Shree Annapurna <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-amber-500">
                        Brahmana Seva Samstha
                    </span>
                </h1>

                {/* Description */}
                <p className="max-w-xl text-lg md:text-xl text-red-100/80 font-light leading-relaxed mb-10">
                    We are dedicated to preserving ancient Sanatana Dharma customs by performing
rituals that align with scriptural guidance and cultural heritage. With deep respect for
your intentions, we offer services that help you fulfill Pitru Karmas, remove spiritual
obstacles, and invite divine blessings.
                </p>

                {/* CTA Button */}
                <div>
                    <Link 
                        to="/contact" 
                        className="group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-amber-600 text-red-950 font-bold hover:bg-amber-500 transition-all duration-300 shadow-lg shadow-amber-900/50 hover:shadow-amber-500/40"
                    >
                        Join Our Seva 
                        <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </Link>
                </div>
            </div>

            {/* RIGHT SIDE: Image */}
            <div className="relative hidden lg:block order-1 lg:order-2 h-full">
                {/* Image Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-l from-transparent to-red-950/80 z-10"></div>
                
                <img 
                    src="image12.jpg" 
                    alt="Temple Pillars" 
                    className="absolute inset-0 w-full h-full object-cover"
                />
                
                {/* Decorative Pattern on Image */}
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')] opacity-5 z-0 mix-blend-overlay"></div>
            </div>

        </div>
        
        {/* Background Glow (Behind Content) */}
        <div className="absolute top-0 left-0 w-1/2 h-full bg-amber-500/5 blur-[100px] -z-0"></div>

</section>

      {/* ================= WHO WE ARE ================= */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Visual Side */}
<div className="relative order-2 lg:order-1 group">
  <div className="absolute -inset-4 bg-gradient-to-br from-amber-200/50 to-red-200/50 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>

  <div className="relative bg-[#fff] p-10 rounded-3xl shadow-2xl border border-stone-100">
    
    <h3 className="text-2xl font-serif font-bold text-gray-900 mb-8 border-b border-stone-100 pb-4">
      Our Core Services
    </h3>

    <ul className="space-y-6">
      {[
        {
          title: "Pitrukarma & Shraddha Puja Services",
          desc: "Rituals to honor departed souls and seek peace for ancestors."
        },
        {
          title: "Brahmin Bhoj & Annadanam",
          desc: "Offering sattvic meals to Brahmins as a sacred act of Anna Daan."
        },
        {
          title: "Annual Ritual Packages",
          desc: "Samvatsarikam, Abdikam & Masikam rites for first-year and monthly services in honor of Pitru Devatas."
        },
        {
          title: "Mahalayam Services",
          desc: "Offerings and ceremonies that invoke peace and prosperity for your family lineage."
        }
      ].map((service, index) => (
        <li
          key={index}
          className="p-4 rounded-lg hover:bg-stone-50 transition-colors"
        >
          <div className="flex gap-4 items-start">
            
            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-red-50 text-red-800 flex items-center justify-center font-bold">
              {index + 1}
            </div>

            <div>
              <h4 className="font-semibold text-red-900 mb-1">
                {service.title}
              </h4>
              <p className="text-stone-600 text-sm leading-relaxed">
                {service.desc}
              </p>
            </div>

          </div>
        </li>
      ))}
    </ul>

  </div>
</div>



          {/* Text Side */}
          <div className="order-1 lg:order-2 space-y-6">
            <div className="w-20 h-1 bg-gradient-to-r from-amber-500 to-red-800 rounded-full"></div>
            <h2 className="text-4xl font-serif font-bold text-stone-900 leading-tight">
              Preserving the Flame <br />of Vedic Tradition
            </h2>

            <p className="text-stone-600 leading-relaxed text-lg">
              <strong className="text-red-900">Shree Annapurna Brahmana Seva Samstha</strong> we serve families with authentic Vedic
rituals, ancestral services, and Brahmana Seva guided by tradition, devotion, and purity
of purpose. Our mission is to help you honor your ancestors, perform sacred rites
correctly, and experience spiritual peace.
            </p>

            <p className="text-stone-600 leading-relaxed">
              Our Vedic priests, bhoktas, and cooks maintain complete satpavitra (pure and sacred) discipline while performing Agnihotra, Homa, and Parvana Vidanam.
            </p>

            <p className="text-stone-600 leading-relaxed italic border-l-4 border-amber-500 pl-4">
              "Through our seva, we aim to support Brahmana communities and preserve the divine knowledge passed down through generations."
            </p>
            
          </div>

        </div>
      </section>

     <section className="py-20 bg-gradient-to-br from-[#fdfbf7] to-[#f5f0eb]">
  <div className="max-w-6xl mx-auto px-6">
    
    <div className="bg-white rounded-3xl shadow-xl border border-stone-100 p-10 md:p-14 relative overflow-hidden">
      
      {/* Decorative Glow */}
      <div className="absolute -top-20 -right-20 w-60 h-60 bg-amber-200/30 rounded-full blur-3xl"></div>

      {/* Heading */}
      <div className="mb-8">
        <h3 className="text-3xl md:text-4xl font-serif font-bold text-red-900 mb-4">
          Why Choose Our Vedic Ancestral Services
        </h3>
        <div className="w-20 h-1 bg-gradient-to-r from-amber-500 to-red-800 rounded-full"></div>
      </div>

      {/* Description */}
      <div className="space-y-5 text-stone-600 leading-relaxed text-lg">
        <p>
          We combine Vedic discipline with compassion, guiding every step of your ritual with respect, clarity, and adherence to scripture. Families trust us for thoughtful support during life’s most sacred moments.
        </p>

        <p>
          At <strong className="text-red-900">Shree Annapurna Brahmana Seva Samstha</strong>, every ritual is conducted by experienced and respected Brahmin priests who adhere to Vedic shastras and purity standards.
        </p>
      </div>

      {/* Divider */}
      <div className="my-10 border-t border-stone-200"></div>

      {/* What Sets Us Apart */}
      <h4 className="text-xl font-serif font-bold text-red-900 mb-6">
        What Sets Us Apart
      </h4>

      <div className="grid md:grid-cols-2 gap-6">
        {[
          "Personalized ritual planning according to Tithi & Nakshatra",
          "Guidance through every step of ceremony",
          "Use of traditional mantras and Vedic procedures",
          "Respectful service that honors your heritage"
        ].map((point, index) => (
          <div
            key={index}
            className="flex items-start gap-4 p-4 rounded-xl bg-[#fdfbf7] border border-stone-100 hover:shadow-md transition-all duration-300"
          >
            <div className="w-10 h-10 flex-shrink-0 rounded-full bg-red-50 text-red-900 flex items-center justify-center">
              <FaCheckCircle />
            </div>

            <p className="text-stone-700 font-medium text-sm leading-relaxed">
              {point}
            </p>
          </div>
        ))}
      </div>

    </div>
  </div>
</section>


      {/* ================= OUR MISSION ================= */}
   <section className="bg-[#f5f0eb] py-24 relative overflow-hidden">
  {/* Background Decoration */}
  <div className="absolute top-0 right-0 w-1/2 h-full opacity-5 bg-[url('https://www.transparenttextures.com/patterns/black-linen.png')]"></div>

  <div className="max-w-7xl mx-auto px-6 relative z-10">
    <div className="text-center mb-20">
      <span className="text-red-900 font-bold tracking-widest text-xs uppercase mb-2 block">
        Our Foundation
      </span>
      <h2 className="text-3xl md:text-5xl font-serif font-bold text-stone-900 mb-4">
        Mission & Values
      </h2>
      <div className="h-1 w-24 bg-gradient-to-r from-amber-500 to-red-800 mx-auto rounded-full"></div>
    </div>

    {/* ================= PILLARS GRID ================= */}
    <div className="grid md:grid-cols-3 gap-8">
      
      {[
        {
          icon: <FaPrayingHands />,
          title: "Why Shree Annapurna Brahmana Seva Samstha",
          desc: "We combine Vedic discipline with compassion, guiding every step of your ritual with respect, clarity, and adherence to scripture. Families trust us for thoughtful support during life’s most sacred moments."
        },
        {
          icon: <FaUsers />,
          title: "Journey of Seva & Tradition",
          desc: "Built on years of dedicated service and hands-on involvement, our journey reflects deep experience in Agnihotra, Parvana Vidanam, Shraddha karmas, and all stages of ritual execution, carried out with devotion and personal responsibility."
        },
        {
          icon: <FaAward />,
          title: "Commitment, Vision & Mission",
          desc: "We are devoted to preserving Abdikam, Masikam, Samvatsarikam, and Mahalayam rituals with discipline and sincerity, supporting spiritual harmony, cultural values, and continuity of sacred traditions for future generations."
        },
      ].map((item, index) => (
        <div 
          key={index} 
          className="group relative bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
        >
          {/* Top Header Area */}
          <div className="h-32 bg-gradient-to-br from-red-950 to-red-900 rounded-t-3xl transition-all duration-500 group-hover:rounded-br-[40px]"></div>
          
          {/* Number Watermark */}
          <div className="absolute top-4 right-6 text-red-900/10 font-serif font-bold text-6xl select-none group-hover:text-red-900/20 transition-colors">
            0{index + 1}
          </div>

          {/* Main Content Area */}
          <div className="relative z-10 px-6 pb-10 text-center">
            
            {/* Floating Icon Circle */}
            <div className="w-28 h-28 mx-auto bg-white rounded-full shadow-xl p-1 -mt-14 mb-6 group-hover:scale-110 transition-transform duration-500 border-4 border-[#f5f0eb]">
              <div className="w-full h-full bg-gradient-to-br from-amber-50 to-white rounded-full flex items-center justify-center text-5xl text-red-900 transition-colors duration-300 group-hover:bg-red-900 group-hover:text-amber-200">
                {item.icon}
              </div>
            </div>

            <h3 className="font-serif font-bold text-2xl text-stone-900 mb-4 group-hover:text-red-900 transition-colors">
              {item.title}
            </h3>
            
            <p className="text-stone-600 leading-relaxed text-sm px-2">
              {item.desc}
            </p>
          </div>
        </div>
      ))}

    </div>
  </div>
</section>


      {/* ================= REACH & SERVICES ================= */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            
            {/* Text & Services Grid */}
            <div>
              <h2 className="text-4xl font-serif font-bold text-stone-900 mb-6">
                Our Reach & <br/><span className="text-red-900">Sacred Offerings</span>
              </h2>
              <p className="text-stone-600 mb-8 text-lg">
                We serve customers across multiple cities in India, ensuring that every ritual is performed in accordance with local customs and Vedic precision.
              </p>

              <h4 className="font-serif font-bold text-stone-800 mb-4 flex items-center gap-2">
                <span className="w-8 h-[1px] bg-amber-600"></span> Rituals We Offer
              </h4>

              <div className="grid grid-cols-2 gap-3">
                {[
  "Masikam",
  "Abdikam",
  "Samvatsarikam",
  "Mahalayam"
]
.map((ritual) => (
                  <div key={ritual} className="flex items-center gap-3 p-3 bg-white border border-stone-200 rounded-lg hover:border-red-200 hover:shadow-md hover:-translate-y-1 transition-all duration-300 cursor-default group">
                    <div className="w-2 h-2 rounded-full bg-amber-500 group-hover:bg-red-600"></div>
                    <span className="text-stone-700 font-medium text-sm group-hover:text-red-900 transition-colors">{ritual}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Map Card */}
            <div className="relative">
              <div className="sticky top-32">
                 <div className="bg-gradient-to-br from-stone-100 to-white border border-stone-200 rounded-3xl p-10 shadow-xl relative overflow-hidden">
                    {/* Decorative Circle */}
                    <div className="absolute -top-10 -right-10 w-40 h-40 bg-amber-500/10 rounded-full blur-3xl"></div>
                    
                    <div className="relative z-10 text-center">
                      <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center text-red-900 mx-auto mb-6 shadow-lg border-4 border-amber-100">
                        <FaMapMarkedAlt className="text-5xl" />
                      </div>
                      <h3 className="font-serif font-bold text-2xl text-stone-800 mb-4">
                        Serving Across India
                      </h3>
                      <p className="text-stone-600 mb-8">
                        With trusted priests and regional experts in major cities, we ensure rituals are performed in accordance with local customs, anywhere, anytime.
                      </p>
                      <Link 
                        to="/contact" 
                        className="inline-block px-6 py-3 rounded-lg bg-stone-800 text-white font-medium hover:bg-red-900 transition-colors"
                      >
                        Find a Service Near You
                      </Link>
                    </div>
                 </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="relative py-24 text-center text-white overflow-hidden">
        {/* Deep Spiritual Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-red-950 via-red-900 to-amber-950"></div>
        {/* Pattern */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')] opacity-15 mix-blend-overlay"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <div className="mb-6 inline-flex items-center justify-center p-3 bg-white/5 backdrop-blur-sm rounded-full border border-amber-500/30 shadow-2xl shadow-amber-900/50">
             <FaHandHoldingHeart className="text-4xl text-amber-400" />
          </div>
          
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6 leading-tight">
            Experience Rituals Performed with True Devotion
          </h2>
          
          <p className="text-amber-100/90 mb-10 text-lg max-w-2xl mx-auto font-light">
            Connect with us to book authentic Vedic rituals performed
            with discipline, purity, and sacred intent.
          </p>
          
          <Link
            to="/contact"
            className="inline-block px-10 py-4 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-red-950 font-serif font-bold rounded-full shadow-lg shadow-amber-500/20 hover:shadow-amber-500/40 hover:-translate-y-1 hover:scale-105 transition-all duration-300"
          >
            Contact Us Today
          </Link>
        </div>
      </section>

    </main>
  );
};

export default About;