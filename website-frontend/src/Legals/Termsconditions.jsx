import React from "react";
import {
  FaHandshake,
  FaPrayingHands,
  FaCalendarCheck,
  FaCreditCard,
  FaExclamationTriangle,
  FaGavel,
  FaEnvelope
} from "react-icons/fa";

const sections = [
  {
    id: 1,
    title: "Welcome",
    icon: <FaHandshake />,
    text:
      "By accessing or using our website and services, you agree to comply with these Terms & Conditions."
  },
  {
    id: 2,
    title: "Services Offered",
    icon: <FaPrayingHands />,
    text:
      "We facilitate Hindu religious ceremonies such as poojas, homams, and priest consultations."
  },
  {
    id: 3,
    title: "Booking",
    icon: <FaCalendarCheck />,
    text:
      "All bookings are subject to availability. Accurate details are required for confirmation."
  },
  {
    id: 4,
    title: "Payments",
    icon: <FaCreditCard />,
    text:
      "Payments must be completed using secure gateways as per agreed service charges."
  }
];

const TermsConditions = () => {
  return (
    <main className="bg-[#FDFBF7] min-h-screen text-stone-800">

      {/* ================= HEADER ================= */}
      <header className="bg-white border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-20 mt-15 md:py-25">
          <h1 className="text-2xl sm:text-3xl md:text-5xl font-serif font-bold text-stone-900 mb-4">
            Terms & Conditions
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-stone-500 max-w-2xl">
            Please read these terms carefully before using our services.
          </p>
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
              {s.title}
            </a>
          ))}
          <a
            href="#section-5"
            className="shrink-0 px-4 py-2 rounded-full bg-stone-100 text-stone-700"
          >
            Refunds
          </a>
        </div>
      </nav>

      {/* ================= CONTENT ================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-12 grid lg:grid-cols-12 gap-8">

        {/* ================= SIDEBAR (DESKTOP ONLY) ================= */}
        <aside className="hidden lg:block lg:col-span-3">
          <div className="sticky top-28 space-y-2 text-sm">
            {[
              "Welcome",
              "Services",
              "Booking",
              "Payments",
              "Refunds",
              "Law"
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

        {/* ================= MAIN ================= */}
        <div className="lg:col-span-9 space-y-6 sm:space-y-8">

          {sections.map((sec) => (
            <section
              key={sec.id}
              id={`section-${sec.id}`}
              className="scroll-mt-24 bg-white border border-stone-200 rounded-2xl p-5 sm:p-6 md:p-8"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center text-sm">
                  {sec.icon}
                </div>
                <h2 className="text-lg sm:text-xl font-serif font-bold">
                  {sec.title}
                </h2>
              </div>
              <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
                {sec.text}
              </p>
            </section>
          ))}

          {/* ================= REFUNDS ================= */}
          <section
            id="section-5"
            className="scroll-mt-24 bg-amber-50 border border-amber-200 rounded-2xl p-5 sm:p-6 md:p-8"
          >
            <div className="flex items-center gap-3 mb-4">
              <FaExclamationTriangle className="text-red-500" />
              <h2 className="text-lg sm:text-xl font-serif font-bold">
                Cancellations & Refunds
              </h2>
            </div>
            <p className="text-sm sm:text-base text-stone-700">
              Services are non-refundable once preparation begins. Refunds, if
              applicable, are processed within 5–7 business days.
            </p>
          </section>

          {/* ================= LAW ================= */}
          <section
            id="section-6"
            className="scroll-mt-24 bg-stone-900 text-white rounded-2xl p-6 sm:p-8"
          >
            <div className="flex items-center gap-3 mb-4">
              <FaGavel className="text-amber-400" />
              <h2 className="text-lg sm:text-xl font-serif font-bold">
                Governing Law
              </h2>
            </div>
            <p className="text-sm sm:text-base text-stone-300">
              These terms are governed by the laws of India.
            </p>
          </section>

          {/* ================= CONTACT ================= */}
          <section className="text-center py-10">
            <FaEnvelope className="mx-auto text-amber-600 text-2xl mb-3" />
            <h2 className="text-xl font-serif font-bold mb-3">
              Contact Us
            </h2>
            <p className="text-sm sm:text-base text-stone-600 mb-6">
              Questions about these terms? Contact our support team.
            </p>
            <a
              href="mailto:support@indianrituals.com"
              className="inline-block w-full sm:w-auto px-6 py-3 border border-stone-800 rounded-lg font-semibold hover:bg-stone-800 hover:text-white transition"
            >
              Email Support
            </a>
          </section>

        </div>
      </div>
    </main>
  );
};

export default TermsConditions;
