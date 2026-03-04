import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  FaPrayingHands,
  FaCheckCircle,
  FaCalendarAlt,
  FaPhoneVolume,
  FaClock,
  FaRegLightbulb,
  FaArrowLeft,
  FaShareAlt,
  FaHeart,
  FaBook,
  FaFeather,
  FaOm,
  FaListOl,
  FaTasks
} from "react-icons/fa";
import { HiUserCircle , HiStar } from "react-icons/hi";
import { Helmet } from "react-helmet-async";

/* ================= SERVICE DATA ================= */
const services = {
  masikam: {
    title: "Masikam",
    subtitle: "Monthly Ritual Services",
    banner: "/image8.jpg",
    intro:
      "A series of monthly rites for the first year post-departure, inviting peace and honoring ancestors through consistent Vedic procedures.",
    benefits: [
      "Ensures peace to departed souls",
      "Reduces Pitru Dosha effects",
      "Brings family harmony",
      "Improves spiritual balance",
      "Prevents recurring obstacles"
    ],
    includes: [
      "Experienced Vedic Priest",
      "Pindam & Tarpanam rituals",
      "Mantra chanting as per Shastra",
      "Guided sankalpam",
      "Prasadam & blessings"
    ],
    timing: "Performed monthly on Amavasya or ancestor’s tithi.",
    duration: "Approx. 90 Minutes",
    process: [
      "Sankalpam for ancestors",
      "Pindam preparation",
      "Tarpanam with sesame water",
      "Mantra japa",
      "Dakshina & blessings"
    ],
    preparation: [
      "Observe cleanliness and purity",
      "Prepare cooked rice and vegetables",
      "Arrange black sesame seeds",
      "Wear traditional attire",
      "Maintain fasting if advised"
    ],
    price: "Price: ₹5,000",
    spiritualSignificance: {
      meaning:
        "Masikam maintains a continuous spiritual connection between descendants and ancestors.",
      philosophy:
        "Regular remembrance ensures ancestral satisfaction and prevents karmic imbalance.",
      scripture:
        "Mentioned in Garuda Purana and Dharma Shastras as a mandatory monthly duty.",
      benefits: [
        "Protects family lineage",
        "Removes ancestral unrest",
        "Strengthens spiritual roots",
        "Promotes generational blessings"
      ],
      mantra: "ॐ पितृभ्यो नमः",
      mantraMeaning: "Salutations to the ancestors."
    }
  },

  abdikam: {
    title: "Abdikam",
    subtitle: "First-Year Special Puja",
    banner: "/image9.jpg",
    intro:
      "Performed to bring peace and continuity for the departed soul, this ritual includes offerings, chanting, and sacred rites according to family lineage and scriptures. ",
    benefits: [
      "Fulfills annual ancestral obligation",
      "Brings Pitru blessings",
      "Prevents generational doshas",
      "Promotes prosperity",
      "Ensures family peace"
    ],
    includes: [
      "Complete Shraddha ritual",
      "Pindam & Tarpanam",
      "Brahmin Bhojan guidance",
      "Mantra chanting",
      "Priestly consultation"
    ],
    timing: "Performed once a year on the ancestor’s tithi.",
    duration: "Approx. 90 Minutes",
    process: [
      "Sankalpam",
      "Pind Daan",
      "Tarpanam",
      "Brahmin feeding",
      "Charity & dakshina"
    ],
    preparation: [
      "Fasting or light food",
      "Prepare shraddha bhojanam",
      "Arrange kusha grass & sesame",
      "Avoid auspicious activities that day"
    ],
    price: "Price: ₹5,000",
    spiritualSignificance: {
      meaning:
        "Abdikam ensures the annual nourishment of ancestral souls.",
      philosophy:
        "Annual remembrance sustains the spiritual contract between generations.",
      scripture:
        "Detailed in Garuda Purana and Manusmriti.",
      benefits: [
        "Removes Pitru Dosha",
        "Protects family lineage",
        "Enhances spiritual merit"
      ],
      mantra: "ॐ स्वधा नमः",
      mantraMeaning: "Offering made with reverence to ancestors."
    }
  },

  samvatsarikam: {
    title: "Samvatsarikam",
    subtitle: "Annual Ritual for First-Year Remembrance",
    banner: "/image6.jpg",
    intro:
      "A comprehensive four-day ceremony to honor your loved one’s first annual sacred memory through scripture-guided ceremonies, mantra recitations, and offerings with priestly precision.",
    benefits: [
      "Ensures ancestral liberation",
      "Balances karmic debts",
      "Protects descendants",
      "Enhances spiritual strength"
    ],
    includes: [
      "Advanced Shraddha rituals",
      "Extended mantra chanting",
      "Homam if required",
      "Charity guidance"
    ],
    timing: "Performed yearly on the exact lunar tithi.",
    duration: "Duration will be discussed during the confirmation call",
    process: [
      "Sankalpam",
      "Pind Daan",
      "Tarpanam",
      "Charity & Brahmin bhojanam"
    ],
    preparation: [
      "Strict fasting",
      "White traditional clothing",
      "Mental purity and silence"
    ],
    price: "Negotiated on Call",
    spiritualSignificance: {
      meaning:
        "Samvatsarikam is crucial for ancestral elevation.",
      philosophy:
        "It completes the yearly karmic cycle for the departed.",
      scripture:
        "Referenced in Garuda Purana.",
      benefits: [
        "Ancestral peace",
        "Spiritual protection",
        "Generational blessings"
      ],
      mantra: "ॐ पितृदेवताभ्यो नमः",
      mantraMeaning: "Salutations to ancestral deities."
    }
  },

  mahalayam: {
    title: "Mahalayam",
    subtitle: "Special Ancestral Rituals",
    banner: "/image7.jpg",
    intro:
      "A special ancestral service guiding families through meaningful traditional rites that honor lineage and invoke blessings for future generations.",
    benefits: [
      "Liberates multiple generations",
      "Removes severe Pitru Dosha",
      "Brings prosperity and health",
      "Highly spiritually potent"
    ],
    includes: [
      "Mahalayam Shraddha",
      "Pindam for all ancestors",
      "Tarpanam",
      "Special mantras"
    ],
    timing: "Performed during Pitru Paksha Amavasya.",
    duration: "Duration will be discussed during the confirmation call",
    process: [
      "Sankalpam",
      "Sarva Pitru Shraddha",
      "Tarpanam",
      "Charity & bhojanam"
    ],
    preparation: [
      "Complete fasting recommended",
      "Avoid auspicious activities",
      "Maintain purity and discipline"
    ],
    price: "Negotiated on Call",
    spiritualSignificance: {
      meaning:
        "Mahalayam offers collective salvation to ancestors.",
      philosophy:
        "Pitru Paksha opens a gateway between worlds.",
      scripture:
        "Extensively described in Garuda Purana.",
      benefits: [
        "Multi-generational blessings",
        "Karmic clearance",
        "Family prosperity"
      ],
      mantra: "ॐ महालय पितृभ्यो नमः",
      mantraMeaning: "Salutations to all ancestors during Mahalayam."
    }
  }
};


