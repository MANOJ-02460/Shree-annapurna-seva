import React, { useState } from "react";
import { Link } from "react-router-dom";
import { 
  FaBookOpen, 
  FaAngleRight, 
  FaClock, 
  FaOm,
  FaRibbon,
  FaSearch,
  FaUser,
  FaHeart,
  FaComment,
  FaShare,
  FaCalendarAlt,
  FaTag,
  FaFilter,
  FaQuoteLeft,
  FaQuoteRight
} from "react-icons/fa";
import { Helmet } from "react-helmet-async";

// ================= MOCK DATA =================
const servicePosts = [
  {
    id: 1,
    title: "Masikam",
    subtitle: "Monthly Ancestral Ritual",
    slug: "masikam",
    image: "/image7.jpg",
    excerpt:
      "A monthly Pitru Karya ritual to maintain ancestral peace and remove subtle karmic obstacles.",
    category: "Pitru Karya",
       likes: 225,
  comments: 41
  },
  {
    id: 2,
    title: "Abdikam",
    subtitle: "Annual Shraddha Ceremony",
    slug: "abdikam",
    image: "/image9.jpg",
    excerpt:
      "Performed once a year on the ancestor’s tithi to fulfill Pitru Runa and receive blessings.",
    category: "Pitru Karya",
       likes: 110,
  comments: 35
  },
  {
    id: 3,
    title: "Samvatsarikam",
    subtitle: "Yearly Death Anniversary Ritual",
    slug: "samvatsarikam",
    image: "/image1.jpeg",
    excerpt:
      "A detailed annual ritual ensuring ancestral elevation and karmic balance.",
    category: "Pitru Karya",
       likes: 290,
  comments: 85
  },
  {
    id: 4,
    title: "Mahalayam",
    subtitle: "Pitru Paksha Shraddha Ritual",
    slug: "mahalayam",
    image: "/image6.jpg",
    excerpt:
      "The most powerful collective shraddha performed during Pitru Paksha for all ancestors.",
    category: "Pitru Paksha",
    featured: true,
     likes: 120,
  comments: 45
  },
];


const categories = [
  { name: "All" },
  { name: "Masikam" },
  { name: "Abdikam" },
  { name: "Samvatsarikam" },
  { name: "Mahalayam" },
];


// const popularTags = [
//   "Satyanarayan", "Griha Pravesham", "Navagraha", "Shradh", "Homam", "Vastu", "Mantras", "Festivals"
// ];

const testimonials = [
 {
  name: "Priya Sharma",
  text: "“Our experience with Shree Annapurna Brahmana Seva Samstha was transformative.The priests walked us through every step and our ancestors’ peace feels so muchstronger.” — Devotee from Andhra Pradesh",
  location: "Hyderabad"
},
{
  name: "Rajesh Kumar",
  text: "“Our experience with Shree Annapurna Brahmana Seva Samstha was transformative.The priests walked us through every step and our ancestors’ peace feels so muchstronger.” — Devotee from Andhra Pradesh",
  location: "Hyderabad"
}

];

// ======================================================================

