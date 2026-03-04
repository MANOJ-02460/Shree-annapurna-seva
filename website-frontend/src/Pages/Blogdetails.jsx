import React, { useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import {
  FaClock,
  FaUser,
  FaCalendarAlt,
  FaHeart,
  FaComment,
  FaShare,
  FaQuoteLeft,
  FaQuoteRight,
  FaList,
  FaArrowLeft,
  FaRegCheckCircle
} from "react-icons/fa";
import { Helmet } from "react-helmet-async";

/* ================= BLOG CONTENT (RITUAL BASED) - PRESERVED DATA ================= */
const ritualBlogs = {
  masikam: {
    title: "Masikam",
    subtitle: "Monthly Ancestral Ritual",
    category: "Pitru Karya",
    author: "Vedic Priest",
    authorBio:
      "Specialist in Pitru Karya rituals with decades of Vedic experience.",
    date: "Updated 2025",
    readTime: "4 min read",
    image:
      "/image7.jpg",
    likes: 225,
    content: [
      {
        type: "intro",
        text:
          "Masikam is a monthly ancestral ritual performed to ensure peace and nourishment for departed souls. It helps maintain a spiritual bond between ancestors and descendants."
      },
      {
        type: "heading",
        text: "Why Masikam Is Important"
      },
      {
        type: "list",
        items: [
          "Ensures ancestral peace",
          "Reduces Pitru Dosha",
          "Removes recurring family obstacles",
          "Brings emotional and spiritual balance"
        ]
      },
      {
        type: "quote",
        text:
          "Regular remembrance of ancestors sustains the spiritual lineage and protects future generations.",
        source: "Garuda Purana"
      }
    ]
  },
  abdikam: {
    title: "Abdikam",
    subtitle: "Annual Shraddha Ceremony",
    category: "Pitru Karya",
    author: "Vedic Priest",
    authorBio: "Expert in annual shraddha and ancestral rites.",
    date: "Updated 2025",
    readTime: "5 min read",
    image:
      "/image9.jpg",
    likes: 110,
    content: [
      {
        type: "intro",
        text:
          "Abdikam is performed once a year on the ancestor’s death tithi. It fulfills Pitru Runa and ensures generational blessings."
      },
      {
        type: "heading",
        text: "Spiritual Significance"
      },
      {
        type: "list",
        items: [
          "Annual nourishment of ancestors",
          "Prevents generational doshas",
          "Brings prosperity and peace"
        ]
      }
    ]
  },
  samvatsarikam: {
    title: "Samvatsarikam",
    subtitle: "Yearly Death Anniversary Ritual",
    category: "Pitru Karya",
    author: "Vedic Scholar",
    authorBio: "Conducts advanced annual shraddha rituals.",
    date: "Updated 2025",
    readTime: "6 min read",
    image:
      "/image1.jpeg",
    likes: 290,
    content: [
      {
        type: "intro",
        text:
          "Samvatsarikam is a detailed yearly ritual marking the exact death anniversary, performed with strict Vedic discipline."
      },
      {
        type: "heading",
        text: "Key Benefits"
      },
      {
        type: "list",
        items: [
          "Ancestral elevation",
          "Karmic balance",
          "Protection for descendants"
        ]
      }
    ]
  },
  mahalayam: {
    title: "Mahalayam",
    subtitle: "Pitru Paksha Shraddha Ritual",
    category: "Pitru Paksha",
    author: "Senior Vedic Priest",
    authorBio: "Specialist in Sarva Pitru Shraddha rituals.",
    date: "Pitru Paksha Special",
    readTime: "7 min read",
    image:
      "/image6.jpg",
    likes: 120,
    content: [
      {
        type: "intro",
        text:
          "Mahalayam is the most powerful ancestral ritual performed during Pitru Paksha to offer collective liberation to all ancestors."
      },
      {
        type: "heading",
        text: "Why Mahalayam Is Powerful"
      },
      {
        type: "list",
        items: [
          "Liberates multiple generations",
          "Removes severe Pitru Dosha",
          "Highly auspicious period"
        ]
      },
      {
        type: "quote",
        text:
          "Pitru Paksha opens a sacred gateway between worlds.",
        source: "Garuda Purana"
      }
    ]
  }
};

/* ================= COMPONENT ================= */
const BlogDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const post = ritualBlogs[slug];
  const [liked, setLiked] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Scroll Progress Hook
  useEffect(() => {
    const handleScroll = () => {
      const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = (winScroll / height) * 100;
      setScrollProgress(scrolled);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-stone-50">
        <div className="text-center p-8 bg-white rounded-2xl shadow-xl max-w-md mx-auto">
          <h2 className="text-2xl font-serif font-bold text-stone-800 mb-4">Article Not Found</h2>
          <button
            onClick={() => navigate("/blog")}
            className="px-6 py-3 bg-gradient-to-r from-red-900 to-amber-700 text-white font-semibold rounded-lg"
          >
            Return Home
          </button>
        </div>
      </div>
    );
  }

  // --- CONTENT RENDERER ---
  const renderContent = (content) => {
    return content.map((section, index) => {
      switch (section.type) {
        case "intro":
          return (
            <p key={index} className="text-xl md:text-2xl font-serif text-stone-700 leading-relaxed mb-12 mt-4 first-letter:text-5xl first-letter:font-bold first-letter:text-amber-800 block">
              {section.text}
            </p>
          );
        case "heading":
          return (
            <h2 key={index} id={`section-${index}`} className="text-3xl md:text-4xl font-serif font-bold text-stone-900 mb-8 mt-16 pb-2 border-b border-stone-200 scroll-mt-24">
              {section.text}
            </h2>
          );
        case "list":
          return (
            <ul key={index} className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10 pl-4 border-l-2 border-amber-200">
              {section.items.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-lg text-stone-700">
                  <span className="w-6 h-6 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center mt-0.5 flex-shrink-0">
                    <FaRegCheckCircle className="text-xs" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          );
        case "quote":
          return (
            <blockquote key={index} className="relative my-16 bg-stone-100 p-8 md:p-12 rounded-3xl border-l-4 border-amber-500">
              <div className="absolute top-6 left-6 text-4xl text-amber-200 opacity-50 font-serif">“</div>
              <p className="text-xl md:text-2xl font-serif text-stone-800 italic leading-relaxed mb-4 relative z-10">
                {section.text}
              </p>
              {section.source && (
                <p className="text-sm font-bold text-amber-700 uppercase tracking-widest">— {section.source}</p>
              )}
            </blockquote>
          );
        default:
          return null;
      }
    });
  };

  return (
    <>
     <Helmet>
      <title>
        {post.title} – {post.subtitle} | Shree Annapurna Brahmana Seva Samstha
      </title>

      <meta
        name="description"
        content={`${post.title} - ${post.subtitle}. Learn about the spiritual significance, benefits and Vedic importance of this ritual.`}
      />

      <link
        rel="canonical"
        href={`https://shreeannapurnabrahmanasevasamstha.com/blog/${slug}`}
      />

      <meta property="og:title" content={post.title} />
      <meta property="og:description" content={post.subtitle} />
      <meta property="og:type" content="article" />
      <meta
        property="og:url"
        content={`https://shreeannapurnabrahmanasevasamstha.com/blog/${slug}`}
      />
      <meta property="og:image" content={`https://shreeannapurnabrahmanasevasamstha.com${post.image}`} />

      {/* Article Structured Data */}
      <script type="application/ld+json">
        {`
        {
          "@context": "https://schema.org",
          "@type": "Article",
          "headline": "${post.title}",
          "description": "${post.subtitle}",
          "author": {
            "@type": "Person",
            "name": "${post.author}"
          },
          "publisher": {
            "@type": "Organization",
            "name": "Shree Annapurna Brahmana Seva Samstha"
          },
          "datePublished": "2025",
          "image": "https://shreeannapurnabrahmanasevasamstha.com${post.image}"
        }
        `}
      </script>
    </Helmet>
    <main className="bg-[#FDFBF7] min-h-screen selection:bg-amber-200">
      
      {/* ================= READING PROGRESS BAR ================= */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-stone-200 z-50">
        <div 
          className="h-full bg-gradient-to-r from-red-900 to-amber-600 transition-all duration-100 ease-out" 
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* ================= NAVBAR ================= */}
      <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-stone-200 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          <button
            onClick={() => navigate("/blog")}
            className="flex items-center gap-2 text-stone-600 hover:text-red-900 transition-colors font-medium"
          >
            <FaArrowLeft /> Back
          </button>
          <div className="flex items-center gap-2">
            <Link to="/" className="font-serif font-bold text-stone-900 text-xl tracking-tight">
              Vedic<span className="text-amber-700">Life</span>
            </Link>
          </div>
        </div>
      </nav>

      {/* ================= HERO SECTION ================= */}
      <div className="relative pt-24 pb-16 md:pt-32 md:pb-24">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-12 gap-12 items-center">
          {/* Text Side */}
          <div className="lg:col-span-7 space-y-8">
            <span className="inline-block px-4 py-1.5 bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-widest rounded-full mb-4">
              {post.category}
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-stone-900 leading-[1.1] mb-6">
              {post.title}
            </h1>
            <p className="text-xl md:text-2xl text-stone-500 font-light leading-relaxed mb-8">
              {post.subtitle}
            </p>
            
            {/* Meta Info */}
            <div className="flex flex-wrap items-center gap-6 text-stone-500 text-sm font-medium border-y border-stone-200 py-6">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-stone-200 flex items-center justify-center text-stone-600 font-bold">
                  {post.author.charAt(0)}
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-stone-400 uppercase">Written by</span>
                  <span className="text-stone-800">{post.author}</span>
                </div>
              </div>
              <div className="hidden sm:flex items-center gap-2">
                <span className="w-1 h-1 bg-stone-300"></span>
                <div className="flex items-center gap-2">
                  <FaCalendarAlt className="text-amber-600" /> {post.date}
                </div>
              </div>
              <div className="hidden sm:flex items-center gap-2">
                <span className="w-1 h-1 bg-stone-300"></span>
                <div className="flex items-center gap-2">
                  <FaClock className="text-amber-600" /> {post.readTime}
                </div>
              </div>
            </div>

            {/* Engagement Actions */}
            <div className="flex items-center gap-4 pt-4">
              <button
                onClick={() => setLiked(!liked)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-bold transition-all duration-300 ${
                  liked ? "bg-red-900 text-white shadow-lg" : "bg-white text-stone-600 border border-stone-200 hover:border-amber-500 hover:text-amber-700"
                }`}
              >
                <FaHeart /> {post.likes + (liked ? 1 : 0)}
              </button>
              <button className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-stone-600 border border-stone-200 hover:border-amber-500 hover:text-amber-700 transition-all">
                <FaComment /> Share
              </button>
            </div>
          </div>

          {/* Image Side */}
          <div className="lg:col-span-5 relative">
            <div className="absolute -inset-4 bg-gradient-to-br from-amber-200 to-red-100 rounded-3xl blur-2xl opacity-50"></div>
            <img
              src={post.image}
              alt={post.title}
              className="relative w-full h-[400px] lg:h-[500px] object-cover rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      </div>

      {/* ================= MAIN CONTENT LAYOUT ================= */}
      <div className="max-w-7xl mx-auto px-4 pb-24 grid lg:grid-cols-12 gap-16">
        
        {/* LEFT: Article Body */}
        <div className="lg:col-span-8">
          <article className="bg-white p-8 md:p-12 lg:p-16 rounded-3xl shadow-sm border border-stone-100">
            {renderContent(post.content)}
          </article>
        </div>

        {/* RIGHT: Sticky Sidebar */}
        <aside className="hidden lg:block lg:col-span-4 space-y-8">
          <div className="sticky top-24 space-y-8">
            
            {/* Table of Contents */}
            <div className="bg-stone-900 text-white p-8 rounded-3xl shadow-lg">
              <h3 className="font-serif font-bold text-lg mb-6 flex items-center gap-2">
                <FaList /> On this page
              </h3>
              <nav className="space-y-3">
                {post.content.map((section, i) => {
                  if (section.type === 'heading') {
                    return (
                      <a 
                        key={i}
                        href={`#section-${i}`}
                        className="block text-sm text-stone-300 hover:text-amber-400 transition-colors border-b border-transparent hover:border-stone-700 pb-2"
                      >
                        {section.text}
                      </a>
                    )
                  }
                  return null;
                })}
              </nav>
            </div>

            {/* Author Card */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100">
              <h4 className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-4">About the Author</h4>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-500 to-red-800 flex items-center justify-center text-white font-serif text-2xl shadow-md">
                  {post.author.charAt(0)}
                </div>
                <div>
                  <h5 className="font-serif font-bold text-lg text-stone-900">{post.author}</h5>
                  <p className="text-sm text-stone-500">Vedic Specialist</p>
                </div>
              </div>
              <p className="text-sm text-stone-600 leading-relaxed">
                {post.authorBio}
              </p>
            </div>
          </div>
        </aside>

      </div>

    </main>
    </>
  );
};

export default BlogDetail;