import React from "react";
import {
  FaShieldAlt,
  FaDatabase,
  FaCookieBite,
  FaShareAlt,
  FaEye,
  FaCheckCircle,
  FaEnvelope
} from "react-icons/fa";

const sections = [
  { id: 1, label: "Intro", icon: <FaCheckCircle /> },
  { id: 2, label: "Data", icon: <FaDatabase /> },
  { id: 3, label: "Usage", icon: <FaEye /> },
  { id: 4, label: "Protection", icon: <FaShieldAlt /> },
  { id: 5, label: "Sharing", icon: <FaShareAlt /> },
  { id: 6, label: "Cookies", icon: <FaCookieBite /> }
];

const PrivacyPolicy = () => {
  return (
    <main className="bg-[#FDFBF7] min-h-screen text-stone-800">

      {/* ================= HEADER ================= */}
      <header className="bg-white border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-20 mt-15 md:py-25">
          <h1 className="text-2xl sm:text-3xl md:text-5xl font-serif font-bold text-stone-900 mb-4">
            Privacy Policy
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-stone-500 max-w-2xl">
            How Sri Annapurna Brahmana Seva Samastha protects your personal data.
          </p>

          <div className="mt-5 inline-flex items-center gap-2 px-4 py-2 bg-stone-100 rounded-full text-xs sm:text-sm">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            Last updated: January 2026
          </div>
        </div>
      </header>

      {/* ================= MOBILE NAV ================= */}
      <nav className="md:hidden sticky top-0 z-40 bg-white border-b border-stone-200">
        <div className="flex gap-2 overflow-x-auto px-4 py-3 text-xs font-semibold">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#section-${s.id}`}
              className="shrink-0 px-4 py-2 rounded-full bg-stone-100 text-stone-700 hover:bg-amber-100"
            >
              {s.label}
            </a>
          ))}
          <a
            href="#section-7"
            className="shrink-0 px-4 py-2 rounded-full bg-stone-100 text-stone-700"
          >
            Contact
          </a>
        </div>
      </nav>

      {/* ================= CONTENT ================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-12 grid lg:grid-cols-12 gap-8">

        {/* ================= SIDEBAR (DESKTOP ONLY) ================= */}
        <aside className="hidden lg:block lg:col-span-3">
          <div className="sticky top-28 space-y-2 text-sm">
            {[
              "Introduction",
              "Data Collection",
              "Usage",
              "Protection",
              "Sharing",
              "Cookies",
              "Contact"
            ].map((item, i) => (
              <a
                key={i}
                href={`#section-${i + 1}`}
                className="block px-4 py-2 rounded-lg text-stone-600 hover:bg-stone-100"
              >
                {item}
              </a>
            ))}
          </div>
        </aside>

        {/* ================= MAIN CONTENT ================= */}
        <div className="lg:col-span-9 space-y-6 sm:space-y-8">

          {/* INTRO */}
          <section
            id="section-1"
            className="scroll-mt-24 bg-white border border-stone-200 rounded-2xl p-5 sm:p-6 md:p-8"
          >
            <div className="flex items-center gap-3 mb-4">
              <FaCheckCircle className="text-amber-600" />
              <h2 className="text-lg sm:text-xl font-serif font-bold">
                Introduction
              </h2>
            </div>
            <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
              We respect your privacy and are committed to protecting the
              personal information you share with us.
            </p>
          </section>

          {/* DATA COLLECTION */}
          <section
            id="section-2"
            className="scroll-mt-24 bg-white border border-stone-200 rounded-2xl p-5 sm:p-6 md:p-8"
          >
            <div className="flex items-center gap-3 mb-4">
              <FaDatabase className="text-blue-600" />
              <h2 className="text-lg sm:text-xl font-serif font-bold">
                Information We Collect
              </h2>
            </div>
            <ul className="space-y-2 text-sm sm:text-base text-stone-600">
              <li>• Name & contact details</li>
              <li>• Address for rituals</li>
              <li>• Booking & service preferences</li>
              <li>• Payment details (securely processed)</li>
            </ul>
          </section>

          {/* USAGE */}
          <section
            id="section-3"
            className="scroll-mt-24 bg-white border border-stone-200 rounded-2xl p-5 sm:p-6 md:p-8"
          >
            <div className="flex items-center gap-3 mb-4">
              <FaEye className="text-purple-600" />
              <h2 className="text-lg sm:text-xl font-serif font-bold">
                How We Use Your Data
              </h2>
            </div>
            <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
              Your data is used strictly to manage services, communicate booking
              details, and improve user experience.
            </p>
          </section>

          {/* PROTECTION & SHARING */}
          <div className="grid md:grid-cols-2 gap-6">
            <section
              id="section-4"
              className="scroll-mt-24 bg-white border border-stone-200 rounded-2xl p-5 sm:p-6"
            >
              <FaShieldAlt className="text-green-600 mb-3" />
              <h3 className="font-serif font-bold mb-2">
                Data Protection
              </h3>
              <p className="text-sm text-stone-600">
                Industry-standard security measures protect your data.
              </p>
            </section>

            <section
              id="section-5"
              className="scroll-mt-24 bg-white border border-stone-200 rounded-2xl p-5 sm:p-6"
            >
              <FaShareAlt className="text-orange-600 mb-3" />
              <h3 className="font-serif font-bold mb-2">
                Sharing Policy
              </h3>
              <p className="text-sm text-stone-600">
                We never sell your data. Limited sharing occurs only to deliver
                services.
              </p>
            </section>
          </div>

          {/* COOKIES */}
          <section
            id="section-6"
            className="scroll-mt-24 bg-stone-900 text-white rounded-2xl p-6 sm:p-8"
          >
            <div className="flex items-center gap-3 mb-4">
              <FaCookieBite className="text-amber-400" />
              <h2 className="text-lg sm:text-xl font-serif font-bold">
                Cookies & Tracking
              </h2>
            </div>
            <p className="text-sm sm:text-base text-stone-300 mb-4">
              Cookies help us analyze traffic and personalize content.
            </p>
            <button className="px-5 py-2 bg-amber-600 rounded-lg text-sm font-semibold hover:bg-amber-700">
              Manage Cookies
            </button>
          </section>

          {/* CONTACT */}
          <section
            id="section-7"
            className="text-center py-10"
          >
            <FaEnvelope className="mx-auto text-amber-600 text-2xl mb-3" />
            <h2 className="text-xl font-serif font-bold mb-3">
              Contact Us
            </h2>
            <p className="text-sm sm:text-base text-stone-600 mb-6">
              Questions about privacy? Contact our support team.
            </p>
            <a
              href="mailto:support@indianrituals.com"
              className="inline-block w-full sm:w-auto px-6 py-3 border border-stone-800 rounded-lg font-semibold hover:bg-stone-800 hover:text-white transition"
            >
              Email Privacy Team
            </a>
          </section>

        </div>
      </div>
    </main>
  );
};

export default PrivacyPolicy;
