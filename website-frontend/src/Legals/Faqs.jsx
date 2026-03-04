import React, { useState } from "react";
import {
  FaSearch,
  FaPlus,
  FaMinus,
  FaRegCalendarCheck,
  FaUserTie,
  FaCreditCard,
  FaHeadset
} from "react-icons/fa";
import { HiOutlineBuildingOffice2 } from "react-icons/hi2";

/* ================= FAQ DATA ================= */
const faqData = [
  {
    id: 1,
    question: "What services does Indian Rituals provide?",
    answer:
      "We provide a wide range of Hindu religious services including poojas, homams, rituals, astrology consultations, and priest services.",
    category: "General",
    icon: <FaRegCalendarCheck />
  },
  {
    id: 2,
    question: "How do I book a pooja or ritual?",
    answer:
      "You can book via our website, phone, or email. Our team will help you choose dates and customize rituals.",
    category: "Booking",
    icon: <FaRegCalendarCheck />
  },
  {
    id: 3,
    question: "Can I choose a priest based on language?",
    answer:
      "Yes, we match priests based on language, region, and traditions.",
    category: "Services",
    icon: <FaUserTie />
  },
  {
    id: 4,
    question: "Do you provide pooja materials?",
    answer:
      "Yes, complete pooja samagri can be arranged upon request.",
    category: "Services",
    icon: <FaUserTie />
  },
  {
    id: 5,
    question: "Which cities do you operate in?",
    answer:
      "We serve major cities like Chennai, Bangalore, Hyderabad, Mumbai, Delhi NCR, and more.",
    category: "Location",
    icon: <HiOutlineBuildingOffice2 />
  },
  {
    id: 6,
    question: "What is your cancellation policy?",
    answer:
      "Cancellations follow our Refund Policy. Refunds depend on preparation status.",
    category: "Payment",
    icon: <FaCreditCard />
  },
  {
    id: 7,
    question: "How can I contact support?",
    answer:
      "You can reach us via phone, email, or the Contact page.",
    category: "Support",
    icon: <FaHeadset />
  }
];

const categories = ["All", "Booking", "Services", "Payment", "Support"];

const FAQ = () => {
  const [openId, setOpenId] = useState(null);
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredData =
    activeFilter === "All"
      ? faqData
      : faqData.filter((q) => q.category === activeFilter);

  return (
    <main className="bg-[#FDFBF7] min-h-screen text-stone-800">

      {/* ================= HEADER ================= */}
      <header className="bg-white border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-20 mt-15 md:py-25">
          <h1 className="text-2xl sm:text-3xl md:text-5xl font-serif font-bold mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-stone-500 max-w-2xl">
            Answers about bookings, rituals, priests, and payments.
          </p>
        </div>
      </header>

      {/* ================= MOBILE FILTER BAR ================= */}
      <div className="md:hidden sticky top-0 z-40 bg-white border-b border-stone-200">
        <div className="flex gap-2 overflow-x-auto px-4 py-3 text-xs font-semibold">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-4 py-2 rounded-full whitespace-nowrap
                ${
                  activeFilter === cat
                    ? "bg-stone-900 text-white"
                    : "bg-stone-100 text-stone-600"
                }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* ================= CONTENT ================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-12 grid lg:grid-cols-12 gap-8">

        {/* ================= SIDEBAR (DESKTOP ONLY) ================= */}
        <aside className="hidden lg:block lg:col-span-3 space-y-6">
          <div className="sticky top-28 space-y-4">

            <div className="relative">
              <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 text-sm" />
              <input
                placeholder="Search FAQs..."
                className="w-full pl-9 pr-4 py-2 border rounded-lg text-sm"
              />
            </div>

            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`block w-full text-left px-4 py-2 rounded-lg text-sm
                  ${
                    activeFilter === cat
                      ? "bg-amber-100 text-amber-800"
                      : "hover:bg-stone-100"
                  }`}
              >
                {cat}
              </button>
            ))}

            <div className="p-5 bg-stone-900 text-stone-100 rounded-xl">
              <h4 className="font-serif font-bold mb-2">Still need help?</h4>
              <p className="text-stone-400 text-sm mb-3">
                Our team is happy to assist.
              </p>
              <a
                href="/contact"
                className="text-amber-400 font-semibold text-sm"
              >
                Contact Support →
              </a>
            </div>

          </div>
        </aside>

        {/* ================= FAQ LIST ================= */}
        <div className="lg:col-span-9 space-y-4">

          {filteredData.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-stone-200 rounded-xl"
            >
              <button
                onClick={() =>
                  setOpenId(openId === item.id ? null : item.id)
                }
                className="w-full flex items-center justify-between px-4 sm:px-6 py-4"
              >
                <h3 className="text-sm sm:text-base font-serif font-bold text-left">
                  {item.question}
                </h3>
                <span className="text-stone-500">
                  {openId === item.id ? <FaMinus /> : <FaPlus />}
                </span>
              </button>

              {openId === item.id && (
                <div className="px-4 sm:px-6 pb-5 text-sm sm:text-base text-stone-600">
                  <p>{item.answer}</p>
                  <span className="inline-block mt-3 px-2 py-1 text-xs bg-stone-100 rounded">
                    {item.category}
                  </span>
                </div>
              )}
            </div>
          ))}

          {filteredData.length === 0 && (
            <div className="text-center py-12 text-stone-500">
              No FAQs found for this category.
            </div>
          )}

        </div>
      </div>
    </main>
  );
};

export default FAQ;