/* ================= COMPONENT ================= */
const ServiceDetails = () => {
  const { slug } = useParams();
  const service = services[slug];
  const navigate = useNavigate();
  const [isLiked, setIsLiked] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [isLoading, setIsLoading] = useState(true);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, [slug]);

 if (!service) {
  return (
    <>
      <Helmet>
        <title>Service Not Found | Shree Annapurna</title>
        <meta
          name="description"
          content="The requested ritual service could not be found."
        />
      </Helmet>

      <div className="min-h-screen flex items-center justify-center bg-stone-50">
        <div className="text-center p-8 bg-white rounded-2xl shadow-lg max-w-md mx-auto">
          <h2 className="text-2xl font-bold text-stone-800 mb-2">
            Service Not Found
          </h2>
          <Link
            to="/services"
            className="px-6 py-3 bg-gradient-to-r from-red-900 to-amber-700 text-white rounded-full"
          >
            Back to Services
          </Link>
        </div>
      </div>
    </>
  );
}

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-stone-50">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-orange-200 border-t-orange-600 rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-stone-600">Loading service details...</p>
        </div>
      </div>
    );
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: service.title,
        text: service.subtitle,
        url: window.location.href
      });
    } else {
      // Fallback for browsers that don't support Web Share API
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  const handleLike = () => {
    setIsLiked(!isLiked);
    // Here you would typically update a backend or local storage
  };

  const handleImageError = () => {
    setImageError(true);
  };

  // Fallback image if the main image fails to load
  const fallbackImage = "https://images.pexels.com/photos/414612/pexels-photo-414612.jpeg?auto=format&fit=crop&w=1600&q=80";

  return (
    <main className="bg-stone-50 min-h-screen">
      {/* ================= BREADCRUMB ================= */}
      <div className="bg-white border-b border-stone-100 py-3 px-6">
        <div className="max-w-7xl mx-auto flex items-center text-sm">
          <Link to="/" className="text-stone-500 hover:text-stone-700 transition-colors">Home</Link>
          <span className="mx-2 text-stone-400">/</span>
          <Link to="/services" className="text-stone-500 hover:text-stone-700 transition-colors">Services</Link>
          <span className="mx-2 text-stone-400">/</span>
          <span className="text-stone-800 font-medium">{service.title}</span>
        </div>
      </div>

      {/* ================= HERO SECTION ================= */}
      <section className="relative h-[65vh] min-h-[500px] overflow-hidden">
        {/* Background Image with Parallax Effect */}
        <div className="absolute inset-0">
          <img
            src={imageError ? fallbackImage : service.banner}
            alt={service.title}
            className="w-full h-full object-cover"
            onError={handleImageError}
          />
          {/* Enhanced Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-stone-900/95 via-stone-900/60 to-transparent"></div>

          {/* Texture Overlay */}
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')] opacity-10 mix-blend-overlay"></div>
        </div>

        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="absolute top-6 left-6 z-20 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
          aria-label="Go back"
        >
          <FaArrowLeft />
        </button>

        {/* Action Buttons */}
        <div className="absolute top-6 right-6 z-20 flex gap-3">
          <button
            onClick={handleShare}
            className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
            aria-label="Share this service"
          >
            <FaShareAlt />
          </button>
          <button
            onClick={handleLike}
            className={`w-10 h-10 backdrop-blur-sm rounded-full flex items-center justify-center transition-colors ${isLiked ? 'bg-red-500/80 text-white' : 'bg-white/20 text-white hover:bg-white/30'
              }`}
            aria-label={isLiked ? "Remove from favorites" : "Add to favorites"}
          >
            <FaHeart />
          </button>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4 sm:px-6">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full  bg-gradient-to-r from-red-900 to-amber-700  backdrop-blur-sm border border-orange-400/30 text-white text-xs font-bold tracking-widest uppercase mb-6 shadow-lg">
            <FaPrayingHands /> Authentic Vedic Ritual
          </span>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-4 drop-shadow-md leading-tight">
            {service.title}
          </h1>
          <p className="text-xl text-orange-100 font-light tracking-wide max-w-2xl mx-auto border-b border-orange-500/30 pb-6">
            {service.subtitle}
          </p>

          {/* Price Badge */}
          <div className="mt-6 bg-white/20 backdrop-blur-sm rounded-full px-6 py-2 border border-white/30">
            <span className="text-white font-bold">{service.price}</span>
          </div>
        </div>
      </section>

      {/* ================= TAB NAVIGATION ================= */}
      <section className="px-6 md:px-auto md:max-w-7xl md:mx-auto mb-8 mt-10">
        <div className="bg-white rounded-2xl shadow-md p-2 flex flex-wrap gap-2">
          {['overview', 'ritual', 'spiritual'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 rounded-xl font-medium capitalize transition-all ${activeTab === tab
                  ? 'bg-gradient-to-r from-red-900 to-amber-700 text-white shadow-md'
                  : 'text-stone-600 hover:bg-stone-100'
                }`}
            >
              {tab === 'ritual' ? 'Ritual Guide' : tab === 'spiritual' ? 'Spiritual Significance' : tab}
            </button>
          ))}
        </div>
      </section>

      {/* ================= MAIN CONTENT ================= */}
      <section className="px-6 pb-16">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-10">

          {/* LEFT COLUMN: DETAILS */}
          <div className="lg:col-span-2 space-y-10">

            {/* Tab Content */}
            {activeTab === 'overview' && (
              <>
                {/* Intro Card */}
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-stone-100">
                  <h2 className="text-3xl font-serif font-bold text-stone-800 mb-6 flex items-center gap-3">
                    <span className="w-2 h-8 bg-gradient-to-r from-red-900 to-amber-700 rounded-full"></span>
                    Overview
                  </h2>
                  <p className="text-lg text-stone-600 leading-relaxed text-justify">
                    {service.intro}
                  </p>
                </div>

                {/* Benefits Grid */}
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <FaRegLightbulb className="text-orange-500 text-2xl" />
                    <h2 className="text-2xl font-serif font-bold text-stone-800">Key Benefits</h2>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {service.benefits.map((item, i) => (
                      <div
                        key={i}
                        className="group bg-white p-5 rounded-xl border border-stone-100 shadow-sm hover:shadow-md hover:border-orange-200 transition-all duration-300 flex items-start gap-4"
                      >
                        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-orange-50 text-orange-600 flex items-center justify-center group-hover:bg-gradient-to-r from-red-900 to-amber-700 group-hover:text-white transition-colors">
                          <FaCheckCircle className="text-lg" />
                        </div>
                        <span className="text-stone-700 font-medium pt-1">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* What's Included List */}
                <div className="bg-gradient-to-r from-red-900 to-amber-700 text-white p-8 rounded-2xl shadow-lg relative overflow-hidden">
                  {/* Decorative bg element */}
                  <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-orange-500 rounded-full opacity-20 blur-2xl"></div>

                  <h2 className="text-2xl font-serif font-bold mb-6 text-orange-100">What's Included</h2>
                  <ul className="space-y-4">
                    {service.includes.map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="text-orange-400 mt-1 text-lg">✦</span>
                        <span className="text-stone-300 leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </>
            )}

            {activeTab === 'ritual' && (
              <div className="space-y-8">
                {/* Process Section */}
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-stone-100">
                  <h2 className="text-3xl font-serif font-bold text-stone-800 mb-6 flex items-center gap-3">
                    <FaListOl className="text-orange-500" />
                    Ritual Process
                  </h2>
                  <div className="space-y-6">
                    {service.process.map((step, i) => (
                      <div key={i} className="flex gap-4">
                        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-r from-red-900 to-amber-700 text-white flex items-center justify-center font-bold">
                          {i + 1}
                        </div>
                        <div>
                          <p className="text-stone-700 font-medium">{step}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Preparation Section */}
                <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-8 rounded-2xl border border-amber-200">
                  <h2 className="text-3xl font-serif font-bold text-stone-800 mb-6 flex items-center gap-3">
                    <FaTasks className="text-orange-600" />
                    Preparation Guidelines
                  </h2>
                  <div className="space-y-4">
                    {service.preparation.map((item, i) => (
                      <div key={i} className="flex gap-3">
                        <div className="flex-shrink-0 w-6 h-6 rounded-full  bg-gradient-to-r from-red-900 to-amber-700 text-white flex items-center justify-center mt-0.5">
                          <FaCheckCircle className="text-sm" />
                        </div>
                        <p className="text-stone-700">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Timeline Visualization */}
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-stone-100">
                  <h3 className="text-xl font-serif font-bold text-stone-800 mb-6">Ritual Timeline</h3>
                  <div className="relative">
                    {/* Timeline Line */}
                    <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-r from-red-900 to-amber-700"></div>
                    
                    {/* Timeline Items */}
                    <div className="space-y-8">
                      <div className="flex gap-4">
                        <div className="relative z-10 w-12 h-12 rounded-full bg-gradient-to-r from-red-900 to-amber-700 text-white flex items-center justify-center font-bold shadow-md">
                          <FaCalendarAlt />
                        </div>
                        <div>
                          <h4 className="font-semibold text-stone-800">Pre-Ritual</h4>
                          <p className="text-sm text-stone-600">Preparation and setup before the ceremony begins</p>
                        </div>
                      </div>
                      
                      <div className="flex gap-4">
                        <div className="relative z-10 w-12 h-12 rounded-full  bg-gradient-to-r from-red-900 to-amber-700 text-white flex items-center justify-center font-bold shadow-md">
                          <FaPrayingHands />
                        </div>
                        <div>
                          <h4 className="font-semibold text-stone-800">Main Ceremony</h4>
                          <p className="text-sm text-stone-600">Core ritual proceedings with mantras and offerings</p>
                        </div>
                      </div>
                      
                      <div className="flex gap-4">
                        <div className="relative z-10 w-12 h-12 rounded-full  bg-gradient-to-r from-red-900 to-amber-700 text-white flex items-center justify-center font-bold shadow-md">
                          <FaCheckCircle />
                        </div>
                        <div>
                          <h4 className="font-semibold text-stone-800">Completion</h4>
                          <p className="text-sm text-stone-600">Final blessings and prasadam distribution</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'spiritual' && (
              <div className="space-y-8">
                {/* Spiritual Significance Header */}
                <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-8 border border-amber-200">
                  <div className="flex items-center gap-3 mb-6">
                    <FaOm className="text-orange-600 text-3xl" />
                    <h2 className="text-3xl font-serif font-bold text-stone-800">Spiritual Significance</h2>
                  </div>
                  <p className="text-lg text-stone-700 leading-relaxed mb-6">
                    {service.spiritualSignificance.meaning}
                  </p>

                  {/* Sacred Mantra */}
                  <div className="bg-white/70 backdrop-blur-sm rounded-xl p-6 border border-orange-200">
                    <h4 className="font-semibold text-stone-800 mb-3 flex items-center gap-2">
                      <FaFeather className="text-orange-500" />
                      Sacred Mantra
                    </h4>
                    <p className="text-orange-900 font-serif text-lg mb-3 text-center">
                      {service.spiritualSignificance.mantra}
                    </p>
                    <p className="text-sm text-stone-600 italic text-center">
                      {service.spiritualSignificance.mantraMeaning}
                    </p>
                  </div>
                </div>

                {/* Philosophical Context */}
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-stone-100">
                  <h3 className="text-2xl font-serif font-bold text-stone-800 mb-4 flex items-center gap-3">
                    <span className="w-2 h-6  bg-gradient-to-r from-red-900 to-amber-700 rounded-full"></span>
                    Philosophical Context
                  </h3>
                  <p className="text-stone-700 leading-relaxed mb-6">
                    {service.spiritualSignificance.philosophy}
                  </p>

                  {/* Scriptural Reference */}
                  <div className="bg-stone-50 rounded-xl p-6 border border-stone-200">
                    <h4 className="font-semibold text-stone-800 mb-3 flex items-center gap-2">
                      <FaBook className="text-stone-600" />
                      Scriptural Reference
                    </h4>
                    <p className="text-stone-600 leading-relaxed">
                      {service.spiritualSignificance.scripture}
                    </p>
                  </div>
                </div>

                {/* Spiritual Benefits */}
                <div className="bg-gradient-to-br from-stone-100 to-stone-50 rounded-2xl p-8">
                  <h3 className="text-2xl font-serif font-bold text-stone-800 mb-6">Deeper Spiritual Benefits</h3>
                  <div className="space-y-4">
                    {service.spiritualSignificance.benefits.map((benefit, i) => (
                      <div key={i} className="flex gap-3">
                        <div className="flex-shrink-0 w-8 h-8 rounded-full  bg-gradient-to-r from-red-900 to-amber-700 text-white flex items-center justify-center text-sm font-bold shadow-md">
                          {i + 1}
                        </div>
                        <p className="text-stone-700 leading-relaxed">{benefit}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Wisdom Quote */}
                <div className=" bg-gradient-to-r from-red-900 to-amber-700 text-white p-8 rounded-2xl shadow-lg relative overflow-hidden">
                  {/* Decorative bg element */}
                  <div className="absolute top-0 right-0 -mt-4 -mr-4 w-32 h-32 bg-orange-500 rounded-full opacity-10 blur-3xl"></div>

                  <h3 className="text-xl font-serif font-bold mb-4 text-orange-100">Ancient Wisdom</h3>
                  <blockquote className="text-stone-300 italic text-lg leading-relaxed">
                    "Rituals are the poetry of religion. They give expression to our deepest spiritual aspirations and connect us with the eternal wisdom of the ages."
                  </blockquote>
                  <p className="text-stone-400 text-sm mt-4">— Vedic Teaching</p>
                </div>
              </div>
            )}

          </div>

          {/* RIGHT COLUMN: STICKY SIDEBAR */}
          <aside className="hidden lg:block">
            <div className="sticky top-8 space-y-6">

              {/* Booking Card */}
              <div className="bg-white rounded-2xl shadow-xl border border-stone-200 overflow-hidden">
                <div className=" bg-gradient-to-r from-red-900 to-amber-700 p-6 text-white">
                  <p className="text-orange-100 text-sm font-semibold uppercase tracking-wider mb-1">Starts from</p>
                  <h3 className="text-3xl font-bold">{service.price}</h3>
                </div>

                <div className="p-6 space-y-6">
                  {/* Time Info */}
                  <div className="flex items-center gap-4 text-stone-600">
                    <div className="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center text-stone-800">
                      <FaClock />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-stone-400 uppercase">Duration</p>
                      <p className="font-medium text-stone-800">{service.duration}</p>
                    </div>
                  </div>

                  {/* Calendar Info */}
                  <div className="flex items-center gap-4 text-stone-600">
                    <div className="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center text-stone-800">
                      <FaCalendarAlt />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-stone-400 uppercase">Best Time</p>
                      <p className="text-sm text-stone-700 leading-snug">{service.timing}</p>
                    </div>
                  </div>

                  <hr className="border-stone-100" />

                  {/* CTA Button */}
                  <Link
                    to="/contact"
                    state={{ service: service.title }}
                    className="flex w-full items-center justify-center gap-3 px-6 py-4 rounded-xl  bg-gradient-to-r from-red-900 to-amber-700 text-white font-serif font-bold text-lg shadow-lg hover:shadow-orange-500/30 hover:-translate-y-1 transition-all duration-300"
                  >
                    <FaPhoneVolume /> Book This Ritual
                  </Link>

                  <p className="text-center text-xs text-stone-400 mt-2">
                    No payment required until confirmation
                  </p>
                </div>
              </div>

              {/* Helper Card */}
              <div className="bg-orange-50 rounded-2xl p-6 border border-orange-100">
                <h4 className="font-serif font-bold text-stone-800 mb-3">Need help deciding?</h4>
                <p className="text-sm text-stone-600 mb-4">
                  Talk to our priest to understand the muhurtham and specific requirements for your household.
                </p>
                <Link to="/contact" className="text-sm font-bold text-orange-700 hover:text-orange-800 inline-flex items-center gap-1">
                  Ask an Expert &rarr;
                </Link>
              </div>

              {/* Testimonial Card */}
              <div className="bg-white rounded-2xl p-6 shadow-md border border-stone-100">
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-amber-400">★</span>
                  ))}
                </div>
                <p className="text-stone-600 italic mb-3">“Our experience with Shree Annapurna Brahmana Seva Samstha was transformative. The priests walked us through every step and our ancestors’ peace feels so much stronger.” </p>
                <p className="text-sm font-medium text-stone-800">- Hyderabad</p>
              </div>

            </div>
          </aside>

          {/* MOBILE BOOKING BUTTON (Visible only on small screens) */}
          <div className="lg:hidden fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-stone-200 z-50">
            <Link
              to="/contact"
              state={{ service: service.title }}
              className="flex w-full items-center justify-center gap-3 px-6 py-4 rounded-xl bg-gradient-to-r from-red-900 to-amber-700 text-white font-serif font-bold text-lg shadow-lg"
            >
              <FaPhoneVolume /> Book Now
            </Link>
          </div>

        </div>
      </section>

      {/* ================= PRIEST INFORMATION SECTION ================= */}

<section className="py-16 px-6 bg-stone-50">
  <div className="max-w-7xl mx-auto">
   
    {/* <div className="text-center mb-16">
      <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-900 mb-4">
        Meet Our Expert Priests
      </h2>
      <div className="w-24 h-1 bg-gradient-to-r from-transparent via-amber-500 to-transparent mx-auto rounded-full"></div>
      <p className="text-stone-600 mt-4 max-w-2xl mx-auto">
        Our highly qualified priests bring decades of experience and deep spiritual knowledge to ensure authentic and meaningful rituals
      </p>
    </div>

    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      
     
      <div className="bg-white border border-stone-200 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 p-8 flex flex-col h-full relative overflow-hidden">
        
        
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-900 to-amber-700"></div>

        
        <div className="flex justify-between items-start mb-6">
          <div>
            <h3 className="text-2xl font-serif font-bold text-stone-900">Pandit Shankar Shastri</h3>
            <p className="text-sm font-semibold text-stone-500 uppercase tracking-wide mt-1">Head Priest</p>
          </div>
         
          <div className="w-12 h-12 bg-stone-100 rounded-full flex items-center justify-center text-stone-400">
            <HiUserCircle size={28} />
          </div>
        </div>
        
       
        <div className="flex flex-wrap gap-2 mb-6">
          <span className="bg-gradient-to-r from-red-900 to-amber-700 text-white text-xs px-3 py-1.5 rounded-full font-semibold shadow-sm">25+ Years</span>
          <span className="bg-gradient-to-r from-red-900 to-amber-700 text-white text-xs px-3 py-1.5 rounded-full font-semibold shadow-sm">Sanskrit Scholar</span>
        </div>
        
       
        <p className="text-stone-600 text-sm mb-6 leading-relaxed flex-1">
          A renowned Vedic scholar with expertise in Yajur Veda rituals. Has performed over 10,000 ceremonies across India and abroad.
        </p>
        <div className="space-y-2 mb-6">
          <div className="flex items-start gap-3 text-sm text-stone-700">
            <span className="mt-1.5 w-1.5 h-1.5 bg-amber-500 rounded-full shrink-0"></span>
            <span>Specializes in Satyanarayan & Griha Pravesham</span>
          </div>
          <div className="flex items-start gap-3 text-sm text-stone-700">
            <span className="mt-1.5 w-1.5 h-1.5 bg-amber-500 rounded-full shrink-0"></span>
            <span>Ph.D. in Vedic Astrology</span>
          </div>
          <div className="flex items-start gap-3 text-sm text-stone-700">
            <span className="mt-1.5 w-1.5 h-1.5 bg-amber-500 rounded-full shrink-0"></span>
            <span>Former temple priest at Kashi Vishwanath</span>
          </div>
        </div>
        
        
        <div className="flex items-center justify-between pt-4 border-t border-stone-100 mt-auto">
          <div className="flex items-center gap-1 text-amber-500">
            {[...Array(5)].map((_, i) => (
              <HiStar key={i} className="w-4 h-4 fill-current" />
            ))}
            <span className="text-xs text-stone-500 ml-2 font-medium">(4.9)</span>
          </div>
          <span className="text-xs text-stone-500 font-medium bg-stone-50 px-2 py-1 rounded">500+ rituals</span>
        </div>
      </div>

      
      <div className="bg-white border border-stone-200 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 p-8 flex flex-col h-full relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-900 to-amber-700"></div>

        <div className="flex justify-between items-start mb-6">
          <div>
            <h3 className="text-2xl font-serif font-bold text-stone-900">Pandit Ramesh Bhatt</h3>
            <p className="text-sm font-semibold text-stone-500 uppercase tracking-wide mt-1">Senior Priest</p>
          </div>
          <div className="w-12 h-12 bg-stone-100 rounded-full flex items-center justify-center text-stone-400">
            <HiUserCircle size={28} />
          </div>
        </div>
        
        <div className="flex flex-wrap gap-2 mb-6">
          <span className="bg-gradient-to-r from-red-900 to-amber-700 text-white text-xs px-3 py-1.5 rounded-full font-semibold shadow-sm">20+ Years</span>
          <span className="bg-gradient-to-r from-red-900 to-amber-700 text-white text-xs px-3 py-1.5 rounded-full font-semibold shadow-sm">Homam Expert</span>
        </div>
        
        <p className="text-stone-600 text-sm mb-6 leading-relaxed flex-1">
          Master of fire rituals and Yagnas with deep knowledge of Atharva Veda. Known for precise mantra pronunciation and powerful energy work.
        </p>
        
        <div className="space-y-2 mb-6">
          <div className="flex items-start gap-3 text-sm text-stone-700">
            <span className="mt-1.5 w-1.5 h-1.5 bg-amber-500 rounded-full shrink-0"></span>
            <span>Specializes in Homam & Navagraha Pooja</span>
          </div>
          <div className="flex items-start gap-3 text-sm text-stone-700">
            <span className="mt-1.5 w-1.5 h-1.5 bg-amber-500 rounded-full shrink-0"></span>
            <span>M.A. in Sanskrit & Vedic Studies</span>
          </div>
          <div className="flex items-start gap-3 text-sm text-stone-700">
            <span className="mt-1.5 w-1.5 h-1.5 bg-amber-500 rounded-full shrink-0"></span>
            <span>Trained at Tirupati Temple</span>
          </div>
        </div>
        
        <div className="flex items-center justify-between pt-4 border-t border-stone-100 mt-auto">
          <div className="flex items-center gap-1 text-amber-500">
            {[...Array(5)].map((_, i) => (
              <HiStar key={i} className="w-4 h-4 fill-current" />
            ))}
            <span className="text-xs text-stone-500 ml-2 font-medium">(4.8)</span>
          </div>
          <span className="text-xs text-stone-500 font-medium bg-stone-50 px-2 py-1 rounded">750+ rituals</span>
        </div>
      </div>

     
      <div className="bg-white border border-stone-200 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 p-8 flex flex-col h-full relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-900 to-amber-700"></div>

        <div className="flex justify-between items-start mb-6">
          <div>
            <h3 className="text-2xl font-serif font-bold text-stone-900">Pandit Gopal Dwivedi</h3>
            <p className="text-sm font-semibold text-stone-500 uppercase tracking-wide mt-1">Astrology Expert</p>
          </div>
          <div className="w-12 h-12 bg-stone-100 rounded-full flex items-center justify-center text-stone-400">
            <HiUserCircle size={28} />
          </div>
        </div>
        
        <div className="flex flex-wrap gap-2 mb-6">
          <span className="bg-gradient-to-r from-red-900 to-amber-700 text-white text-xs px-3 py-1.5 rounded-full font-semibold shadow-sm">15+ Years</span>
          <span className="bg-gradient-to-r from-red-900 to-amber-700 text-white text-xs px-3 py-1.5 rounded-full font-semibold shadow-sm">Jyotish Acharya</span>
        </div>
        
        <p className="text-stone-600 text-sm mb-6 leading-relaxed flex-1">
          Expert in Vedic astrology and planetary remedies. Combines ritual precision with astrological insights for maximum spiritual benefits.
        </p>
        
        <div className="space-y-2 mb-6">
          <div className="flex items-start gap-3 text-sm text-stone-700">
            <span className="mt-1.5 w-1.5 h-1.5 bg-amber-500 rounded-full shrink-0"></span>
            <span>Specializes in Navagraha & Marriage Rituals</span>
          </div>
          <div className="flex items-start gap-3 text-sm text-stone-700">
            <span className="mt-1.5 w-1.5 h-1.5 bg-amber-500 rounded-full shrink-0"></span>
            <span>Jyotish Acharya from BHU</span>
          </div>
          <div className="flex items-start gap-3 text-sm text-stone-700">
            <span className="mt-1.5 w-1.5 h-1.5 bg-amber-500 rounded-full shrink-0"></span>
            <span>Authored 3 books on Vedic rituals</span>
          </div>
        </div>
        
        <div className="flex items-center justify-between pt-4 border-t border-stone-100 mt-auto">
          <div className="flex items-center gap-1 text-amber-500">
            {[...Array(5)].map((_, i) => (
              <HiStar key={i} className="w-4 h-4 fill-current" />
            ))}
            <span className="text-xs text-stone-500 ml-2 font-medium">(5.0)</span>
          </div>
          <span className="text-xs text-stone-500 font-medium bg-stone-50 px-2 py-1 rounded">300+ rituals</span>
        </div>
      </div>
    </div> */}

   
        <div className="mt-16 bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-8 border border-amber-200">
      <h3 className="text-2xl font-serif font-bold text-stone-800 mb-6 text-center">Why Our Priests Are Different</h3>
      
      <div className="grid md:grid-cols-4 gap-6">
        <div className="text-center">
          <div className="w-16 h-16  bg-gradient-to-r from-red-900 to-amber-700  rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-3">
            60+
          </div>
          <h4 className="font-semibold text-stone-800 mb-2">Years Combined Experience</h4>
          <p className="text-sm text-stone-600">Decades of authentic Vedic knowledge</p>
        </div>
        
        <div className="text-center">
          <div className="w-16 h-16  bg-gradient-to-r from-red-900 to-amber-700  rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-3">
            15k+
          </div>
          <h4 className="font-semibold text-stone-800 mb-2">Rituals Performed</h4>
          <p className="text-sm text-stone-600">Successfully completed ceremonies</p>
        </div>
        
        <div className="text-center">
          <div className="w-16 h-16  bg-gradient-to-r from-red-900 to-amber-700  rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-3">
            100%
          </div>
          <h4 className="font-semibold text-stone-800 mb-2">Vedic Certified</h4>
          <p className="text-sm text-stone-600">Authentic traditional training</p>
        </div>
        
        <div className="text-center">
          <div className="w-16 h-16  bg-gradient-to-r from-red-900 to-amber-700 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-3">
            4.9
          </div>
          <h4 className="font-semibold text-stone-800 mb-2">Average Rating</h4>
          <p className="text-sm text-stone-600">From thousands of satisfied devotees</p>
        </div>
      </div>
    </div>

    
    {/* <div className="mt-12 text-center">
      <p className="text-stone-600 mb-6">Get to know your priest before booking - we're happy to arrange a consultation</p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 px-8 py-3  bg-gradient-to-r from-red-900 to-amber-700  text-white font-serif font-bold rounded-full shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
        >
          <FaPhoneVolume /> Consult with Priest
        </Link>
        <button className="inline-flex items-center gap-2 px-8 py-3 bg-white text-orange-600 font-serif font-bold rounded-full border-2 border-orange-600 hover:bg-orange-50 transition-colors">
          View All Priests
        </button>
            </div>
            </div> */}
  </div>
</section>

    </main>
  );
};

export default ServiceDetails;