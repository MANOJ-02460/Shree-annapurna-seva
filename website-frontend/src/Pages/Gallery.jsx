import React, { useEffect, useState } from "react";
import { FaLayerGroup } from "react-icons/fa";
import { Helmet } from "react-helmet-async";

/* ================= STATIC GALLERY DATA ================= */
const staticGalleryImages = [
  {
    id: 1,
    src: "/image8.jpg",
    title: "Masikam Ritual",
    category: "Pitru Karya",
    span: "col-span-2 row-span-2",
    type: "image",
  },
  {
    id: 2,
    src: "/image9.jpg",
    title: "Abdikam Ritual",
    category: "Pitru Karya",
    span: "",
    type: "image",
  },
  {
    id: 3,
    src: "/image5.jpeg",
    title: "Gallery Rituals",
    category: "Pitru Paksha",
    span: "",
    type: "image",
  },
  {
    id: 4,
    src: "/image1.jpeg",
    title: "Samvatsarikam Ritual",
    category: "Pitru Karya",
    span: "col-span-2 row-span-2",
    type: "image",
  },
  {
    id: 5,
    src: "/image7.jpg",
    title: "Gallery Rituals",
    category: "Ancestral Ritual",
    span: "",
    type: "image",
  },
  {
    id: 6,
    src: "/image6.jpg",
    title: "Gallery Rituals",
    category: "Pitru Karya",
    span: "",
    type: "image",
  },
];

/* ================= GALLERY PAGE ================= */
const Gallery = () => {
  const [galleryImages, setGalleryImages] = useState(staticGalleryImages);
  const [activeVideo, setActiveVideo] = useState(null);

 useEffect(() => {
  fetchGallery();
  // eslint-disable-next-line
}, []);

const fetchGallery = async () => {
  try {
    const res = await fetch(
      "https://shree-annapurna-seva-website.onrender.com/api/gallery"
    );
    const json = await res.json();

    if (!res.ok) {
      throw new Error(json.message || "Failed to load gallery");
    }

    const galleryArray = Array.isArray(json) ? json : json.data;

    const mapped = galleryArray.map((item, index) => ({
      id: item._id,
      type: item.videoUrl ? "video" : "image",
      src: item.videoUrl || item.images?.[0],
      title: item.title,
      description: item.description,
      span:
        (staticGalleryImages.length + index) % 6 === 0
          ? "col-span-2 row-span-2"
          : "",
    }));

    // ✅ Merge without duplication
    setGalleryImages((prev) => {
      const existingIds = new Set(prev.map((img) => img.id));
      const filtered = mapped.filter((img) => !existingIds.has(img.id));
      return [...prev, ...filtered];
    });

  } catch (error) {
    console.error("Gallery fetch error:", error);
  }
};


  return (
    <>
     <Helmet>
      <title>
        Ritual Gallery | Shree Annapurna Brahmana Seva Samstha Hyderabad
      </title>

      <meta
        name="description"
        content="Explore sacred ritual moments including Masikam, Abdikam, Samvatsarikam and Mahalayam ceremonies performed by Shree Annapurna Brahmana Seva Samstha in Hyderabad."
      />

      <link
        rel="canonical"
        href="https://shreeannapurnabrahmanasevasamstha.com/gallery"
      />

      <meta property="og:title" content="Sacred Ritual Gallery - Hyderabad" />
      <meta
        property="og:description"
        content="View divine ritual moments and Vedic ceremonies performed in Telangana and Andhra Pradesh."
      />
      <meta
        property="og:url"
        content="https://shreeannapurnabrahmanasevasamstha.com/gallery"
      />
      <meta property="og:type" content="website" />

      {/* ✅ Image Gallery Structured Data */}
      <script type="application/ld+json">
        {`
        {
          "@context": "https://schema.org",
          "@type": "ImageGallery",
          "name": "Sacred Ritual Gallery",
          "description": "Gallery of Vedic rituals including Masikam, Abdikam, Samvatsarikam and Mahalayam.",
          "url": "https://shreeannapurnabrahmanasevasamstha.com/gallery",
          "publisher": {
            "@type": "Organization",
            "name": "Shree Annapurna Brahmana Seva Samstha"
          }
        }
        `}
      </script>
    </Helmet>
    <main className="pt-24 bg-[#fdfbf7] min-h-screen">
      {/* ================= HERO BANNER ================= */}
      <section className="relative h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0 bg-fixed bg-center bg-cover">
          <img
            src="/image11.jpg"
            alt="Temple Gallery"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-red-950/50 to-[#fdfbf7]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <div className="inline-block p-4 rounded-full bg-amber-500/20 border border-amber-400/30 text-amber-200 text-xs font-bold tracking-widest uppercase mb-6 backdrop-blur-sm">
            <FaLayerGroup className="inline mr-2" /> Visual Archives
          </div>

          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6">
            Sacred{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-amber-500">
              Moments
            </span>
          </h1>

          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            A visual journey through divine rituals and sacred traditions.
          </p>
        </div>
      </section>

      {/* ================= GALLERY GRID ================= */}
      <section className="py-20 px-6 relative">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 auto-rows-[200px]">
            {galleryImages.map((item) => (
              <div
                key={item.id}
                className={`group relative overflow-hidden rounded-xl bg-white shadow-sm 
                  hover:shadow-2xl transition-all duration-500 
                  ${item.span} cursor-pointer 
                  border-4 border-transparent hover:border-amber-300`}
                onClick={() => {
                  if (item.type === "video") {
                    setActiveVideo(
                      activeVideo === item.id ? null : item.id
                    );
                  }
                }}
              >
                {/* MEDIA */}
                {item.type === "video" ? (
                  <video
                    src={item.src}
                    playsInline
                    controls={activeVideo === item.id}
                    muted
                    className="w-full h-full object-cover 
                      transform group-hover:scale-110 
                      transition-transform duration-700"
                  />
                ) : (
                  <img
                    src={item.src}
                    alt={item.title}
                    className="w-full h-full object-cover 
                      transform group-hover:scale-110 
                      transition-transform duration-700"
                  />
                )}

                {/* OVERLAY */}
                <div className="absolute inset-0 bg-gradient-to-t 
                  from-black/90 via-black/40 to-transparent 
                  opacity-0 group-hover:opacity-100 
                  transition-opacity duration-300">

                  <div className="absolute bottom-0 p-6">
                    <span className="inline-block px-2 py-1 bg-amber-500 text-white 
                      text-[10px] font-bold uppercase rounded mb-2">
                      {item.title}
                    </span>

                    {item.description && (
                      <h3 className="font-serif font-bold text-2xl text-white">
                        {item.description}
                      </h3>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-20">
            <p className="text-stone-400 text-sm italic mb-4">
              End of Archives
            </p>
            <div className="w-24 h-1 bg-stone-200 mx-auto rounded-full" />
          </div>
        </div>
      </section>
    </main>
    </>
  );
};

export default Gallery;
