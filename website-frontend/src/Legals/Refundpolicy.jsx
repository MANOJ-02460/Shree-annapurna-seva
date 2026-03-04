import React from "react";
import {
  FaHandHoldingUsd,
  FaBan,
  FaFileSignature,
  FaHourglassHalf,
  FaPercent,
  FaCloudRain,
  FaHeadset,
  FaEnvelope
} from "react-icons/fa";

const navItems = [
  "Eligibility",
  "Non-Refundable",
  "Process",
  "Processing",
  "Partial",
  "Disruptions",
  "Contact"
];

const RefundPolicy = () => {
  return (
    <main className="bg-[#FDFBF7] min-h-screen text-stone-800">

      {/* ================= HEADER ================= */}
      <header className="bg-white border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-20 mt-15 md:py-25">
          <h1 className="text-2xl sm:text-3xl md:text-5xl font-serif font-bold text-stone-900 mb-4">
            Refund Policy
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-stone-500 max-w-2xl">
            Guidelines for cancellations and refunds related to our ritual
            services.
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
          {navItems.map((item, i) => (
            <a
              key={i}
              href={`#section-${i + 1}`}
              className="shrink-0 px-4 py-2 rounded-full bg-stone-100 text-stone-700 hover:bg-amber-100"
            >
              {item}
            </a>
          ))}
        </div>
      </nav>

      {/* ================= CONTENT ================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-12 grid lg:grid-cols-12 gap-8">

        {/* ================= SIDEBAR (DESKTOP ONLY) ================= */}
        <aside className="hidden lg:block lg:col-span-3">
          <div className="sticky top-28 space-y-2 text-sm">
            {navItems.map((item, i) => (
              <a
                key={i}
                href={`#section-${i + 1}`}
                className="block px-4 py-2 rounded-lg text-stone-600 hover:bg-stone-100"
              >
                {item}
              </a>
            ))}

            <div className="mt-8 p-5 bg-stone-900 text-stone-100 rounded-2xl">
              <h4 className="font-serif font-bold mb-2">Need a Refund?</h4>
              <p className="text-stone-400 text-sm mb-4">
                Keep your booking ID ready for faster support.
              </p>
              <a
                href="mailto:support@indianrituals.com"
                className="inline-flex items-center gap-2 text-amber-400 text-sm font-semibold"
              >
                <FaEnvelope /> Contact Support
              </a>
            </div>
          </div>
        </aside>

        {/* ================= MAIN ================= */}
        <div className="lg:col-span-9 space-y-6 sm:space-y-8">

          {/* SECTION 1 */}
          <section
            id="section-1"
            className="scroll-mt-24 bg-white border border-stone-200 rounded-2xl p-5 sm:p-6 md:p-8"
          >
            <div className="flex items-center gap-3 mb-4">
              <FaHandHoldingUsd className="text-amber-600" />
              <h2 className="text-lg sm:text-xl font-serif font-bold">
                Refund Eligibility
              </h2>
            </div>
            <p className="text-sm sm:text-base text-stone-600">
              Refunds are considered only if cancellations are made within the
              allowed timeframe before the ritual.
            </p>
          </section>

          {/* SECTION 2 */}
          <section
            id="section-2"
            className="scroll-mt-24 bg-red-50 border border-red-200 rounded-2xl p-5 sm:p-6 md:p-8"
          >
            <div className="flex items-center gap-3 mb-4">
              <FaBan className="text-red-600" />
              <h2 className="text-lg sm:text-xl font-serif font-bold">
                Non-Refundable Services
              </h2>
            </div>
            <ul className="text-sm sm:text-base text-stone-700 space-y-2">
              <li>• Same-day or urgent bookings</li>
              <li>• Assigned priest services</li>
              <li>• Customized ritual preparations</li>
            </ul>
          </section>

          {/* SECTION 3 */}
          <section
            id="section-3"
            className="scroll-mt-24 bg-white border border-stone-200 rounded-2xl p-5 sm:p-6 md:p-8"
          >
            <div className="flex items-center gap-3 mb-4">
              <FaFileSignature className="text-blue-600" />
              <h2 className="text-lg sm:text-xl font-serif font-bold">
                Cancellation Process
              </h2>
            </div>
            <p className="text-sm sm:text-base text-stone-600">
              Submit your cancellation request via email or phone with booking
              details for review.
            </p>
          </section>

          {/* SECTION 4 & 5 */}
          <div className="grid md:grid-cols-2 gap-6">
            <section
              id="section-4"
              className="scroll-mt-24 bg-white border border-stone-200 rounded-2xl p-5 sm:p-6"
            >
              <FaHourglassHalf className="text-purple-600 mb-3" />
              <h3 className="font-serif font-bold mb-2">
                Processing Time
              </h3>
              <p className="text-sm text-stone-600">
                Refunds are processed within 7–10 business days.
              </p>
            </section>

            <section
              id="section-5"
              className="scroll-mt-24 bg-white border border-stone-200 rounded-2xl p-5 sm:p-6"
            >
              <FaPercent className="text-orange-600 mb-3" />
              <h3 className="font-serif font-bold mb-2">
                Partial Refunds
              </h3>
              <p className="text-sm text-stone-600">
                Partial refunds may apply after deducting incurred costs.
              </p>
            </section>
          </div>

          {/* SECTION 6 */}
          <section
            id="section-6"
            className="scroll-mt-24 bg-stone-900 text-white rounded-2xl p-6 sm:p-8"
          >
            <div className="flex items-center gap-3 mb-4">
              <FaCloudRain className="text-amber-400" />
              <h2 className="text-lg sm:text-xl font-serif font-bold">
                Service Disruptions
              </h2>
            </div>
            <p className="text-sm sm:text-base text-stone-300">
              We are not responsible for cancellations caused by natural events,
              government actions, or uncontrollable situations.
            </p>
          </section>

          {/* SECTION 7 */}
          <section
            id="section-7"
            className="text-center py-10"
          >
            <FaHeadset className="mx-auto text-amber-600 text-2xl mb-3" />
            <h2 className="text-xl font-serif font-bold mb-3">
              Need Help?
            </h2>
            <p className="text-sm sm:text-base text-stone-600 mb-6">
              Our finance team is here to help with refund inquiries.
            </p>
            <a
              href="mailto:support@indianrituals.com"
              className="inline-block w-full sm:w-auto px-6 py-3 border border-stone-800 rounded-lg font-semibold hover:bg-stone-800 hover:text-white transition"
            >
              Contact Support
            </a>
          </section>

        </div>
      </div>
    </main>
  );
};

export default RefundPolicy;
