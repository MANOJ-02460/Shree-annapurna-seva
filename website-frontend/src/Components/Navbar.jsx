import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

/* --- Icon Components --- */
const MenuIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="4" x2="20" y1="12" y2="12"/>
        <line x1="4" x2="20" y1="6" y2="6"/>
        <line x1="4" x2="20" y1="18" y2="18"/>
    </svg>
);

const CloseIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 6L6 18M6 6l12 12"/>
    </svg>
);

const ChevronDown = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m6 9 6 6 6-6"/>
    </svg>
);

const LogoIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-full h-full" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
    </svg>
);

/* --- Main Navbar Component --- */
const Navbar = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isMobileDropdownOpen, setIsMobileDropdownOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    // Handle scroll effect for navbar glassmorphism
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Reset scroll on route change
    useEffect(() => {
        setIsMobileMenuOpen(false);
        setIsMobileDropdownOpen(false);
        window.scrollTo(0, 0);
    }, [location]);

    return (
        <nav 
            className={`fixed top-0 w-full z-50 transition-all duration-500 ease-in-out ${
                scrolled 
                    ? 'bg-white/90 backdrop-blur-md shadow-md py-2 border-b border-amber-100' 
                    : 'bg-white/95 shadow-sm py-4 border-b border-transparent'
            }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    
                    {/* Logo Area */}
                    <Link to="/" className="flex items-center gap-3 group">
                        <div className="relative flex items-center justify-center">
                            <div
                                className="
                                    relative 
                                    w-16 h-16 
                                    md:w-[72px] md:h-[72px]
                                    rounded-full 
                                    overflow-hidden 
                                    shadow-md 
                                    border-2 border-amber-200 
                                    bg-white
                                    transition-transform duration-300 
                                    group-hover:scale-105
                                "
                            >
                                <img
                                    src="/logo.png"
                                    alt="Shree Annapurna Brahmana Seva Samastha Logo"
                                    className="w-full h-full object-contain scale-200"
                                />
                            </div>
                        </div>

                        <div className="flex flex-col leading-tight">
                            <span className="
                                font-serif 
                                font-bold 
                                text-stone-800 
                                text-base 
                                md:text-xl 
                                group-hover:text-orange-700 
                                transition-colors
                            ">
                                Shree Annapurna
                            </span>
                            <span className="
                                font-serif 
                                text-[11px] 
                                md:text-sm 
                                tracking-widest 
                                uppercase 
                                text-amber-700/80
                            ">
                                Brahmana Seva Samstha
                            </span>
                        </div>
                    </Link>

                    {/* Desktop Navigation / Large Tablet View */}
                    {/* CHANGED: 'hidden lg:flex' -> Only shows on Large Screens (1024px+) */}
                    <div className="hidden lg:flex items-center space-x-8">
                        
                        <NavLink to="/">Home</NavLink>
                        <NavLink to="/about">About Us</NavLink>
                        
                        {/* Services Dropdown */}
                        <div className="relative group py-2">
                            <button className="flex items-center gap-1 text-stone-600 hover:text-orange-700 font-serif font-medium transition-colors duration-300 focus:outline-none">
                              <Link to="/services"> Our Services</Link> 
                                <span className="text-orange-500 group-hover:rotate-180 transition-transform duration-300">
                                    <ChevronDown />
                                </span>
                            </button>

                            {/* Animated Dropdown */}
                            <div className="absolute left-1/2 -translate-x-1/2 top-full pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 z-50">
                                <div className="w-80 bg-[#fffcf8] border border-amber-100 shadow-2xl rounded-xl overflow-hidden">
                                    {/* Decorative Header */}
                                    <div className="bg-gradient-to-r from-orange-50 to-amber-50 px-4 py-3 border-b border-amber-100">
                                        <h4 className="text-xs font-bold text-orange-800 tracking-widest uppercase">Pilgrimage & Poojas</h4>
                                    </div>
                                    
                                    {/* Links */}
                                    <div className="p-2">
                                        {[
  
  { name: 'Masikam', sub: 'Monthly Ancestral Ritual', slug: 'masikam' },
  { name: 'Abdikam', sub: 'Annual Shraddha Ceremony', slug: 'abdikam' },
  { name: 'Samvatsarikam', sub: 'Yearly Death Anniversary Ritual', slug: 'samvatsarikam' },
  { name: 'Mahalayam', sub: 'Pitru Paksha Shraddha Ritual', slug: 'mahalayam' },
                                        ].map((item, index) => (
                                            <Link 
                                                key={index}
                                                to={`/services/${item.slug}`}
                                                className="flex items-start gap-3 px-4 py-3 rounded-lg hover:bg-amber-100 group/item transition-colors duration-200"
                                            >
                                                <span className="text-amber-500 mt-0.5 text-lg group-hover/item:scale-110 transition-transform">❧</span>
                                                <div>
                                                    <span className="block text-sm font-serif font-semibold text-stone-700 group-hover/item:text-orange-800">{item.name}</span>
                                                    <span className="block text-[10px] text-stone-500 uppercase tracking-wider">{item.sub}</span>
                                                </div>
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                                {/* Dropdown Arrow */}
                                <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-[#fffcf8] border-t border-l border-amber-100 rotate-45"></div>
                            </div>
                        </div>

                        <NavLink to="/blog">Blog</NavLink>
                        <NavLink to="/gallery">Gallery</NavLink>

                        {/* CTA Button */}
                        <Link 
                            to="/contact" 
                            className="px-6 py-2.5 bg-gradient-to-r from-red-900 to-amber-700 text-white font-serif font-bold rounded-full shadow-lg hover:shadow-orange-300/50 transition-all duration-300 transform hover:-translate-y-0.5 hover:scale-105 border border-amber-400/30"
                        >
                            Contact Us
                        </Link>
                    </div>

                    {/* Mobile & Tablet View Toggle Button */}
                    {/* CHANGED: 'lg:hidden' -> Shows on Mobile AND Standard Tablets (<1024px) */}
                    <div className="lg:hidden flex items-center">
                        <button 
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
                            className="p-2 rounded-full text-stone-700 hover:bg-amber-50 hover:text-orange-700 transition-colors duration-200 focus:outline-none"
                            aria-label="Toggle Menu"
                        >
                            {isMobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Overlay (Used for Tablet as well) */}
            <div 
                className={`lg:hidden overflow-hidden bg-white/95 backdrop-blur-xl border-t border-amber-100 transition-all duration-500 ease-in-out ${
                    isMobileMenuOpen ? 'max-h-[80vh] opacity-100 shadow-2xl' : 'max-h-0 opacity-0'
                }`}
            >
                <div className="px-6 py-4 space-y-2">
                    
                    <MobileLink to="/">Home</MobileLink>
                    <MobileLink to="/about">About Us</MobileLink>

                    {/* Mobile Accordion */}
                    <div className="overflow-hidden rounded-lg border border-amber-100 bg-amber-50/50">
                        <button 
                            onClick={() => setIsMobileDropdownOpen(!isMobileDropdownOpen)}
                            className="w-full flex justify-between items-center px-4 py-3 text-stone-800 font-serif font-bold hover:bg-amber-50 transition-colors"
                        >
                            <span><Link to="/services">Our Services</Link></span>
                            <span className={`text-orange-600 transition-transform duration-300 ${isMobileDropdownOpen ? 'rotate-180' : ''}`}>
                                <ChevronDown />
                            </span>
                        </button>
                        <div 
                            className={`transition-all duration-300 ease-in-out space-y-1 overflow-hidden bg-white ${
                                isMobileDropdownOpen ? 'max-h-96 py-2' : 'max-h-0'
                            }`}
                        >
                            {[
  
  { name: 'Masikam', sub: 'Monthly Ancestral Ritual', slug: 'masikam' },
  { name: 'Abdikam', sub: 'Annual Shraddha Ceremony', slug: 'abdikam' },
  { name: 'Samvatsarikam', sub: 'Yearly Death Anniversary Ritual', slug: 'samvatsarikam' },
  { name: 'Mahalayam', sub: 'Pitru Paksha Shraddha Ritual', slug: 'mahalayam' }
]
.map((item) => (
                                <Link 
                                    key={item} 
                                    to={`/services/${item.slug}`}
                                    className="block px-8 py-2.5 text-stone-600 hover:text-orange-700 hover:bg-amber-50 border-l-2 border-transparent hover:border-orange-400 transition-all"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {item.name}
                                </Link>
                            ))}
                        </div>
                    </div>

                    <MobileLink to="/blog">Blog</MobileLink>
                    <MobileLink to="/gallery">Gallery</MobileLink>
                    
                    <div className="pt-4">
                        <Link 
                            to="/contact"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="block w-full text-center px-6 py-3 bg-gradient-to-r from-red-900 to-amber-700 text-white font-serif font-bold rounded-lg shadow-md"
                        >
                            Contact Us
                        </Link>
                    </div>

                </div>
            </div>
        </nav>
    );
};

/* --- Helper Components for Internal Use --- */

// Animated Desktop Link
const NavLink = ({ children, to }) => {
    return (
        <Link 
            to={to} 
            className="relative font-serif font-medium text-stone-600 hover:text-orange-700 transition-colors duration-300 group py-2"
        >
            {children}
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-orange-500 transition-all duration-300 group-hover:w-full ease-out"></span>
        </Link>
    );
};

// Animated Mobile Link
const MobileLink = ({ children, to }) => {
    return (
        <Link 
            to={to} 
            onClick={() => {/* Optional: handle closing if parent not passing it */}}
            className="block px-4 py-3 text-stone-700 font-serif font-medium hover:bg-amber-50 hover:text-orange-700 rounded-lg transition-all duration-200 border-l-2 border-transparent hover:border-orange-400"
        >
            {children}
        </Link>
    );
};

export default Navbar;