import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaFire,
  FaUserTie,
  FaAward,
  FaCheckCircle,
  FaCalendarCheck,
  FaPrayingHands,
  FaClock,
  FaBookOpen,
  FaOm,
  FaAngleRight
} from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";

/* ---------------- HOME PAGE ---------------- */

const Counter = ({ end, duration = 2000 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const incrementTime = 20;
    const steps = duration / incrementTime;
    const increment = end / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [end, duration]);

  return <>{count.toLocaleString()}</>;
};

const Home = () => {
  return (
    <main className="pt-28 bg-[#fdfbf7] min-h-screen text-stone-800 font-serif">

    <Helmet>
  <title>
    Shree Annapurna Brahmana Seva Samstha – Spiritual & Ritual Services in Andhra & Telangana
  </title>

  <meta
    name="description"
    content="Authentic Vedic rituals including Masikam, Abdikam, Samvatsarikam, Mahalayam and Brahmin Bhoj services in Andhra Pradesh and Telangana."
  />

  <meta
    name="keywords"
    content="Brahmana Seva, Pitrukarma Services, Shraddha Puja, Brahmin Bhoj, Masikam, Abdikam, Samvatsarikam, Mahalayam, Ritual Services Hyderabad"
  />

  <meta name="robots" content="index, follow" />

  <link
    rel="canonical"
    href="https://shreeannapurnabrahmanasevasamstha.com/"
  />

  {/* Open Graph */}
  <meta property="og:title" content="Shree Annapurna Brahmana Seva Samstha" />
  <meta
    property="og:description"
    content="Sacred Vedic rituals performed with care and tradition."
  />
  <meta
    property="og:url"
    content="https://shreeannapurnabrahmanasevasamstha.com/"
  />
  <meta property="og:type" content="website" />
</Helmet>


      {/* ================= HERO SECTION ================= */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#fffbeb] to-[#fdfbf7]">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-red-900/10 rounded-full blur-[120px] opacity-60"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-amber-700/10 rounded-full blur-[120px] opacity-60"></div>

        <div className="max-w-7xl mx-auto px-6 py-16 lg:py-24 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center relative z-10">

          {/* Left Content */}
          <div className="space-y-8 animate-fade-in-up">
            <span className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 rounded-full bg-red-900/5 border border-red-900/20 text-red-900 text-xs font-bold tracking-widest uppercase">
              <FaFire className="text-amber-600" />
              Traditional Vedic Rituals
            </span>

            <h1 className="text-4xl md:text-5xl xl:text-6xl font-serif font-bold leading-tight text-stone-900">
              Sacred Rituals <br />
              <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-red-900 to-amber-700">
                Performed with Care
              </span>
            </h1>

            <p className="text-stone-600 text-lg leading-relaxed max-w-xl font-light border-l-4 border-amber-600 pl-6 italic">
  Experience time-honored Vedic rituals such as{" "}

<Link to="/services/masikam" className="font-semibold text-gray-900 hover:text-red-900">
  Masikam
</Link>,{" "}

<Link to="/services/abdikam" className="font-semibold text-gray-900 hover:text-red-900">
  Abdikam
</Link>,{" "}

<Link to="/services/samvatsarikam" className="font-semibold text-gray-900 hover:text-red-900">
  Samvatsarikam
</Link>,{" "}

<Link to="/services/mahalayam" className="font-semibold text-gray-900 hover:text-red-900">
  Mahalayam{" "}
</Link>
  and other sacred ceremonies—conducted with care and deep respect
  for established customs and traditions.
</p>


            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                to="/services"
                className="px-8 py-3.5 rounded-full bg-gradient-to-r from-red-900 to-amber-800 text-white font-bold shadow-lg shadow-amber-900/20 hover:shadow-amber-900/40 hover:scale-105 transition-all duration-300 flex items-center gap-2"
              >
                Explore Services
                <FaAngleRight />
              </Link>
            </div>
          </div>

          {/* Right Visual (UNCHANGED UI) */}
          <div className="w-full flex justify-center py-16 md:py-24 px-4 md:px-6 bg-[#faf7ef] overflow-hidden">
            <motion.div
              className="relative w-full max-w-5xl lg:h-[520px] md:h-[480px] h-auto flex flex-col lg:block gap-6"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >

              <motion.div className="lg:absolute lg:-top-20 lg:right-0 lg:w-[360px] lg:h-[240px] relative w-full h-[220px]">
                <img
                   src="/image6.jpg"
                  alt="Ritual Setup"
                  className="w-full h-full object-cover rounded-xl shadow-xl"
                />
              </motion.div>

              <motion.div className="lg:absolute lg:top-5 lg:left-0 lg:w-[340px] lg:h-[420px] relative w-full h-[320px]">
                <img
                  src="/image7.jpg"
                  alt="Ritual Process"
                  className="w-full h-full object-cover rounded-xl shadow-2xl"
                />
              </motion.div>

              <motion.div className="lg:absolute lg:top-70 lg:right-0
 lg:w-[360px] lg:h-[240px] relative w-full h-[220px]">
                <img
                 src="/image9.jpg"
                  alt="Ceremony View"
                  className="w-full h-full object-cover rounded-xl shadow-2xl"
                />
              </motion.div>

            </motion.div>
          </div>
        </div>
      </section>

      {/* ================= POPULAR SERVICES ================= */}
     <section className="py-24 relative bg-[#fdfbf7]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-red-900 font-bold tracking-widest text-xs uppercase mb-2 block border-b-2 border-amber-600 inline-block pb-1">Our Expertise</span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-900 mb-4">
              Popular Services
            </h2>
            <p className="text-stone-600 max-w-xl mx-auto mt-4">
              Our most requested poojas and ceremonies across India.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: "Masikam", icon: <FaCalendarCheck />, desc: "Monthly ancestral ritual performed after demise" },
              { name: "Abdikam", icon: <FaClock />, desc: "Annual shraddha ceremony for departed souls" },
              { name: "Samvatsarikam", icon: <FaBookOpen />, desc: "Yearly death anniversary ritual as per shastra" },
              { name: "Mahalayam", icon: <FaPrayingHands />, desc: "Pitru Paksha ritual to honor ancestors" },
            ].map((service, index) => (
              <div
                key={index}
                className="group bg-white border border-stone-200 rounded-xl p-6 hover:shadow-xl hover:border-amber-300 hover:-translate-y-1 transition-all duration-300 relative overflow-hidden"
              >
                {/* Decorative Pattern */}
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')] opacity-30"></div>

                {/* Decorative Icon */}
                <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
                  <FaOm className="text-6xl text-stone-400 rotate-12" />
                </div>

                <div className="relative z-10 flex flex-col h-full">
                  {/* Icon */}
                  <div className="w-12 h-12 bg-gradient-to-br from-red-50 to-amber-50 rounded-lg flex items-center justify-center text-red-800 mb-6 group-hover:bg-red-900 group-hover:text-amber-300 transition-colors duration-300 shadow-sm border border-red-100">
                    <span className="text-xl">{service.icon}</span>
                  </div>

                  {/* Title */}
                  <h4 className="font-serif font-bold text-lg text-stone-800 mb-3 group-hover:text-red-900 transition-colors">
                    {service.name}
                  </h4>

                  {/* Description */}
                  <p className="text-sm text-stone-500 mb-6 leading-relaxed flex-grow">
                    {service.desc}
                  </p>

                  {/* CTA */}
                  <Link
                    to="/services"
                    className="inline-flex items-center text-red-900 text-xs font-bold uppercase tracking-wider group-hover:translate-x-2 transition-transform duration-300"
                  >
                    View Details
                    <FaAngleRight className="ml-2 text-amber-700" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

    
     {/* ================= WHY CHOOSE US ================= */}
<section className="bg-[#f5f0eb] py-24">
  <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

    {/* IMAGE SIDE */}
    <div className="relative rounded-xl overflow-hidden shadow-2xl h-[600px]">
      <img
        src="/image4.jpeg"
        alt="Ritual Preparation"
        className="absolute inset-0 w-full h-full object-cover opacity-90"
      />
      {/* <div className="absolute inset-0 bg-gradient-to-br from-red-900/60 to-amber-900/40"></div>
      <div className="relative z-10 h-full flex items-center justify-center text-center px-8">
        <h3 className="text-3xl font-serif font-bold text-white leading-tight">
          Tradition, Seva <br /> & Responsibility
        </h3>
      </div> */}
    </div>

    {/* CONTENT SIDE */}
    <div>
      {/* <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-900 mb-8">
        Why Shree Annapurna Brahmana Seva Samastha?
      </h2>

      <ul className="space-y-4 mb-12">
        {[
          "Agnihotra, Parvana, and ancestral rituals conducted as per traditional Vedic customs",
          "All rituals performed at our premises in Kukatpally, Hyderabad",
          "Careful observance of aacharam and traditional procedures",
          "Live video viewing available for families unable to attend in person",
          "Guidance and support provided throughout the ritual process",
        ].map((point, index) => (
          <li
            key={index}
            className="flex items-start gap-4 p-4 bg-white rounded-lg shadow-sm"
          >
            <FaCheckCircle className="text-red-900 mt-1" />
            <span className="text-stone-700">{point}</span>
          </li>
        ))}
      </ul> */}

      {/* ================= FAQ SECTION ================= */}
            <div>
              
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-900 mb-8">
        Why Shree Annapurna Brahmana Seva Samstha?
      </h2>

        <h3 className="text-2xl font-serif font-bold text-stone-900 mb-6">
          Frequently Asked Questions
        </h3>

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

      </div>
    </div>
  </div>
</section>


      {/* ================= PROCESS FLOW ================= */}
   <section className="py-24 bg-[#fdfbf7]">
  <div className="max-w-7xl mx-auto px-6 text-center">
    <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-900 mb-4">
      How It Works
    </h2>
    <p className="text-stone-600 mb-16">
      Book your ritual in just 3 simple steps
    </p>

    <div className="grid md:grid-cols-3 gap-12 relative">
      {/* Connecting Line */}
      <div className="hidden md:block absolute top-10 left-[20%] right-[20%] h-0.5 bg-gradient-to-r from-transparent via-amber-300 to-transparent z-0"></div>

      {[
        { title: "Choose Ritual", icon: <FaPrayingHands /> },
        { title: "Select City & Language", icon: <FaLocationDot /> },
        { title: "Confirm Date", icon: <FaCalendarCheck /> },
      ].map((step, index) => (
        <div key={index} className="relative z-10 group cursor-default">
          <div className="w-20 h-20 mx-auto rounded-full bg-white border-2 border-red-900 text-red-900 flex items-center justify-center text-2xl mb-6 shadow-lg group-hover:scale-110 group-hover:bg-red-900 group-hover:text-amber-100 transition-all duration-300">
            {step.icon}
          </div>
          <div className="p-4 bg-white rounded-xl shadow-sm border border-stone-100 hover:border-red-200 transition-colors">
            <p className="font-serif font-bold text-stone-800 text-sm uppercase tracking-wide">
              {step.title}
            </p>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>

      {/* ================= FINAL CTA ================= */}
      <section className="relative py-24 text-center bg-gradient-to-br from-red-950 via-red-900 to-amber-950">
        <div className="max-w-4xl mx-auto px-6 text-white">
          <h2 className="text-4xl md:text-6xl font-serif font-bold mb-6">
            Begin Your Ritual with Peace of Mind
          </h2>
          <p className="mb-10 text-lg">
            We handle the ritual arrangements and process with care and discipline.
          </p>
          <Link
            to="/contact"
            className="inline-block px-10 py-4 bg-amber-500 text-red-950 font-bold rounded-full"
          >
            Contact Us
          </Link>
        </div>
      </section>

    </main>
  );
};

export default Home;
