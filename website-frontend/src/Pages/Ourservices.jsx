import React from "react";
import { Link } from "react-router-dom";
import {
  FaPrayingHands,
  FaHome,
  FaFire,
  FaHandHoldingHeart,
  FaOm,
  FaStar,
  FaCalendarAlt,
  FaClock,
  FaBookOpen,
  FaAngleRight
} from "react-icons/fa";

const services = [
  {
    title: "Masikam",
    desc: "Monthly ancestral ritual performed to offer pindam and tarpanam for departed souls.",
    icon: <FaCalendarAlt />,
    slug: "masikam",
  },
  {
    title: "Abdikam",
    desc: "Annual shraddha ceremony conducted on the tithi of the ancestor’s departure.",
    icon: <FaClock />,
    slug: "abdikam",
  },
  {
    title: "Samvatsarikam",
    desc: "Yearly death anniversary ritual performed with full Vedic procedures and sankalpam.",
    icon: <FaBookOpen />,
    slug: "samvatsarikam",
  },
  {
    title: "Mahalayam",
    desc: "Pitru Paksha shraddha rituals performed during Mahalaya Amavasya to honor ancestors.",
    icon: <FaPrayingHands />,
    slug: "mahalayam",
  },
];


const Services = () => {
  return (
    <main className="pt-24 bg-[#fdfbf7] min-h-screen font-sans text-stone-800">
      {/* ================= HERO SECTION (Parallax & Deep Fade) ================= */}
      <section className="relative h-[500px] md:h-[600px] flex items-center justify-center overflow-hidden">
        {/* Parallax Background */}
        <div className="absolute inset-0 bg-fixed bg-center bg-cover">
          <img
            src="/image14.jpg"
            alt="Sacred Fire"
            className="w-full h-full object-cover"
          />

          {/* Deep Fade Overlay to Body Color */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#fdfbf7] via-red-950/40 to-black/40"></div>

          {/* Texture Overlay */}
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')] opacity-10 mix-blend-overlay"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center text-white">
          {/* Decorative Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-amber-400/30 bg-white/10 backdrop-blur-sm text-amber-200 text-xs font-bold tracking-widest uppercase mb-6">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
            Sacred Offerings
          </div>

          <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6 leading-tight drop-shadow-lg">
            Divine Rituals & <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-amber-400">
              Vedic Services
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-white/90 text-lg font-light">
            Authentic rituals performed with devotion, discipline, and strict adherence
            to ancient scriptures to bring peace and prosperity to your life.
          </p>
        </div>
      </section>

      {/* ================= SERVICES GRID (Redesigned Cards) ================= */}
      <section className="py-24 px-6 relative">
        {/* Subtle Background Pattern */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')] opacity-40 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-stone-900 mb-4">
              Our Ritual Offerings
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-amber-500 to-transparent mx-auto rounded-full"></div>
            <p className="text-stone-600 mt-4 max-w-xl mx-auto">
              We offer a wide range of religious services conducted by experienced
              Brahmanas across various traditions.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="group relative bg-gradient-to-br from-stone-50 to-white border border-stone-100 rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 overflow-hidden"
              >
                {/* Decorative corner elements */}
                <div className="absolute top-0 left-0 w-20 h-20 bg-gradient-to-br from-amber-400/20 to-transparent rounded-bl-3xl"></div>
                <div className="absolute bottom-0 right-0 w-20 h-20 bg-gradient-to-tl from-red-800/20 to-transparent rounded-tl-3xl"></div>

                {/* Icon Container with new design */}
                <div className="relative pt-8 pb-4 px-6">
                  <div className="flex justify-center">
                    <div className="relative">
                      {/* Icon background circle with gradient */}
                      <div className="absolute inset-0 bg-gradient-to-br from-red-900 to-red-700 rounded-full blur-md opacity-70 group-hover:opacity-90 transition-opacity"></div>

                      {/* Icon container */}
                      <div className="relative w-16 h-16 md:w-20 md:h-20 rounded-full bg-gradient-to-br from-red-950 to-red-800 shadow-lg flex items-center justify-center text-amber-300 text-2xl md:text-3xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 border-2 border-white/30">
                        {service.icon}
                      </div>
                    </div>
                  </div>

                  {/* Title with better typography */}
                  <h3 className="font-serif font-bold text-xl md:text-2xl text-center text-stone-800 mt-6 mb-3 group-hover:text-red-900 transition-colors">
                    {service.title}
                  </h3>

                  {/* Decorative divider */}
                  <div className="flex justify-center mb-4">
                    <div className="h-0.5 w-12 bg-gradient-to-r from-transparent via-amber-400 to-transparent group-hover:w-20 transition-all duration-500"></div>
                  </div>

                  {/* Description with better readability */}
                  <p className="text-stone-600 text-sm leading-relaxed mb-6 text-center">
                    {service.desc}
                  </p>

                  {/* CTA Button with new design */}
                  <div className="flex justify-center">
                    <Link
                      to={`/services/${service.slug}`}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-50 to-amber-100 text-red-900 font-medium text-sm rounded-full border border-amber-200/50 hover:bg-gradient-to-r hover:from-amber-100 hover:to-amber-200 hover:border-amber-300 hover:shadow-md transition-all duration-300"
                    >
                      Learn More <FaAngleRight className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>

                {/* Bottom accent line that grows on hover */}
                <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-amber-400 to-orange-500 w-0 group-hover:w-full transition-all duration-500"></div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* ================= WHY CHOOSE US ================= */}
      <section className="py-20 px-6 bg-gradient-to-br from-stone-50 to-amber-50 relative overflow-hidden">
        {/* Subtle Background Pattern */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')] opacity-30 pointer-events-none"></div>

        {/* Decorative Elements */}
        <div className="absolute top-10 right-10 w-32 h-32 bg-amber-200/20 rounded-full blur-2xl"></div>
        <div className="absolute bottom-10 left-10 w-40 h-40 bg-red-200/20 rounded-full blur-2xl"></div>

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-900 mb-4">
              Why Choose Sri Annapurna
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-amber-500 to-transparent mx-auto rounded-full"></div>
            <p className="text-stone-600 mt-4 max-w-2xl mx-auto">
              Experience the divine with our authentic and convenient ritual services
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Card 1: Authentic Rituals */}
            <div className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 relative overflow-hidden">
              {/* Top Accent */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-900 to-red-700 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>

              <div className="relative">
                {/* Icon Container */}
                <div className="w-16 h-16 bg-gradient-to-br from-red-900 to-red-700 rounded-2xl flex items-center justify-center text-white text-2xl mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                  <FaPrayingHands />
                </div>

                <h3 className="font-serif font-bold text-xl mb-3 text-stone-800 group-hover:text-red-900 transition-colors">
                  Authentic Rituals
                </h3>

                <p className="text-stone-600 mb-6 leading-relaxed">
                  All rituals performed strictly according to Vedic scriptures and traditional practices by learned priests.
                </p>

                <ul className="space-y-3">
                  {["Verified Priests", "Traditional Mantras", "Authentic Materials", "Scriptural Accuracy"].map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="w-5 h-5 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                      </span>
                      <span className="text-sm text-stone-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Card 2: Complete Convenience */}
            <div className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 relative overflow-hidden">
              {/* Top Accent */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-500 to-amber-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>

              <div className="relative">
                {/* Icon Container */}
                <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-amber-400 rounded-2xl flex items-center justify-center text-white text-2xl mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                  <FaHome />
                </div>

                <h3 className="font-serif font-bold text-xl mb-3 text-stone-800 group-hover:text-red-900 transition-colors">
                  Complete Convenience
                </h3>

                <p className="text-stone-600 mb-6 leading-relaxed">
                  We handle everything from arranging materials to performing the rituals at your preferred at our premises.
                </p>

                <ul className="space-y-3">
                  {[ "Flexible Timing", "Online Booking"].map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="w-5 h-5 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                      </span>
                      <span className="text-sm text-stone-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Card 3: Spiritual Assurance */}
            <div className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 relative overflow-hidden">
              {/* Top Accent */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-500 to-amber-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>

              <div className="relative">
                {/* Icon Container */}
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl flex items-center justify-center text-white text-2xl mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                  <FaOm />
                </div>

                <h3 className="font-serif font-bold text-xl mb-3 text-stone-800 group-hover:text-red-900 transition-colors">
                  Spiritual Assurance
                </h3>

                <p className="text-stone-600 mb-6 leading-relaxed">
                  Experience the divine presence with rituals performed by learned and experienced pandits.
                </p>

                <ul className="space-y-3">
                  {[ "Personalized Attention", "Post-Ritual Guidance", "Positive Energy"].map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="w-5 h-5 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                      </span>
                      <span className="text-sm text-stone-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="text-center mt-12">
            <p className="text-stone-600 mb-6">Join thousands of devotees who trust us for their spiritual needs</p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-red-900 to-red-800 text-white font-medium rounded-full shadow-lg hover:shadow-xl hover:scale-105 hover:-translate-y-1 transition-all duration-300"
            >
              Get Started Today <FaAngleRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>
       
       {/* ================= RITUAL PROCESS SECTION ================= */}
<section className="py-24 px-6 bg-gradient-to-br from-[#fdfbf7] to-amber-50 relative overflow-hidden">
  
  {/* Decorative Glow */}
  <div className="absolute top-10 left-10 w-40 h-40 bg-amber-200/20 rounded-full blur-3xl"></div>
  <div className="absolute bottom-10 right-10 w-40 h-40 bg-red-200/20 rounded-full blur-3xl"></div>

  <div className="max-w-6xl mx-auto relative z-10">

    <div className="text-center mb-16">
      <h2 className="text-3xl md:text-5xl font-serif font-bold text-stone-900 mb-4">
        How Our Ritual Process Works
      </h2>
      <div className="w-24 h-1 bg-gradient-to-r from-transparent via-amber-500 to-transparent mx-auto rounded-full"></div>
      <p className="text-stone-600 mt-6 max-w-3xl mx-auto text-lg leading-relaxed">
        We begin with understanding your family needs, the relevant Tithi or auspicious date, and your specific intentions (Sankalpa).
        Our priests then prepare the ritual materials and guide you through every chant and offering with humility and clarity.
      </p>
    </div>

    {/* What to Expect Grid */}
  <div className="relative">
  
  {/* Connecting Line */}
  <div className="hidden lg:block absolute top-10 left-0 right-0 h-1 bg-gradient-to-r from-amber-300 via-red-400 to-amber-300"></div>

  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">

    {[
      {
        title: "Consultation",
        desc: "Detailed consultation on ritual setup and family requirements."
      },
      {
        title: "Muhurta Planning",
        desc: "Scheduled timing based on muhurta and Tithi."
      },
      {
        title: "Ritual Execution",
        desc: "Respectful priestly conduct with authentic Vedic procedures."
      },
      {
        title: "Post Guidance",
        desc: "Follow-up support and spiritual guidance after completion."
      }
    ].map((step, index) => (
      
      <div key={index} className="text-center group relative">

        {/* Step Number Circle */}
        <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-red-900 to-red-700 text-amber-300 flex items-center justify-center text-2xl font-bold shadow-lg group-hover:scale-110 transition-all duration-500 border-4 border-white">
          {index + 1}
        </div>

        {/* Title */}
        <h4 className="mt-6 font-serif font-bold text-lg text-stone-900 group-hover:text-red-900 transition-colors">
          {step.title}
        </h4>

        {/* Description */}
        <p className="text-stone-600 text-sm mt-3 leading-relaxed max-w-xs mx-auto">
          {step.desc}
        </p>

      </div>
    ))}

  </div>
</div>

  </div>
</section>


      {/* ================= FAQ SECTION ================= */}
      <section className="py-20 px-6 bg-white relative overflow-hidden">
        {/* Subtle Background Pattern */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')] opacity-30 pointer-events-none"></div>

        {/* Decorative Elements */}
        <div className="absolute top-20 left-20 w-24 h-24 bg-amber-200/10 rounded-full blur-2xl"></div>
        <div className="absolute bottom-20 right-20 w-32 h-32 bg-red-200/10 rounded-full blur-2xl"></div>

        <div className="max-w-4xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-900 mb-4">
              Frequently Asked Questions
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-amber-500 to-transparent mx-auto rounded-full"></div>
            <p className="text-stone-600 mt-4 max-w-2xl mx-auto">
              Find answers to common questions about our ritual services
            </p>
          </div>

         <div className="space-y-4">

  {/* FAQ 1 */}
  <details className="group bg-gradient-to-br from-stone-50 to-white border border-stone-100 rounded-xl shadow-sm hover:shadow-md transition-all duration-300">
    <summary className="p-6 cursor-pointer font-serif font-semibold text-stone-800 hover:text-red-900 transition-colors flex justify-between items-center list-none">
      <span className="flex items-center gap-3">
        <span className="w-8 h-8 bg-gradient-to-br from-amber-100 to-amber-200 rounded-lg flex items-center justify-center text-amber-700 text-sm font-bold">
          1
        </span>
        How do I book a ritual service?
      </span>
      <span className="text-amber-500 group-open:rotate-180 transition-transform duration-300">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </span>
    </summary>
    <div className="px-6 pb-6 text-stone-600 leading-relaxed">
      <p>
        Please share the ritual details through a phone call or WhatsApp. Inform us
        about the ritual and your convenient time.
      </p>
      <p className="mt-2">
        An advance payment is required to confirm the slot. Once confirmed, your
        booking will be finalized.
      </p>
    </div>
  </details>

  {/* FAQ 2 */}
  <details className="group bg-gradient-to-br from-stone-50 to-white border border-stone-100 rounded-xl shadow-sm hover:shadow-md transition-all duration-300">
    <summary className="p-6 cursor-pointer font-serif font-semibold text-stone-800 hover:text-red-900 transition-colors flex justify-between items-center list-none">
      <span className="flex items-center gap-3">
        <span className="w-8 h-8 bg-gradient-to-br from-amber-100 to-amber-200 rounded-lg flex items-center justify-center text-amber-700 text-sm font-bold">
          2
        </span>
        What is the pricing for different rituals?
      </span>
      <span className="text-amber-500 group-open:rotate-180 transition-transform duration-300">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </span>
    </summary>
    <div className="px-6 pb-6 text-stone-600 leading-relaxed">
      <p>
        Pricing varies based on the type of ritual. Separate pricing is available
        for Masikam and Abdikam.
      </p>
      <p className="mt-2">
        Samvatsarikam and Mahalayam pricing differs. All charges are reasonable and
        affordable.
      </p>
    </div>
  </details>

  {/* FAQ 3 */}
  <details className="group bg-gradient-to-br from-stone-50 to-white border border-stone-100 rounded-xl shadow-sm hover:shadow-md transition-all duration-300">
    <summary className="p-6 cursor-pointer font-serif font-semibold text-stone-800 hover:text-red-900 transition-colors flex justify-between items-center list-none">
      <span className="flex items-center gap-3">
        <span className="w-8 h-8 bg-gradient-to-br from-amber-100 to-amber-200 rounded-lg flex items-center justify-center text-amber-700 text-sm font-bold">
          3
        </span>
        How long do the rituals typically take?
      </span>
      <span className="text-amber-500 group-open:rotate-180 transition-transform duration-300">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </span>
    </summary>
    <div className="px-6 pb-6 text-stone-600 leading-relaxed">
      <p>
        Masikam / Abdikam rituals take about 1 hour 30 minutes, with the full process
        completed in around 2 hours.
      </p>
      <p className="mt-2">
        Samvatsarikam rituals take about 2 hours, with total completion in 2 to
        2.5 hours.
      </p>
    </div>
  </details>

  {/* FAQ 4 */}
  <details className="group bg-gradient-to-br from-stone-50 to-white border border-stone-100 rounded-xl shadow-sm hover:shadow-md transition-all duration-300">
    <summary className="p-6 cursor-pointer font-serif font-semibold text-stone-800 hover:text-red-900 transition-colors flex justify-between items-center list-none">
      <span className="flex items-center gap-3">
        <span className="w-8 h-8 bg-gradient-to-br from-amber-100 to-amber-200 rounded-lg flex items-center justify-center text-amber-700 text-sm font-bold">
          4
        </span>
        What precautions do I need to take?
      </span>
      <span className="text-amber-500 group-open:rotate-180 transition-transform duration-300">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </span>
    </summary>
    <div className="px-6 pb-6 text-stone-600 leading-relaxed">
      <p>
        Please feel free to call us for detailed guidance. The menu will be prepared
        according to your requirements.
      </p>
      <p className="mt-2">
        You are responsible for your personal belongings. Advance payment is
        required to reserve a booking slot.
      </p>
    </div>
  </details>

  {/* FAQ 5 – Rescheduling & Cancellation */}
  <details className="group bg-gradient-to-br from-stone-50 to-white border border-stone-100 rounded-xl shadow-sm hover:shadow-md transition-all duration-300">
  <summary className="p-6 cursor-pointer font-serif font-semibold text-stone-800 hover:text-red-900 transition-colors flex justify-between items-center list-none">
    <span className="flex items-center gap-3">
      <span className="w-8 h-8 bg-gradient-to-br from-amber-100 to-amber-200 rounded-lg flex items-center justify-center text-amber-700 text-sm font-bold">
        5
      </span>
      What is your rescheduling and cancellation policy?
    </span>
    <span className="text-amber-500 group-open:rotate-180 transition-transform duration-300">
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
      </svg>
    </span>
  </summary>

  <div className="px-6 pb-6 text-stone-600 leading-relaxed">
    <p>
      <strong>Important Notice:</strong> Once the payment is completed, it is
      <strong className="text-stone-800"> non-refundable</strong>.
    </p>

    <p className="mt-3">
      Payments are collected in advance. Hence, cancellations or no-shows after
      payment confirmation will not be eligible for a refund.
    </p>

    <p className="mt-3">
      In case of unavoidable emergencies or exceptional circumstances,
      rescheduling may be considered at our sole discretion.
    </p>
  </div>
</details>


</div>


          {/* Additional Help Section */}
          <div className="mt-12 text-center bg-gradient-to-br from-amber-50 to-stone-50 rounded-2xl p-8 border border-amber-200">
            <h3 className="font-serif font-bold text-xl mb-3 text-stone-800">Still have questions?</h3>
            <p className="text-stone-600 mb-6">Our spiritual advisors are here to help you with any queries</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-red-900 to-red-800 text-white font-medium rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
              >
                Contact Support <FaAngleRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <a
                href="tel:+91XXXXX XXXXX"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-red-900 font-medium rounded-full border-2 border-red-900 hover:bg-red-900 hover:text-white transition-all duration-300"
              >
                Call Us Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CTA (The Divine Invitation) ================= */}
      <section className="relative py-24 overflow-hidden text-center">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-red-950 via-red-900 to-amber-900"></div>

        {/* Texture Overlay */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')] opacity-15 mix-blend-overlay"></div>

        {/* Golden Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-amber-500/20 rounded-full blur-[100px]"></div>

        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-6 leading-tight">
            Book Your Ritual with <br /> Complete Faith
          </h2>

          <p className="text-amber-100/90 text-lg max-w-2xl mx-auto mb-10 font-light">
            Our experienced priests ensure rituals are performed with purity,
            accuracy, and sacred intent. Invite the divine into your home.
          </p>

          <Link
            to="/contact"
            className="inline-block px-12 py-4 bg-gradient-to-r from-amber-400 to-amber-500 text-red-950 font-serif font-bold rounded-full shadow-xl shadow-amber-500/20 hover:shadow-amber-500/40 hover:scale-105 hover:-translate-y-1 transition-all duration-300"
          >
            Contact Us Now
          </Link>
        </div>
      </section>
    </main>
  );
};

export default Services;