const Blog = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [likedPosts, setLikedPosts] = useState([]);
  const [email, setEmail] = useState("");

  const handleLike = (postId) => {
    if (likedPosts.includes(postId)) {
      setLikedPosts(likedPosts.filter(id => id !== postId));
    } else {
      setLikedPosts([...likedPosts, postId]);
    }
  };

  const filteredPosts = servicePosts.filter((post) => {
  const matchesCategory =
    selectedCategory === "All" || post.title === selectedCategory;

  const matchesSearch =
    post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());

  return matchesCategory && matchesSearch;
});


  return (
    <>
     <Helmet>
      <title>
        Vedic Ritual Blog | Masikam, Abdikam & Mahalayam Articles | Shree Annapurna Brahmana Seva Samstha
      </title>

      <meta
        name="description"
        content="Read detailed articles about Masikam, Abdikam, Samvatsarikam and Mahalayam rituals. Learn spiritual significance, benefits and Vedic importance."
      />

      <link
        rel="canonical"
        href="https://shreeannapurnabrahmanasevasamstha.com/blog"
      />

      <meta property="og:title" content="Vedic Ritual Blog | Shree Annapurna" />
      <meta
        property="og:description"
        content="Explore sacred knowledge and Vedic ritual insights."
      />
      <meta
        property="og:url"
        content="https://shreeannapurnabrahmanasevasamstha.com/blog"
      />
      <meta property="og:type" content="website" />

      {/* Blog Structured Data */}
      <script type="application/ld+json">
        {`
        {
          "@context": "https://schema.org",
          "@type": "Blog",
          "name": "Shree Annapurna Ritual Blog",
          "url": "https://shreeannapurnabrahmanasevasamstha.com/blog",
          "publisher": {
            "@type": "Organization",
            "name": "Shree Annapurna Brahmana Seva Samstha"
          }
        }
        `}
      </script>
    </Helmet>
    <main className="pt-28 bg-[#fdfbf7] min-h-screen font-sans">

      {/* ================= HERO SECTION ================= */}
     <section className="bg-[#fdfbf7]">
  <div className="max-w-7xl mx-auto px-6 lg:px-12">

    <div className="grid lg:grid-cols-2 
                    min-h-[600px] lg:min-h-[700px]
                    gap-16">

      {/* ================= LEFT SIDE: TEXT CONTENT ================= */}
      <div className="relative flex flex-col justify-center 
                      py-20 lg:py-0 
                      order-2 lg:order-1">

        {/* Decorative Pattern Watermark */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
          <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <path fill="#000" d="M44.7,-76.4C58.9,-69.2,71.8,-59.1,81.6,-46.6C91.4,-34.1,98.1,-19.2,95.8,-4.9C93.5,9.4,82.2,23.1,70.9,34.6C59.6,46.1,48.3,55.4,36.3,63.8C24.3,72.2,11.6,79.7,-1.3,82.1C-14.2,84.5,-28.3,81.8,-40.2,74.4C-52.1,67,-61.8,54.9,-69.4,42.1C-77,29.3,-82.5,15.8,-80.8,2.9C-79.1,-10,-70.2,-22.3,-60.6,-33.2C-51,-44.1,-40.7,-53.6,-29.6,-61.6C-18.5,-69.6,-6.6,-76.1,3.6,-81.7C13.8,-87.3,22.2,-92,30.5,-83.6" transform="translate(100 100)" />
          </svg>
        </div>

        {/* Badge */}
        <div className="inline-flex items-center gap-2 mb-8">
          <span className="w-2 h-2 rounded-full bg-amber-500"></span>
          <span className="text-[10px] font-bold tracking-widest uppercase text-red-900">
            Blog & Articles
          </span>
        </div>

        {/* Heading */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl 
                       font-serif font-bold 
                       text-stone-900 leading-tight mb-6">
          Insights & <br />
          <span className="text-transparent bg-clip-text 
                           bg-gradient-to-br from-red-900 to-amber-700">
            Sacred Knowledge
          </span>
        </h1>

        {/* Divider */}
        <div className="flex gap-2 mb-8">
          <div className="w-12 h-1 bg-amber-500"></div>
          <div className="w-4 h-1 bg-stone-300"></div>
        </div>

        {/* Description */}
        <p className="text-stone-600 text-lg leading-relaxed 
                      max-w-md mb-10">
          Explore our collection of articles on Vedic rituals, astrology,
          temple history, and spiritual wisdom.
        </p>

        {/* CTA */}
        <div className="inline-flex items-center gap-3 
                        text-amber-800 font-bold text-sm 
                        uppercase tracking-wider cursor-pointer 
                        hover:text-red-900 transition-colors">
          <span>Browse Archives</span>
          <div className="w-10 h-10 rounded-full border border-amber-300 
                          flex items-center justify-center">
            →
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 text-xs uppercase tracking-widest text-stone-400">
          Est. 2026 • Shree Annapurna Seva Samastha
        </div>
      </div>

      {/* ================= RIGHT SIDE: IMAGE ================= */}
      <div className="relative h-[400px] lg:h-full 
                      overflow-hidden 
                      rounded-xl 
                      order-1 lg:order-2">

        <img 
          src="/image10.jpg"
          alt="Temple Corridor"
          className="absolute inset-0 w-full h-full 
                     object-cover 
                     transition-transform duration-[2000ms]
                     hover:scale-105"
        />

        {/* Divider */}
        <div className="absolute top-0 left-0 w-full h-1 
                        bg-gradient-to-r from-transparent 
                        via-amber-500 to-transparent 
                        lg:w-1 lg:h-full lg:bg-gradient-to-b z-20"></div>

        {/* Overlay */}
        <div className="absolute inset-0 
                        bg-gradient-to-t 
                        from-[#fdfbf7]/20 to-transparent"></div>
      </div>

    </div>
  </div>
</section>


      {/* ================= SEARCH AND FILTER SECTION ================= */}
      <section className="px-6 py-8 bg-white border-b border-stone-100">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
            {/* Search Bar */}
            <div className="relative flex-1 max-w-md">
              <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-stone-400" />
              <input
                type="text"
                placeholder="Search articles, topics, or keywords..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-stone-200 focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-200 transition-all"
              />
            </div>

            {/* Category Filter */}
            <div className="flex items-center gap-3">
              <FaFilter className="text-stone-600" />
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category.name}
                    onClick={() => setSelectedCategory(category.name)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                      selectedCategory === category.name
                        ? 'bg-gradient-to-r from-red-900 to-amber-700 text-white shadow-md'
                        : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                    }`}
                  >
                    {category.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FEATURED ARTICLE ================= */}
      {filteredPosts.filter(post => post.featured).map((post) => (
        <section key={post.id} className="px-6 py-16 bg-gradient-to-br from-amber-50 to-stone-50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-100 text-amber-700 text-xs font-bold uppercase mb-4">
                <FaRibbon /> Featured Ritual
              </div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-900 mb-4">
                This Spiritual Insight
              </h2>
            </div>
            
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="md:flex">
                <div className="md:w-1/2">
                  <img 
                    src={post.image} 
                    alt={post.title}
                    className="w-full h-64 md:h-full object-cover"
                  />
                </div>
                <div className="md:w-1/2 p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="bg-gradient-to-r from-red-900 to-amber-700 text-white text-xs px-3 py-1 rounded-full font-semibold">
                      Featured
                    </span>
                    <span className="bg-amber-100 text-amber-700 text-xs px-3 py-1 rounded-full font-semibold">
                      {post.category}
                    </span>
                  </div>
                  
                  <h3 className="text-3xl font-serif font-bold text-stone-800 mb-3 hover:text-red-900 transition-colors cursor-pointer">
                    {post.title}
                  </h3>
                  <p className="text-stone-600 mb-6 leading-relaxed">{post.excerpt}</p>
                  
                  <div className="flex items-center gap-4 text-sm text-stone-500 mb-6">
                    <div className="flex items-center gap-2">
                      <FaUser className="text-amber-500" />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FaCalendarAlt className="text-amber-500" />
                      <span>{post.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FaClock className="text-amber-500" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <button 
                        onClick={() => handleLike(post.id)}
                        className={`flex items-center gap-2 ${likedPosts.includes(post.id) ? 'text-red-500' : 'text-stone-600'} hover:text-red-500 transition-colors`}
                      >
                        <FaHeart /> {post.likes + (likedPosts.includes(post.id) ? 1 : 0)}
                      </button>
                      <button className="flex items-center gap-2 text-stone-600 hover:text-blue-500 transition-colors">
                        <FaComment /> {post.comments}
                      </button>
                      {/* <button className="flex items-center gap-2 text-stone-600 hover:text-green-500 transition-colors">
                        <FaShare />
                      </button> */}
                    </div>
                    
               <Link
  to={`/blog/${post.slug}`}
  className="
    inline-flex items-center gap-1
    px-3 sm:px-4
    py-2 sm:py-2
    text-xs sm:text-sm
    font-bold uppercase tracking-wider
    text-white
    bg-gradient-to-r from-red-900 to-amber-700
    rounded-lg
    hover:shadow-md
    active:scale-95
    transition-all
  "
>
  View Ritual
  <FaAngleRight className="ml-1 text-xs sm:text-sm" />
</Link>


                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* ================= BLOG GRID SECTION ================= */}
      <section className="pb-30 px-6">
        <div className="max-w-7xl mx-auto">
          
          {/* Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.filter(post => !post.featured).map((post, index) => (
              <article
                key={post.id}
                className="group bg-white rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden border border-stone-100"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Image Wrapper */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                  
                  {/* Floating Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-red-900 text-[10px] font-bold uppercase tracking-wider rounded shadow-sm">
                      {post.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 relative">
                  
                  {/* Date & Author */}
                  <div className="flex items-center gap-4 text-xs text-stone-400 font-bold uppercase tracking-wide mb-3">
                    <span className="flex items-center gap-1">
                      <FaClock className="text-amber-500" /> {post.date}
                    </span>
                    <span className="w-1 h-1 rounded-full bg-stone-300"></span>
                    <span>{post.author}</span>
                  </div>

                  {/* Title */}
                  <h3 className="font-serif font-bold text-xl text-stone-800 mb-3 leading-snug group-hover:text-red-900 transition-colors">
                    {post.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-stone-600 text-sm leading-relaxed mb-6 line-clamp-3">
                    {post.excerpt}
                  </p>

                  {/* Tags */}
                  {/* <div className="flex flex-wrap gap-2 mb-6">
                    {popularTags.slice(0, 2).map((tag, index) => (
                      <span key={index} className="flex items-center gap-1 text-xs text-stone-600">
                        <FaTag className="text-amber-500" />
                        {tag}
                      </span>
                    ))}
                  </div> */}

                  {/* Engagement Stats & Read More */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <button 
                        onClick={() => handleLike(post.id)}
                        className={`flex items-center gap-1 ${likedPosts.includes(post.id) ? 'text-red-500' : 'text-stone-600'} hover:text-red-500 transition-colors`}
                      >
                        <FaHeart className="text-sm" /> {post.likes + (likedPosts.includes(post.id) ? 1 : 0)}
                      </button>
                      <button className="flex items-center gap-1 text-stone-600 hover:text-blue-500 transition-colors">
                        <FaComment className="text-sm" /> {post.comments}
                      </button>
                    </div>
                    
                   <Link
  to={`/blog/${post.slug}`}
  className="inline-flex items-center text-amber-700 font-bold text-sm uppercase tracking-wider group-hover:text-red-900 transition-colors"
>
  View Ritual <FaAngleRight className="ml-1 group-hover:translate-x-1 transition-transform" />
</Link>

                  </div>
                </div>
              </article>
            ))}
          </div>
          
          {/* Load More Button */}
          <div className="text-center mt-16">
            <button className="px-8 py-3 rounded-full border-2 border-stone-200 text-stone-600 font-bold hover:border-red-900 hover:text-red-900 hover:bg-white transition-all duration-300">
              Load More Insights
            </button>
          </div>

        </div>
      </section>

      {/* ================= POPULAR TAGS ================= */}
      {/* <section className="py-16 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif font-bold text-stone-900 mb-4">
              Popular Topics
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-amber-500 to-transparent mx-auto rounded-full"></div>
          </div>
          
          <div className="flex flex-wrap justify-center gap-3">
            {popularTags.map((tag, index) => (
              <Link
                key={index}
                to={`/blog/tag/${tag.toLowerCase().replace(' ', '-')}`}
                className="px-4 py-2 rounded-full bg-stone-100 text-stone-700 hover:bg-amber-100 hover:text-amber-700 transition-colors flex items-center gap-2"
              >
                <FaTag className="text-sm" />
                {tag}
              </Link>
            ))}
          </div>
        </div>
      </section> */}

      {/* ================= TESTIMONIALS ================= */}
      <section className="py-16 px-6 bg-gradient-to-br from-amber-50 to-stone-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif font-bold text-stone-900 mb-4">
              What Our Readers Say
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-amber-500 to-transparent mx-auto rounded-full"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-md relative">
                <div className="absolute -top-4 left-8 w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center text-white">
                  <FaQuoteLeft className="text-sm" />
                </div>
                
                <p className="text-stone-600 italic mb-6 leading-relaxed">
                  {testimonial.text}
                </p>
                
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-white font-bold">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    {/* <h4 className="font-semibold text-stone-800">{testimonial.name}</h4> */}
                    <p className="text-sm text-stone-500">{testimonial.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= NEWSLETTER ================= */}
      {/* <section className="py-16 px-6 bg-gradient-to-br from-red-900 to-amber-900">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm text-white text-xs font-bold uppercase mb-6">
            <FaBookOpen /> Stay Connected
          </div>
          
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4">
            Subscribe to Spiritual Wisdom
          </h2>
          <p className="text-lg text-amber-100 mb-8 max-w-2xl mx-auto">
            Receive weekly insights on Vedic rituals, astrological guidance, and spiritual practices directly in your inbox
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 px-6 py-3 rounded-xl border border-white/20 bg-white/10 backdrop-blur-sm text-white placeholder-amber-200 focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-200"
            />
            <button className="px-8 py-3 bg-white text-red-900 font-semibold rounded-xl hover:bg-amber-100 transition-all duration-300">
              Subscribe
            </button>
          </div>
          
          <p className="text-sm text-amber-200 mt-4">
            Join 5,000+ spiritual seekers. Unsubscribe anytime.
          </p>
        </div>
      </section> */}

    </main>
    </>
  );
};

export default Blog;