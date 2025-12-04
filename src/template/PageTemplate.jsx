// components/TravelTemplate.jsx
"use client";

import { useState, useEffect, useRef } from 'react';
import Head from 'next/head';
import {
    Package, Search, Filter, Heart, Star, MapPin,
    Calendar, Clock, Users, ChevronDown, X, Check,
    ArrowRight, TrendingUp, Award, Grid, List,
    AlertCircle, RefreshCw, Bookmark, Share2,
    Plane, Hotel, Mountain, Umbrella, Building, Trees,
    Sparkles, Zap, Globe, Camera, Compass, ArrowUp,
    Menu, Facebook, Twitter, Instagram, Youtube, Mail,
    Phone, Send, Shield, DollarSign, Map, ChevronLeft,
    ChevronRight, Info, User, Lock, CreditCard, Wifi,
    Car, Coffee, Dumbbell, Baby, PawPrint, Smoking,
    SmokingOff, Wind, Sun, Cloud, CloudRain
} from 'lucide-react';

// Color palette matching your design
const COLORS = {
    primaryDark: '#1A3A36',
    primary: '#2A5A52',
    accentGold: '#D4AF37',
    accentLight: '#E6C875',
    backgroundCream: '#F8F5EC',
    textWhite: '#FFFFFF',
    textDark: '#222222',
    textMuted: '#666666',
    lightAccent: '#F0EAD6',
    gradientStart: '#2A5A52',
    gradientEnd: '#1A3A36',
    shadow: 'rgba(0, 0, 0, 0.1)',
    success: '#28a745',
    danger: '#dc3545',
    warning: '#ffc107',
    info: '#17a2b8'
};

const TravelTemplate = ({ travelData }) => {
    const [mounted, setMounted] = useState(false);
    const [visibleSections, setVisibleSections] = useState({});
    const sectionRefs = useRef([]);

    // State for packages data
    const [packages, setPackages] = useState([]);
    const [destinations, setDestinations] = useState([]);
    const [activities, setActivities] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [featuredPackages, setFeaturedPackages] = useState([]);

    // State for UI interactions
    const [searchTerm, setSearchTerm] = useState('');
    const [showFilters, setShowFilters] = useState(false);
    const [priceRange, setPriceRange] = useState([0, 5000]);
    const [duration, setDuration] = useState('any');
    const [destination, setDestination] = useState('any');
    const [activity, setActivity] = useState('any');
    const [viewMode, setViewMode] = useState('grid');
    const [sortBy, setSortBy] = useState('recommended');
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(9);
    const [selectedPackage, setSelectedPackage] = useState(null);
    const [showPackageDetails, setShowPackageDetails] = useState(false);
    const [wishlist, setWishlist] = useState([]);
    const [comparisonList, setComparisonList] = useState([]);
    const [showComparison, setShowComparison] = useState(false);
    const [activeTab, setActiveTab] = useState('all');
    const [showScrollTop, setShowScrollTop] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [newsletterEmail, setNewsletterEmail] = useState('');
    const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);
    const [showMobileFilters, setShowMobileFilters] = useState(false);

    // Refs for animations
    const heroRef = useRef(null);
    const packagesRef = useRef(null);
    const statsRef = useRef(null);

    // State for filters
    const [filters, setFilters] = useState({
        priceRange: [0, 5000],
        duration: 'any',
        destination: 'any',
        activity: 'any',
        rating: 0,
        startDate: null,
        endDate: null,
        groupSize: 'any',
        accommodation: 'any',
        transportation: 'any'
    });

    useEffect(() => {
        setMounted(true);

        // Set up intersection observer for scroll animations
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setVisibleSections((prev) => ({
                            ...prev,
                            [entry.target.dataset.section]: true
                        }));
                    }
                });
            },
            { threshold: 0.1 }
        );

        // Observe all sections
        sectionRefs.current.forEach((ref) => {
            if (ref) observer.observe(ref);
        });

        return () => {
            sectionRefs.current.forEach((ref) => {
                if (ref) observer.unobserve(ref);
            });
        };
    }, []);

    // Track scroll position for scroll-to-top button
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 300) {
                setShowScrollTop(true);
            } else {
                setShowScrollTop(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Initialize with fake data on component mount
    useEffect(() => {
        setTimeout(() => {
            const packagesData = travelData?.packages || [
                {
                    id: 1,
                    name: 'Bhutan Serenity Trek',
                    location: 'Paro, Bhutan',
                    price: 2999,
                    original_price: 3999,
                    discount: 25,
                    duration: '12 days / 11 nights',
                    rating: 4.9,
                    reviews: 127,
                    image: 'https://picsum.photos/seed/bhutan/400/300.jpg',
                    description: 'Experience the mystical beauty of Bhutan with ancient monasteries and breathtaking landscapes.',
                    inclusions: ['Hotel accommodation', 'Daily breakfast', 'Airport transfers', 'Guided tours', 'Cultural experiences'],
                    availability: 'March - May, September - November',
                    difficulty: 'Moderate',
                    destination_type: 'mountain',
                    group_size: '6-12 people',
                    featured: true,
                    trending: true,
                    tags: ['Adventure', 'Cultural', 'Mountain'],
                    highlights: ['Tiger\'s Nest Monastery', 'Traditional festivals', 'Local cuisine experience'],
                    accommodation: '3-star hotels',
                    transportation: 'Private vehicle',
                    meals: 'Breakfast included',
                    guide: 'English-speaking guide',
                    insurance: 'Travel insurance included',
                    itinerary: [
                        {
                            title: 'Arrival in Paro',
                            description: 'Arrive at Paro International Airport, check into your hotel, and enjoy a traditional Bhutanese dinner.'
                        },
                        {
                            title: 'Paro Valley Exploration',
                            description: 'Explore the Paro Valley, visit the National Museum, and walk across the historic Paro Bridge.'
                        },
                        {
                            title: 'Tiger\'s Nest Hike',
                            description: 'Hike to the iconic Tiger\'s Nest Monastery, perched on a cliffside at 3,120 meters.'
                        }
                    ]
                },
                {
                    id: 2,
                    name: 'Coastal Discovery',
                    location: 'Maldives',
                    price: 3499,
                    original_price: 4299,
                    discount: 19,
                    duration: '7 days / 6 nights',
                    rating: 4.8,
                    reviews: 98,
                    image: 'https://picsum.photos/seed/maldives/400/300.jpg',
                    description: 'Explore pristine coastlines and hidden beaches with our expert guides in the Maldives.',
                    inclusions: ['Resort accommodation', 'All meals', 'Snorkeling equipment', 'Boat trips', 'Island hopping'],
                    availability: 'November - April',
                    difficulty: 'Easy',
                    destination_type: 'beach',
                    group_size: '2-8 people',
                    featured: true,
                    tags: ['Beach', 'Relaxation', 'Water Sports'],
                    highlights: ['Overwater villa', 'Dolphin watching', 'Sunset fishing'],
                    accommodation: '5-star resort',
                    transportation: 'Speedboat transfers',
                    meals: 'All-inclusive',
                    guide: 'Resort concierge',
                    insurance: 'Travel insurance included',
                    itinerary: [
                        {
                            title: 'Arrival in Male',
                            description: 'Arrive at Male International Airport, transfer to your resort by speedboat, and check in.'
                        },
                        {
                            title: 'Island Exploration',
                            description: 'Explore nearby islands, enjoy snorkeling in the crystal clear waters, and relax on pristine beaches.'
                        },
                        {
                            title: 'Water Sports',
                            description: 'Try various water sports like jet skiing, parasailing, and scuba diving.'
                        }
                    ]
                }
            ];

            setPackages(packagesData);
            setFeaturedPackages(packagesData.filter(pkg => pkg.featured));

            setDestinations(travelData?.destinations || [
                { id: 1, name: 'Bhutan', country: 'Bhutan' },
                { id: 2, name: 'Maldives', country: 'Maldives' },
                { id: 3, name: 'Puerto Rico', country: 'Puerto Rico' },
                { id: 4, name: 'Greece', country: 'Greece' }
            ]);

            setActivities(travelData?.activities || [
                { id: 1, name: 'Trekking' },
                { id: 2, name: 'Cultural Tours' },
                { id: 3, name: 'Beach Activities' },
                { id: 4, name: 'Wildlife Safari' }
            ]);

            setLoading(false);
        }, 1000);
    }, [travelData]);

    // Add/remove package from wishlist
    const toggleWishlist = (packageId) => {
        if (wishlist.includes(packageId)) {
            setWishlist(wishlist.filter(id => id !== packageId));
        } else {
            setWishlist([...wishlist, packageId]);
        }
    };

    // Add/remove package from comparison list
    const toggleComparison = (packageId) => {
        if (comparisonList.includes(packageId)) {
            setComparisonList(comparisonList.filter(id => id !== packageId));
        } else {
            if (comparisonList.length >= 3) {
                alert('You can compare up to 3 packages at a time');
                return;
            }
            setComparisonList([...comparisonList, packageId]);
        }
    };

    // Filter packages based on search and filters
    const filteredPackages = packages.filter(pkg => {
        let result = true;

        if (activeTab === 'featured') {
            result = result && pkg.featured;
        } else if (activeTab === 'trending') {
            result = result && pkg.trending;
        }

        if (searchTerm) {
            result = result && (
                pkg.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                pkg.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
                pkg.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                (pkg.tags && pkg.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase())))
            );
        }

        result = result && (
            pkg.price >= filters.priceRange[0] && pkg.price <= filters.priceRange[1]
        );

        if (filters.duration !== 'any') {
            const [min, max] = filters.duration.split('-').map(d => parseInt(d));
            const days = parseInt(pkg.duration.split(' ')[0]);
            result = result && (max ? days >= min && days <= max : days >= min);
        }

        if (filters.destination !== 'any') {
            result = result && (
                pkg.location.includes(destinations.find(d => d.id === parseInt(filters.destination))?.name || '')
            );
        }

        if (filters.rating > 0) {
            result = result && pkg.rating >= filters.rating;
        }

        return result;
    }).sort((a, b) => {
        switch (sortBy) {
            case 'price-low':
                return a.price - b.price;
            case 'price-high':
                return b.price - a.price;
            case 'rating':
                return b.rating - a.rating;
            case 'duration':
                const aDays = parseInt(a.duration.split(' ')[0]);
                const bDays = parseInt(b.duration.split(' ')[0]);
                return aDays - bDays;
            case 'recommended':
            default:
                return 0;
        }
    });

    // Pagination
    const totalPages = Math.ceil(filteredPackages.length / itemsPerPage);
    const paginatedPackages = filteredPackages.slice(
        (currentPage - 1) * itemsPerPage,
        (currentPage - 1) * itemsPerPage + itemsPerPage
    );

    // Get destination icon based on destination type
    const getDestinationIcon = (destinationType) => {
        switch (destinationType) {
            case 'beach': return <Umbrella className="h-5 w-5" />;
            case 'mountain': return <Mountain className="h-5 w-5" />;
            case 'city': return <Building className="h-5 w-5" />;
            case 'nature': return <Trees className="h-5 w-5" />;
            default: return <MapPin className="h-5 w-5" />;
        }
    };

    // Format price with currency
    const formatPrice = (price) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0
        }).format(price);
    };

    // Handle package details view
    const viewPackageDetails = (pkg) => {
        setSelectedPackage(pkg);
        setShowPackageDetails(true);
    };

    // Handle page change
    const handlePageChange = (page) => {
        setCurrentPage(page);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // Scroll to top
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // Handle newsletter subscription
    const handleNewsletterSubmit = (e) => {
        e.preventDefault();
        if (newsletterEmail) {
            setNewsletterSubscribed(true);
            setTimeout(() => {
                setNewsletterSubscribed(false);
                setNewsletterEmail('');
            }, 3000);
        }
    };

    // Render different section types based on data
    const renderSection = (section, index) => {
        const isVisible = visibleSections[`section-${index}`];
        const sectionKey = `section-${index}`;

        switch (section.type) {
            case 'hero':
                return (
                    <section
                        key={index}
                        className="relative pt-40 pb-20 px-6 overflow-hidden"
                        ref={(el) => (sectionRefs.current[index] = el)}
                        data-section={sectionKey}
                        style={{
                            background: `linear-gradient(135deg, rgba(26, 58, 54, 0.9), rgba(42, 90, 82, 0.8)), url("${section.data.backgroundImage}")`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center'
                        }}
                    >
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-20"></div>
                        <div className="container mx-auto text-center relative z-10">
                            <h1 className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-white transition-all duration-1000 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                                style={{
                                    fontFamily: 'Playfair Display, serif',
                                    textShadow: '0 2px 10px rgba(0,0,0,0.2)'
                                }}
                            >
                                {section.data.title}
                            </h1>
                            <p className={`text-lg sm:text-xl md:text-2xl mb-10 max-w-3xl mx-auto text-white transition-all duration-1000 delay-300 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                                style={{
                                    fontFamily: 'Inter, sans-serif',
                                    textShadow: '0 1px 5px rgba(0,0,0,0.2)'
                                }}
                            >
                                {section.data.subtitle}
                            </p>

                            {/* Glass Morphism Search Bar */}
                            <div className={`max-w-3xl mx-auto mb-8 transition-all duration-1000 delay-500 transform ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
                                <div className="relative rounded-2xl overflow-hidden shadow-2xl" style={{
                                    background: 'rgba(255, 255, 255, 0.15)',
                                    backdropFilter: 'blur(10px)',
                                    border: '1px solid rgba(255, 255, 255, 0.2)'
                                }}>
                                    <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                                        <Search className="h-5 w-5 text-white opacity-80" />
                                    </div>
                                    <input
                                        type="text"
                                        placeholder={section.data.searchPlaceholder}
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        className="w-full pl-12 pr-20 py-4 text-white placeholder-white placeholder-opacity-70 bg-transparent focus:outline-none"
                                    />
                                    <button className="absolute inset-y-0 right-0 px-6 py-2 m-1 rounded-full font-medium transition transform hover:scale-105" style={{
                                        background: 'rgba(255, 255, 255, 0.25)',
                                        backdropFilter: 'blur(5px)',
                                        border: '1px solid rgba(255, 255, 255, 0.3)'
                                    }}>
                                        Search
                                    </button>
                                </div>
                            </div>

                            {/* Glass Morphism Quick Categories */}
                            <div className={`flex flex-wrap justify-center gap-3 transition-all duration-1000 delay-700 transform ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
                                {section.data.categories.map(category => (
                                    <button
                                        key={category.name}
                                        className="px-4 sm:px-5 py-3 rounded-full text-sm font-medium transition flex items-center space-x-2 hover:shadow-lg transform hover:-translate-y-1"
                                        style={{
                                            background: 'rgba(255, 255, 255, 0.15)',
                                            backdropFilter: 'blur(10px)',
                                            border: '1px solid rgba(255, 255, 255, 0.2)',
                                            color: 'white'
                                        }}
                                    >
                                        {category.icon}
                                        <span>{category.name}</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Decorative Elements */}
                        <div className="absolute bottom-0 left-0 w-full">
                            <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill={COLORS.backgroundCream} />
                            </svg>
                        </div>
                    </section>
                );

            case 'stats':
                return (
                    <section
                        key={index}
                        className="py-12 px-6"
                        ref={(el) => (sectionRefs.current[index] = el)}
                        data-section={sectionKey}
                        style={{ backgroundColor: COLORS.backgroundCream }}
                    >
                        <div className="container mx-auto">
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                                {section.data.stats.map((stat, statIndex) => (
                                    <div key={statIndex} className={`group transform transition-all duration-700 delay-${statIndex * 100} transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                                        <div className="rounded-2xl p-6 shadow-lg transition-all duration-300 hover:shadow-xl" style={{
                                            background: 'rgba(255, 255, 255, 0.7)',
                                            backdropFilter: 'blur(10px)',
                                            border: '1px solid rgba(255, 255, 255, 0.5)'
                                        }}>
                                            <div className="text-3xl md:text-4xl font-bold mb-2 transition-transform group-hover:scale-110" style={{ color: COLORS.primaryDark }}>{stat.value}</div>
                                            <div className="text-sm md:text-base" style={{ color: COLORS.textMuted }}>{stat.label}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>
                );

            case 'packages':
                return (
                    <section
                        key={index}
                        ref={(el) => (sectionRefs.current[index] = el)}
                        data-section={sectionKey}
                        className="container mx-auto px-4 py-12"
                    >
                        <div className={`text-center mb-12 transition-all duration-1000 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4" style={{
                                color: COLORS.primaryDark,
                                fontFamily: 'Playfair Display, serif'
                            }}>
                                {section.data.title}
                            </h2>
                            <p className="text-lg max-w-2xl mx-auto" style={{ color: COLORS.textMuted }}>
                                {section.data.subtitle}
                            </p>
                        </div>

                        {loading ? (
                            <div className="flex justify-center items-center py-12">
                                <RefreshCw className="h-8 w-8 animate-spin mr-2" style={{ color: COLORS.accentGold }} />
                                <span style={{ color: COLORS.textMuted }}>Loading journeys...</span>
                            </div>
                        ) : error ? (
                            <div className="rounded-lg p-4 mb-6 flex items-center" style={{ backgroundColor: 'rgba(220, 53, 69, 0.1)' }}>
                                <AlertCircle className="h-5 w-5 text-red-500 mr-2" />
                                <span className="text-red-700">{error}</span>
                                <button
                                    onClick={() => window.location.reload()}
                                    className="ml-auto transition font-medium"
                                    style={{ color: COLORS.primaryDark }}
                                >
                                    Try Again
                                </button>
                            </div>
                        ) : filteredPackages.length === 0 ? (
                            <div className="text-center py-12">
                                <div className="rounded-full p-6 inline-flex mb-4" style={{ backgroundColor: 'rgba(0, 0, 0, 0.05)' }}>
                                    <Search className="h-10 w-10" style={{ color: COLORS.textMuted }} />
                                </div>
                                <h3 className="text-xl font-semibold mb-2" style={{ color: COLORS.textDark }}>No journeys found</h3>
                                <p className="mb-6" style={{ color: COLORS.textMuted }}>Try adjusting your search or filters to find what you're looking for.</p>
                                <button
                                    onClick={() => {
                                        setSearchTerm('');
                                        setFilters({
                                            priceRange: [0, 5000],
                                            duration: 'any',
                                            destination: 'any',
                                            activity: 'any',
                                            rating: 0,
                                            startDate: null,
                                            endDate: null,
                                            groupSize: 'any',
                                            accommodation: 'any',
                                            transportation: 'any'
                                        });
                                    }}
                                    className="px-6 py-3 rounded-lg font-medium transition hover:shadow-lg transform hover:-translate-y-1"
                                    style={{ backgroundColor: COLORS.accentGold, color: COLORS.textDark }}
                                >
                                    Clear Filters
                                </button>
                            </div>
                        ) : (
                            <>
                                {viewMode === 'grid' ? (
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                                        {paginatedPackages.map((pkg, pkgIndex) => (
                                            <div key={pkg.id} className={`group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                                                style={{
                                                    background: 'rgba(255, 255, 255, 0.7)',
                                                    backdropFilter: 'blur(10px)',
                                                    border: '1px solid rgba(255, 255, 255, 0.5)',
                                                    transitionDelay: `${pkgIndex * 100}ms`
                                                }}
                                            >
                                                <div className="relative h-64 overflow-hidden">
                                                    <img src={pkg.image} alt={pkg.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                                                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>

                                                    {pkg.discount > 0 && (
                                                        <div className="absolute top-4 left-4 text-white px-3 py-1 rounded-md text-sm font-semibold shadow-lg animate-pulse" style={{ backgroundColor: COLORS.danger }}>
                                                            {pkg.discount}% OFF
                                                        </div>
                                                    )}

                                                    {pkg.featured && (
                                                        <div className="absolute top-4 left-4 text-white px-3 py-1 rounded-md text-sm font-semibold shadow-lg flex items-center" style={{ backgroundColor: COLORS.accentGold }}>
                                                            <Sparkles className="h-4 w-4 mr-1" />
                                                            Featured
                                                        </div>
                                                    )}

                                                    {pkg.trending && (
                                                        <div className="absolute top-4 right-4 text-white px-3 py-1 rounded-md text-sm font-semibold shadow-lg flex items-center" style={{ backgroundColor: COLORS.warning }}>
                                                            <TrendingUp className="h-4 w-4 mr-1" />
                                                            Trending
                                                        </div>
                                                    )}

                                                    <div className="absolute bottom-4 left-4 right-4 flex justify-between">
                                                        <div className="flex items-center">
                                                            {[...Array(5)].map((_, i) => (
                                                                <Star key={i} className={`h-4 w-4 ${i < Math.floor(pkg.rating) ? 'text-yellow-400 fill-current' : 'text-white'}`} />
                                                            ))}
                                                            <span className="text-white ml-1 text-sm">{pkg.rating}</span>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="p-6">
                                                    <div className="flex items-center justify-between mb-2">
                                                        <h3 className="text-xl font-semibold" style={{ color: COLORS.primaryDark }}>{pkg.name}</h3>
                                                    </div>

                                                    <p className="text-sm flex items-center mb-3" style={{ color: COLORS.textMuted }}>
                                                        {getDestinationIcon(pkg.destination_type)}
                                                        <MapPin className="h-3 w-3 mr-1 ml-1" />
                                                        {pkg.location}
                                                    </p>

                                                    <div className="flex items-center space-x-4 mb-4 text-sm" style={{ color: COLORS.textMuted }}>
                                                        <div className="flex items-center">
                                                            <Clock className="h-3 w-3 mr-1" />
                                                            {pkg.duration}
                                                        </div>
                                                        <div className="flex items-center">
                                                            <Users className="h-3 w-3 mr-1" />
                                                            {pkg.group_size}
                                                        </div>
                                                    </div>

                                                    <p className="text-sm mb-4 line-clamp-2" style={{ color: COLORS.textMuted }}>{pkg.description}</p>

                                                    {pkg.tags && (
                                                        <div className="flex flex-wrap gap-2 mb-4">
                                                            {pkg.tags.slice(0, 2).map((tag, tagIndex) => (
                                                                <span key={tagIndex} className="text-xs px-2 py-1 rounded-full" style={{ backgroundColor: COLORS.lightAccent, color: COLORS.textMuted }}>
                                                                    {tag}
                                                                </span>
                                                            ))}
                                                        </div>
                                                    )}

                                                    <div className="border-t pt-4 flex justify-between items-center" style={{ borderColor: 'rgba(0, 0, 0, 0.1)' }}>
                                                        <div>
                                                            {pkg.discount > 0 ? (
                                                                <>
                                                                    <span className="text-sm line-through" style={{ color: COLORS.textMuted }}>{formatPrice(pkg.original_price)}</span>
                                                                    <span className="text-xl font-bold ml-2" style={{ color: COLORS.primaryDark }}>{formatPrice(pkg.price)}</span>
                                                                </>
                                                            ) : (
                                                                <span className="text-xl font-bold" style={{ color: COLORS.primaryDark }}>{formatPrice(pkg.price)}</span>
                                                            )}
                                                            <span className="text-xs ml-1" style={{ color: COLORS.textMuted }}> per person</span>
                                                        </div>

                                                        <div className="flex space-x-2">
                                                            <button
                                                                onClick={() => toggleWishlist(pkg.id)}
                                                                className="p-2 rounded-full transition hover:bg-gray-100 transform hover:scale-110"
                                                                style={{ color: wishlist.includes(pkg.id) ? COLORS.danger : COLORS.textMuted }}
                                                            >
                                                                <Heart className={`h-4 w-4 ${wishlist.includes(pkg.id) ? 'fill-current' : ''}`} />
                                                            </button>
                                                            <button
                                                                onClick={() => toggleComparison(pkg.id)}
                                                                className="p-2 rounded-full transition hover:bg-gray-100 transform hover:scale-110"
                                                                style={{ color: comparisonList.includes(pkg.id) ? COLORS.accentGold : COLORS.textMuted }}
                                                            >
                                                                <Grid className="h-4 w-4" />
                                                            </button>
                                                            <button
                                                                onClick={() => viewPackageDetails(pkg)}
                                                                className="px-3 py-2 rounded-lg font-medium transition hover:shadow-md transform hover:scale-105"
                                                                style={{ backgroundColor: COLORS.accentGold, color: COLORS.textDark }}
                                                            >
                                                                View
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="space-y-6">
                                        {paginatedPackages.map((pkg, pkgIndex) => (
                                            <div key={pkg.id} className={`rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}
                                                style={{
                                                    background: 'rgba(255, 255, 255, 0.7)',
                                                    backdropFilter: 'blur(10px)',
                                                    border: '1px solid rgba(255, 255, 255, 0.5)',
                                                    transitionDelay: `${pkgIndex * 100}ms`
                                                }}
                                            >
                                                <div className="flex flex-col md:flex-row">
                                                    <div className="md:w-1/3 h-64 md:h-auto relative">
                                                        <img src={pkg.image} alt={pkg.name} className="w-full h-full object-cover" />
                                                        {pkg.discount > 0 && (
                                                            <div className="absolute top-4 left-4 text-white px-3 py-1 rounded-md text-sm font-semibold shadow-lg" style={{ backgroundColor: COLORS.danger }}>
                                                                {pkg.discount}% OFF
                                                            </div>
                                                        )}
                                                        {pkg.featured && (
                                                            <div className="absolute top-4 left-4 text-white px-3 py-1 rounded-md text-sm font-semibold shadow-lg flex items-center" style={{ backgroundColor: COLORS.accentGold }}>
                                                                <Sparkles className="h-4 w-4 mr-1" />
                                                                Featured
                                                            </div>
                                                        )}
                                                    </div>
                                                    <div className="md:w-2/3 p-6">
                                                        <div className="flex justify-between items-start mb-2">
                                                            <div>
                                                                <h3 className="text-2xl font-semibold" style={{ color: COLORS.primaryDark }}>{pkg.name}</h3>
                                                                <p className="text-sm flex items-center mt-1" style={{ color: COLORS.textMuted }}>
                                                                    {getDestinationIcon(pkg.destination_type)}
                                                                    <MapPin className="h-4 w-4 mr-1 ml-1" />
                                                                    {pkg.location}
                                                                </p>
                                                            </div>
                                                            <div className="flex items-center">
                                                                {[...Array(5)].map((_, i) => (
                                                                    <Star key={i} className={`h-4 w-4 ${i < Math.floor(pkg.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
                                                                ))}
                                                                <span className="text-sm ml-1" style={{ color: COLORS.textMuted }}>{pkg.rating}</span>
                                                            </div>
                                                        </div>

                                                        <div className="flex flex-wrap gap-4 mb-3 text-sm" style={{ color: COLORS.textMuted }}>
                                                            <div className="flex items-center">
                                                                <Clock className="h-4 w-4 mr-1" />
                                                                {pkg.duration}
                                                            </div>
                                                            <div className="flex items-center">
                                                                <Users className="h-4 w-4 mr-1" />
                                                                {pkg.group_size}
                                                            </div>
                                                            <div className="flex items-center">
                                                                <Calendar className="h-4 w-4 mr-1" />
                                                                Available: {pkg.availability}
                                                            </div>
                                                        </div>

                                                        <p className="mb-4" style={{ color: COLORS.textMuted }}>{pkg.description}</p>

                                                        {pkg.tags && (
                                                            <div className="flex flex-wrap gap-2 mb-4">
                                                                {pkg.tags.map((tag, tagIndex) => (
                                                                    <span key={tagIndex} className="text-xs px-2 py-1 rounded-full" style={{ backgroundColor: COLORS.lightAccent, color: COLORS.textMuted }}>
                                                                        {tag}
                                                                    </span>
                                                                ))}
                                                            </div>
                                                        )}

                                                        <div className="mb-4">
                                                            <h4 className="text-sm font-semibold mb-2" style={{ color: COLORS.textDark }}>Journey Includes:</h4>
                                                            <div className="flex flex-wrap gap-2">
                                                                {pkg.inclusions.slice(0, 3).map((item, itemIndex) => (
                                                                    <span key={itemIndex} className="text-xs px-2 py-1 rounded" style={{ backgroundColor: 'rgba(0, 0, 0, 0.05)', color: COLORS.textMuted }}>
                                                                        {item}
                                                                    </span>
                                                                ))}
                                                                {pkg.inclusions.length > 3 && (
                                                                    <span className="text-xs px-2 py-1 rounded" style={{ backgroundColor: 'rgba(0, 0, 0, 0.05)', color: COLORS.textMuted }}>
                                                                        +{pkg.inclusions.length - 3} more
                                                                    </span>
                                                                )}
                                                            </div>
                                                        </div>

                                                        <div className="flex justify-between items-center">
                                                            <div>
                                                                {pkg.discount > 0 ? (
                                                                    <>
                                                                        <span className="text-lg line-through" style={{ color: COLORS.textMuted }}>{formatPrice(pkg.original_price)}</span>
                                                                        <span className="text-2xl font-bold ml-2" style={{ color: COLORS.primaryDark }}>{formatPrice(pkg.price)}</span>
                                                                    </>
                                                                ) : (
                                                                    <span className="text-2xl font-bold" style={{ color: COLORS.primaryDark }}>{formatPrice(pkg.price)}</span>
                                                                )}
                                                                <span className="text-sm ml-1" style={{ color: COLORS.textMuted }}> per person</span>
                                                            </div>

                                                            <div className="flex space-x-2">
                                                                <button
                                                                    onClick={() => toggleWishlist(pkg.id)}
                                                                    className="p-2 rounded-lg transition transform hover:scale-110"
                                                                    style={{
                                                                        background: 'rgba(255, 255, 255, 0.5)',
                                                                        border: '1px solid rgba(255, 255, 255, 0.3)',
                                                                        color: wishlist.includes(pkg.id) ? COLORS.danger : COLORS.textMuted
                                                                    }}
                                                                >
                                                                    <Heart className={`h-4 w-4 ${wishlist.includes(pkg.id) ? 'fill-current' : ''}`} />
                                                                </button>
                                                                <button
                                                                    onClick={() => toggleComparison(pkg.id)}
                                                                    className="p-2 rounded-lg transition transform hover:scale-110"
                                                                    style={{
                                                                        background: 'rgba(255, 255, 255, 0.5)',
                                                                        border: '1px solid rgba(255, 255, 255, 0.3)',
                                                                        color: comparisonList.includes(pkg.id) ? COLORS.accentGold : COLORS.textMuted
                                                                    }}
                                                                >
                                                                    <Grid className="h-4 w-4" />
                                                                </button>
                                                                <button
                                                                    onClick={() => viewPackageDetails(pkg)}
                                                                    className="px-4 py-2 rounded-lg font-medium transition hover:shadow-md transform hover:scale-105"
                                                                    style={{ backgroundColor: COLORS.accentGold, color: COLORS.textDark }}
                                                                >
                                                                    View Details
                                                                </button>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {/* Enhanced Pagination */}
                                {totalPages > 1 && (
                                    <div className="mt-12 flex justify-center">
                                        <div className="flex items-center space-x-2">
                                            <button
                                                onClick={() => handlePageChange(currentPage - 1)}
                                                disabled={currentPage === 1}
                                                className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition transform hover:scale-110"
                                                style={{
                                                    background: 'rgba(255, 255, 255, 0.7)',
                                                    backdropFilter: 'blur(10px)',
                                                    border: '1px solid rgba(255, 255, 255, 0.5)',
                                                    color: COLORS.textMuted
                                                }}
                                            >
                                                <ChevronLeft className="h-5 w-5" />
                                            </button>

                                            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                                                <button
                                                    key={page}
                                                    onClick={() => handlePageChange(page)}
                                                    className="px-3 py-1 rounded-lg font-medium transition transform hover:scale-110"
                                                    style={{
                                                        backgroundColor: currentPage === page ? COLORS.primary : 'rgba(255, 255, 255, 0.7)',
                                                        backdropFilter: 'blur(10px)',
                                                        border: '1px solid rgba(255, 255, 255, 0.5)',
                                                        color: currentPage === page ? 'white' : COLORS.textMuted
                                                    }}
                                                >
                                                    {page}
                                                </button>
                                            ))}

                                            <button
                                                onClick={() => handlePageChange(currentPage + 1)}
                                                disabled={currentPage === totalPages}
                                                className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition transform hover:scale-110"
                                                style={{
                                                    background: 'rgba(255, 255, 255, 0.7)',
                                                    backdropFilter: 'blur(10px)',
                                                    border: '1px solid rgba(255, 255, 255, 0.5)',
                                                    color: COLORS.textMuted
                                                }}
                                            >
                                                <ChevronRight className="h-5 w-5" />
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </>
                        )}
                    </section>
                );

            case 'testimonials':
                return (
                    <section
                        key={index}
                        className="py-16 px-6"
                        ref={(el) => (sectionRefs.current[index] = el)}
                        data-section={sectionKey}
                        style={{ backgroundColor: COLORS.lightAccent }}
                    >
                        <div className="container mx-auto">
                            <div className={`text-center mb-12 transition-all duration-1000 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                                <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{
                                    color: COLORS.primaryDark,
                                    fontFamily: 'Playfair Display, serif'
                                }}>
                                    {section.data.title}
                                </h2>
                                <p className="text-lg max-w-2xl mx-auto" style={{ color: COLORS.textMuted }}>
                                    {section.data.subtitle}
                                </p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                {section.data.testimonials.map((testimonial, testimonialIndex) => (
                                    <div key={testimonialIndex} className={`rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                                        style={{
                                            background: 'rgba(255, 255, 255, 0.7)',
                                            backdropFilter: 'blur(10px)',
                                            border: '1px solid rgba(255, 255, 255, 0.5)',
                                            transitionDelay: `${testimonialIndex * 150}ms`
                                        }}
                                    >
                                        <div className="flex items-center mb-4">
                                            <img src={testimonial.avatar} alt={testimonial.name} className="w-12 h-12 rounded-full mr-4" />
                                            <div>
                                                <h4 className="font-semibold" style={{ color: COLORS.primaryDark }}>{testimonial.name}</h4>
                                                <p className="text-sm" style={{ color: COLORS.textMuted }}>{testimonial.location}</p>
                                            </div>
                                        </div>
                                        <div className="flex mb-4">
                                            {[...Array(5)].map((_, i) => (
                                                <Star key={i} className={`h-4 w-4 ${i < testimonial.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
                                            ))}
                                        </div>
                                        <p style={{ color: COLORS.textMuted }}>"{testimonial.comment}"</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>
                );

            case 'cta':
                return (
                    <section
                        key={index}
                        className="py-16 px-6"
                        ref={(el) => (sectionRefs.current[index] = el)}
                        data-section={sectionKey}
                        style={{
                            background: `linear-gradient(135deg, rgba(26, 58, 54, 0.9), rgba(42, 90, 82, 0.8)), url("${section.data.backgroundImage}")`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center'
                        }}
                    >
                        <div className={`container mx-auto text-center transition-all duration-1000 transform ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
                            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white" style={{
                                fontFamily: 'Playfair Display, serif',
                                textShadow: '0 2px 10px rgba(0,0,0,0.2)'
                            }}>
                                {section.data.title}
                            </h2>
                            <p className="text-xl mb-8 max-w-2xl mx-auto text-white" style={{
                                textShadow: '0 1px 5px rgba(0,0,0,0.2)'
                            }}>
                                {section.data.subtitle}
                            </p>
                            <div className="max-w-md mx-auto">
                                <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-4">
                                    <input
                                        type="email"
                                        placeholder="Enter your email address"
                                        value={newsletterEmail}
                                        onChange={(e) => setNewsletterEmail(e.target.value)}
                                        className="flex-1 px-4 py-3 rounded-lg focus:outline-none"
                                        style={{
                                            background: 'rgba(255, 255, 255, 0.15)',
                                            backdropFilter: 'blur(10px)',
                                            border: '1px solid rgba(255, 255, 255, 0.2)',
                                            color: 'white'
                                        }}
                                        required
                                    />
                                    <button
                                        type="submit"
                                        className="px-6 py-3 rounded-lg font-medium transition hover:shadow-lg transform hover:-translate-y-1"
                                        style={{
                                            background: 'rgba(255, 255, 255, 0.25)',
                                            backdropFilter: 'blur(5px)',
                                            border: '1px solid rgba(255, 255, 255, 0.3)',
                                            color: 'white'
                                        }}
                                    >
                                        Subscribe
                                    </button>
                                </form>
                                {newsletterSubscribed && (
                                    <p className="mt-4 text-green-400">Thank you for subscribing!</p>
                                )}
                            </div>
                        </div>
                    </section>
                );

            case 'filters':
                return (
                    <section
                        key={index}
                        className="shadow-sm"
                        ref={(el) => (sectionRefs.current[index] = el)}
                        data-section={sectionKey}
                        style={{ backgroundColor: COLORS.lightAccent }}
                    >
                        <div className="container mx-auto px-4 py-4">
                            <div className={`flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 transition-all duration-1000 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                                <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                                    <button
                                        onClick={() => {
                                            setShowFilters(!showFilters);
                                            setShowMobileFilters(!showMobileFilters);
                                        }}
                                        className="flex items-center justify-center sm:justify-start space-x-2 px-4 py-2 rounded-lg transition-all hover:shadow-md active:scale-95 transform"
                                        style={{
                                            background: 'rgba(255, 255, 255, 0.7)',
                                            backdropFilter: 'blur(10px)',
                                            border: '1px solid rgba(255, 255, 255, 0.5)',
                                            color: COLORS.textDark
                                        }}
                                    >
                                        <Filter className="h-4 w-4" />
                                        <span>Filters</span>
                                        {Object.values(filters).filter(v => v !== 'any' && v !== 0 && v !== null).length > 0 && (
                                            <span className="ml-1 px-2 py-0.5 text-xs rounded-full" style={{ backgroundColor: COLORS.accentGold, color: COLORS.textDark }}>
                                                {Object.values(filters).filter(v => v !== 'any' && v !== 0 && v !== null).length}
                                            </span>
                                        )}
                                    </button>

                                    <div className="flex items-center space-x-2">
                                        <span className="text-sm font-medium hidden sm:block" style={{ color: COLORS.textMuted }}>Sort by:</span>
                                        <div className="relative">
                                            <select
                                                value={sortBy}
                                                onChange={(e) => setSortBy(e.target.value)}
                                                className="appearance-none px-3 py-2 pr-8 border rounded-lg focus:outline-none focus:ring-2 focus:ring-opacity-50"
                                                style={{
                                                    background: 'rgba(255, 255, 255, 0.7)',
                                                    backdropFilter: 'blur(10px)',
                                                    border: '1px solid rgba(255, 255, 255, 0.5)',
                                                    focusRingColor: COLORS.accentGold
                                                }}
                                            >
                                                <option value="recommended">Recommended</option>
                                                <option value="price-low">Price: Low to High</option>
                                                <option value="price-high">Price: High to Low</option>
                                                <option value="rating">Rating</option>
                                                <option value="duration">Duration</option>
                                            </select>
                                            <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                                                <ChevronDown className="h-4 w-4" style={{ color: COLORS.textMuted }} />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-center space-x-2">
                                        <span className="text-sm font-medium hidden sm:block" style={{ color: COLORS.textMuted }}>View:</span>
                                        <div className="flex rounded-lg overflow-hidden" style={{
                                            background: 'rgba(255, 255, 255, 0.7)',
                                            backdropFilter: 'blur(10px)',
                                            border: '1px solid rgba(255, 255, 255, 0.5)'
                                        }}>
                                            <button
                                                onClick={() => setViewMode('grid')}
                                                className={`p-2 transition transform hover:scale-105 ${viewMode === 'grid' ? 'bg-opacity-20' : ''}`}
                                                style={{
                                                    backgroundColor: viewMode === 'grid' ? COLORS.primary : 'transparent',
                                                    color: viewMode === 'grid' ? 'white' : COLORS.textDark
                                                }}
                                            >
                                                <Grid className="h-4 w-4" />
                                            </button>
                                            <button
                                                onClick={() => setViewMode('list')}
                                                className={`p-2 transition transform hover:scale-105 ${viewMode === 'list' ? 'bg-opacity-20' : ''}`}
                                                style={{
                                                    backgroundColor: viewMode === 'list' ? COLORS.primary : 'transparent',
                                                    color: viewMode === 'list' ? 'white' : COLORS.textDark
                                                }}
                                            >
                                                <List className="h-4 w-4" />
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                <div className="text-sm font-medium flex items-center" style={{ color: COLORS.textDark }}>
                                    <span className="hidden sm:inline">{filteredPackages.length} journeys found</span>
                                    <span className="sm:hidden">{filteredPackages.length} results</span>
                                </div>
                            </div>

                            {/* Glass Morphism Filter Panel */}
                            {showFilters && (
                                <div className="mt-4 p-4 rounded-lg shadow-md" style={{
                                    background: 'rgba(255, 255, 255, 0.7)',
                                    backdropFilter: 'blur(10px)',
                                    border: '1px solid rgba(255, 255, 255, 0.5)'
                                }}>
                                    <div className="flex justify-between items-center mb-4">
                                        <h3 className="text-lg font-semibold" style={{ color: COLORS.primaryDark }}>Filter Your Journey</h3>
                                        <button
                                            onClick={() => {
                                                setShowFilters(false);
                                                setShowMobileFilters(false);
                                            }}
                                            className="p-1 rounded-full hover:bg-gray-100 transition"
                                            aria-label="Close filters"
                                        >
                                            <X className="h-5 w-5" style={{ color: COLORS.textMuted }} />
                                        </button>
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                                        <div className="space-y-2">
                                            <label className="flex items-center text-sm font-medium" style={{ color: COLORS.textDark }}>
                                                Price Range
                                                <span className="ml-2 text-xs font-normal" style={{ color: COLORS.textMuted }}>
                                                    Up to ${filters.priceRange[1]}
                                                </span>
                                            </label>
                                            <div className="relative">
                                                <input
                                                    type="range"
                                                    min="0"
                                                    max="5000"
                                                    value={filters.priceRange[1]}
                                                    onChange={(e) => setFilters({ ...filters, priceRange: [filters.priceRange[0], parseInt(e.target.value)] })}
                                                    className="w-full h-2 rounded-lg appearance-none cursor-pointer"
                                                    style={{
                                                        background: `linear-gradient(to right, ${COLORS.accentGold} 0%, ${COLORS.accentGold} ${filters.priceRange[1] / 50}%, #e2e8f0 ${filters.priceRange[1] / 50}%, #e2e8f0 100%)`,
                                                    }}
                                                />
                                                <div className="flex justify-between text-xs mt-1" style={{ color: COLORS.textMuted }}>
                                                    <span>$0</span>
                                                    <span>$5000</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="block text-sm font-medium" style={{ color: COLORS.textDark }}>Duration</label>
                                            <div className="relative">
                                                <select
                                                    value={filters.duration}
                                                    onChange={(e) => setFilters({ ...filters, duration: e.target.value })}
                                                    className="w-full px-3 py-2 pr-8 border rounded-lg focus:outline-none focus:ring-2 focus:ring-opacity-50 appearance-none"
                                                    style={{
                                                        background: 'rgba(255, 255, 255, 0.7)',
                                                        backdropFilter: 'blur(10px)',
                                                        border: '1px solid rgba(255, 255, 255, 0.5)',
                                                        focusRingColor: COLORS.accentGold
                                                    }}
                                                >
                                                    <option value="any">Any Duration</option>
                                                    <option value="1-3">1-3 Days</option>
                                                    <option value="4-6">4-6 Days</option>
                                                    <option value="7-10">7-10 Days</option>
                                                    <option value="11">11+ Days</option>
                                                </select>
                                                <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                                                    <ChevronDown className="h-4 w-4" style={{ color: COLORS.textMuted }} />
                                                </div>
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="block text-sm font-medium" style={{ color: COLORS.textDark }}>Destination</label>
                                            <div className="relative">
                                                <select
                                                    value={filters.destination}
                                                    onChange={(e) => setFilters({ ...filters, destination: e.target.value })}
                                                    className="w-full px-3 py-2 pr-8 border rounded-lg focus:outline-none focus:ring-2 focus:ring-opacity-50 appearance-none"
                                                    style={{
                                                        background: 'rgba(255, 255, 255, 0.7)',
                                                        backdropFilter: 'blur(10px)',
                                                        border: '1px solid rgba(255, 255, 255, 0.5)',
                                                        focusRingColor: COLORS.accentGold
                                                    }}
                                                >
                                                    <option value="any">Any Destination</option>
                                                    {destinations.map(dest => (
                                                        <option key={dest.id} value={dest.id}>{dest.name}</option>
                                                    ))}
                                                </select>
                                                <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                                                    <ChevronDown className="h-4 w-4" style={{ color: COLORS.textMuted }} />
                                                </div>
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="block text-sm font-medium" style={{ color: COLORS.textDark }}>Minimum Rating</label>
                                            <div className="flex items-center space-x-1">
                                                {[1, 2, 3, 4, 5].map(rating => (
                                                    <button
                                                        key={rating}
                                                        onClick={() => setFilters({ ...filters, rating })}
                                                        className={`p-1 transition transform hover:scale-110 ${rating <= filters.rating ? 'text-yellow-400' : 'text-gray-300 hover:text-yellow-200'}`}
                                                        aria-label={`Set minimum rating to ${rating} stars`}
                                                    >
                                                        <Star className="h-5 w-5 fill-current" />
                                                    </button>
                                                ))}
                                                <span className="ml-2 text-xs" style={{ color: COLORS.textMuted }}>
                                                    {filters.rating > 0 ? `${filters.rating}+ stars` : 'Any rating'}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="mt-6 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
                                        <div className="flex flex-wrap gap-2">
                                            {filters.duration !== 'any' && (
                                                <div className="flex items-center px-3 py-1 rounded-full text-xs" style={{ backgroundColor: COLORS.lightAccent, color: COLORS.textDark }}>
                                                    Duration: {filters.duration === '1-3' ? '1-3 Days' : filters.duration === '4-6' ? '4-6 Days' : filters.duration === '7-10' ? '7-10 Days' : '11+ Days'}
                                                    <button
                                                        onClick={() => setFilters({ ...filters, duration: 'any' })}
                                                        className="ml-1"
                                                        aria-label="Remove duration filter"
                                                    >
                                                        <X className="h-3 w-3" />
                                                    </button>
                                                </div>
                                            )}
                                            {filters.destination !== 'any' && (
                                                <div className="flex items-center px-3 py-1 rounded-full text-xs" style={{ backgroundColor: COLORS.lightAccent, color: COLORS.textDark }}>
                                                    Destination: {destinations.find(d => d.id === parseInt(filters.destination))?.name}
                                                    <button
                                                        onClick={() => setFilters({ ...filters, destination: 'any' })}
                                                        className="ml-1"
                                                        aria-label="Remove destination filter"
                                                    >
                                                        <X className="h-3 w-3" />
                                                    </button>
                                                </div>
                                            )}
                                            {filters.rating > 0 && (
                                                <div className="flex items-center px-3 py-1 rounded-full text-xs" style={{ backgroundColor: COLORS.lightAccent, color: COLORS.textDark }}>
                                                    Rating: {filters.rating}+ stars
                                                    <button
                                                        onClick={() => setFilters({ ...filters, rating: 0 })}
                                                        className="ml-1"
                                                        aria-label="Remove rating filter"
                                                    >
                                                        <X className="h-3 w-3" />
                                                    </button>
                                                </div>
                                            )}
                                        </div>

                                        <button
                                            onClick={() => setFilters({
                                                priceRange: [0, 5000],
                                                duration: 'any',
                                                destination: 'any',
                                                activity: 'any',
                                                rating: 0,
                                                startDate: null,
                                                endDate: null,
                                                groupSize: 'any',
                                                accommodation: 'any',
                                                transportation: 'any'
                                            })}
                                            className="text-sm font-medium transition px-4 py-2 rounded-lg hover:shadow-md active:scale-95 transform"
                                            style={{
                                                color: COLORS.primaryDark,
                                                background: 'rgba(255, 255, 255, 0.7)',
                                                backdropFilter: 'blur(10px)',
                                                border: '1px solid rgba(255, 255, 255, 0.5)'
                                            }}
                                        >
                                            Reset All Filters
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </section>
                );

            case 'tabs':
                return (
                    <section
                        key={index}
                        className="py-8 px-6"
                        ref={(el) => (sectionRefs.current[index] = el)}
                        data-section={sectionKey}
                        style={{ backgroundColor: COLORS.backgroundCream }}
                    >
                        <div className={`container mx-auto transition-all duration-1000 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                            <div className="flex justify-center mb-8">
                                <div className="inline-flex rounded-full shadow-lg p-1" style={{
                                    background: 'rgba(255, 255, 255, 0.7)',
                                    backdropFilter: 'blur(10px)',
                                    border: '1px solid rgba(255, 255, 255, 0.5)'
                                }}>
                                    {section.data.tabs.map(tab => (
                                        <button
                                            key={tab.id}
                                            onClick={() => setActiveTab(tab.id)}
                                            className={`px-4 sm:px-6 py-2 rounded-full font-medium transition transform hover:scale-105 ${activeTab === tab.id ? 'text-white' : ''}`}
                                            style={{
                                                backgroundColor: activeTab === tab.id ? COLORS.primary : 'transparent',
                                                color: activeTab === tab.id ? 'white' : COLORS.textDark
                                            }}
                                        >
                                            {tab.label}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>
                );

            case 'custom':
                // For custom sections, render the provided JSX with animation
                return (
                    <div
                        key={index}
                        className={`transition-all duration-1000 transform ${isVisible ? 'opacity-100' : 'opacity-0'
                            }`}
                        ref={(el) => (sectionRefs.current[index] = el)}
                        data-section={sectionKey}
                    >
                        {section.data}
                    </div>
                );

            default:
                return null;
        }
    };

    return (
        <div className="min-h-screen" style={{ backgroundColor: COLORS.backgroundCream }}>
            <Head>
                <title>{travelData?.seo?.title || 'Travel Experiences'}</title>
                <meta name="description" content={travelData?.seo?.description || 'Discover extraordinary journeys to the world\'s most remarkable destinations'} />
                <link rel="icon" href="/favicon.ico" />
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
                <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
            </Head>

            {travelData?.sections?.map((section, index) => renderSection(section, index))}

            {/* Glass Morphism Package Details Modal */}
            {showPackageDetails && selectedPackage && (
                <div className="fixed inset-0 bg-black bg-opacity-70 z-50 flex items-center justify-center p-4">
                    <div className="rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto" style={{
                        background: 'rgba(255, 255, 255, 0.9)',
                        backdropFilter: 'blur(20px)',
                        border: '1px solid rgba(255, 255, 255, 0.5)'
                    }}>
                        <div className="relative h-64 md:h-80">
                            <img src={selectedPackage.image} alt={selectedPackage.name} className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
                            <button
                                onClick={() => setShowPackageDetails(false)}
                                className="absolute top-4 right-4 p-2 rounded-full shadow-lg"
                                style={{
                                    background: 'rgba(255, 255, 255, 0.7)',
                                    backdropFilter: 'blur(10px)',
                                    border: '1px solid rgba(255, 255, 255, 0.5)'
                                }}
                            >
                                <X className="h-5 w-5" style={{ color: COLORS.textDark }} />
                            </button>
                            {selectedPackage.discount > 0 && (
                                <div className="absolute top-4 left-4 text-white px-3 py-1 rounded-md text-sm font-semibold shadow-lg" style={{ backgroundColor: COLORS.danger }}>
                                    {selectedPackage.discount}% OFF
                                </div>
                            )}
                        </div>
                        <div className="p-6">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h2 className="text-3xl font-bold mb-2" style={{
                                        color: COLORS.primaryDark,
                                        fontFamily: 'Playfair Display, serif'
                                    }}>
                                        {selectedPackage.name}
                                    </h2>
                                    <p className="flex items-center" style={{ color: COLORS.textMuted }}>
                                        {getDestinationIcon(selectedPackage.destination_type)}
                                        <MapPin className="h-4 w-4 mr-1 ml-1" />
                                        {selectedPackage.location}
                                    </p>
                                </div>
                                <div className="flex items-center">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className={`h-5 w-5 ${i < Math.floor(selectedPackage.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
                                    ))}
                                    <span className="ml-1" style={{ color: COLORS.textMuted }}>{selectedPackage.rating}</span>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                                {[
                                    { icon: <Clock className="h-6 w-6 mx-auto mb-1" style={{ color: COLORS.accentGold }} />, label: 'Duration', value: selectedPackage.duration },
                                    { icon: <Users className="h-6 w-6 mx-auto mb-1" style={{ color: COLORS.accentGold }} />, label: 'Group Size', value: selectedPackage.group_size },
                                    { icon: <Calendar className="h-6 w-6 mx-auto mb-1" style={{ color: COLORS.accentGold }} />, label: 'Availability', value: selectedPackage.availability },
                                    { icon: <Award className="h-6 w-6 mx-auto mb-1" style={{ color: COLORS.accentGold }} />, label: 'Difficulty', value: selectedPackage.difficulty }
                                ].map((item, index) => (
                                    <div key={index} className="text-center p-3 rounded-lg" style={{
                                        background: 'rgba(255, 255, 255, 0.7)',
                                        backdropFilter: 'blur(10px)',
                                        border: '1px solid rgba(255, 255, 255, 0.5)'
                                    }}>
                                        {item.icon}
                                        <p className="text-sm mb-1" style={{ color: COLORS.textMuted }}>{item.label}</p>
                                        <p className="font-semibold" style={{ color: COLORS.primaryDark }}>{item.value}</p>
                                    </div>
                                ))}
                            </div>

                            <div className="mb-6">
                                <h3 className="text-xl font-semibold mb-2" style={{ color: COLORS.primaryDark }}>Description</h3>
                                <p style={{ color: COLORS.textMuted }}>{selectedPackage.description}</p>
                            </div>

                            <div className="mb-6">
                                <h3 className="text-xl font-semibold mb-2" style={{ color: COLORS.primaryDark }}>Journey Includes</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                    {selectedPackage.inclusions.map((item, index) => (
                                        <div key={index} className="flex items-center">
                                            <Check className="h-4 w-4 mr-2" style={{ color: COLORS.success }} />
                                            <span style={{ color: COLORS.textMuted }}>{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="mb-6">
                                <h3 className="text-xl font-semibold mb-4" style={{ color: COLORS.primaryDark }}>Itinerary</h3>
                                <div className="space-y-4">
                                    {selectedPackage.itinerary.map((day, index) => (
                                        <div key={index} className="flex">
                                            <div className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center font-semibold mr-4" style={{ backgroundColor: COLORS.accentGold, color: COLORS.textDark }}>
                                                {index + 1}
                                            </div>
                                            <div>
                                                <h4 className="font-semibold" style={{ color: COLORS.primaryDark }}>Day {index + 1}: {day.title}</h4>
                                                <p style={{ color: COLORS.textMuted }}>{day.description}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="flex justify-between items-center pt-4 border-t" style={{ borderColor: 'rgba(0, 0, 0, 0.1)' }}>
                                <div>
                                    {selectedPackage.discount > 0 ? (
                                        <>
                                            <span className="text-lg line-through" style={{ color: COLORS.textMuted }}>{formatPrice(selectedPackage.original_price)}</span>
                                            <span className="text-3xl font-bold ml-2" style={{ color: COLORS.primaryDark }}>{formatPrice(selectedPackage.price)}</span>
                                        </>
                                    ) : (
                                        <span className="text-3xl font-bold" style={{ color: COLORS.primaryDark }}>{formatPrice(selectedPackage.price)}</span>
                                    )}
                                    <span className="ml-1" style={{ color: COLORS.textMuted }}> per person</span>
                                </div>
                                <div className="flex space-x-2">
                                    <button
                                        onClick={() => toggleWishlist(selectedPackage.id)}
                                        className="p-2 rounded-lg transition transform hover:scale-110"
                                        style={{
                                            background: 'rgba(255, 255, 255, 0.5)',
                                            border: '1px solid rgba(255, 255, 255, 0.3)',
                                            color: wishlist.includes(selectedPackage.id) ? COLORS.danger : COLORS.textMuted
                                        }}
                                    >
                                        <Heart className={`h-5 w-5 ${wishlist.includes(selectedPackage.id) ? 'fill-current' : ''}`} />
                                    </button>
                                    <button
                                        onClick={() => toggleComparison(selectedPackage.id)}
                                        className="p-2 rounded-lg transition transform hover:scale-110"
                                        style={{
                                            background: 'rgba(255, 255, 255, 0.5)',
                                            border: '1px solid rgba(255, 255, 255, 0.3)',
                                            color: comparisonList.includes(selectedPackage.id) ? COLORS.accentGold : COLORS.textMuted
                                        }}
                                    >
                                        <Grid className="h-5 w-5" />
                                    </button>
                                    <button className="px-6 py-3 rounded-lg font-medium transition hover:shadow-lg transform hover:-translate-y-1" style={{ backgroundColor: COLORS.accentGold, color: COLORS.textDark }}>
                                        Book Now
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Glass Morphism Package Comparison Modal */}
            {showComparison && (
                <div className="fixed inset-0 bg-black bg-opacity-70 z-50 flex items-center justify-center p-4">
                    <div className="rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-y-auto" style={{
                        background: 'rgba(255, 255, 255, 0.9)',
                        backdropFilter: 'blur(20px)',
                        border: '1px solid rgba(255, 255, 255, 0.5)'
                    }}>
                        <div className="p-6 border-b flex justify-between items-center" style={{ borderColor: 'rgba(0, 0, 0, 0.1)' }}>
                            <h2 className="text-2xl font-bold" style={{ color: COLORS.primaryDark }}>Compare Journeys</h2>
                            <button
                                onClick={() => setShowComparison(false)}
                                className="p-2 rounded-full hover:bg-gray-100"
                                style={{
                                    background: 'rgba(255, 255, 255, 0.5)',
                                    border: '1px solid rgba(255, 255, 255, 0.3)'
                                }}
                            >
                                <X className="h-5 w-5" style={{ color: COLORS.textDark }} />
                            </button>
                        </div>
                        <div className="p-6">
                            {comparisonList.length === 0 ? (
                                <div className="text-center py-8">
                                    <p className="mb-4" style={{ color: COLORS.textMuted }}>No journeys selected for comparison</p>
                                    <button
                                        onClick={() => setShowComparison(false)}
                                        className="px-4 py-2 rounded-lg font-medium transition hover:shadow-md"
                                        style={{ backgroundColor: COLORS.accentGold, color: COLORS.textDark }}
                                    >
                                        Close
                                    </button>
                                </div>
                            ) : (
                                <div className="overflow-x-auto">
                                    <table className="w-full">
                                        <thead>
                                            <tr>
                                                <th className="text-left p-2" style={{ color: COLORS.textDark }}>Features</th>
                                                {comparisonList.map(id => {
                                                    const pkg = packages.find(p => p.id === id);
                                                    return (
                                                        <th key={id} className="p-2">
                                                            <div className="flex flex-col items-center">
                                                                <img src={pkg.image} alt={pkg.name} className="w-24 h-24 object-cover rounded-lg mb-2" />
                                                                <h3 className="font-semibold text-center" style={{ color: COLORS.primaryDark }}>{pkg.name}</h3>
                                                                <div className="flex items-center mt-1">
                                                                    {[...Array(5)].map((_, i) => (
                                                                        <Star key={i} className={`h-4 w-4 ${i < Math.floor(pkg.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
                                                                    ))}
                                                                    <span className="text-sm ml-1" style={{ color: COLORS.textMuted }}>{pkg.rating}</span>
                                                                </div>
                                                                <button
                                                                    onClick={() => toggleComparison(id)}
                                                                    className="mt-2 text-red-500 hover:text-red-700"
                                                                >
                                                                    <X className="h-4 w-4" />
                                                                </button>
                                                            </div>
                                                        </th>
                                                    );
                                                })}
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr style={{ borderColor: 'rgba(0, 0, 0, 0.1)' }}>
                                                <td className="p-2 font-semibold" style={{ color: COLORS.textDark }}>Price</td>
                                                {comparisonList.map(id => {
                                                    const pkg = packages.find(p => p.id === id);
                                                    return (
                                                        <td key={id} className="p-2 text-center" style={{ color: COLORS.textDark }}>
                                                            {pkg.discount > 0 ? (
                                                                <>
                                                                    <span className="line-through">{formatPrice(pkg.original_price)}</span>
                                                                    <div className="text-xl font-bold" style={{ color: COLORS.primaryDark }}>{formatPrice(pkg.price)}</div>
                                                                </>
                                                            ) : (
                                                                <div className="text-xl font-bold" style={{ color: COLORS.primaryDark }}>{formatPrice(pkg.price)}</div>
                                                            )}
                                                        </td>
                                                    );
                                                })}
                                            </tr>
                                            <tr style={{ borderColor: 'rgba(0, 0, 0, 0.1)' }}>
                                                <td className="p-2 font-semibold" style={{ color: COLORS.textDark }}>Duration</td>
                                                {comparisonList.map(id => {
                                                    const pkg = packages.find(p => p.id === id);
                                                    return (
                                                        <td key={id} className="p-2 text-center" style={{ color: COLORS.textMuted }}>{pkg.duration}</td>
                                                    );
                                                })}
                                            </tr>
                                            <tr style={{ borderColor: 'rgba(0, 0, 0, 0.1)' }}>
                                                <td className="p-2 font-semibold" style={{ color: COLORS.textDark }}>Location</td>
                                                {comparisonList.map(id => {
                                                    const pkg = packages.find(p => p.id === id);
                                                    return (
                                                        <td key={id} className="p-2 text-center" style={{ color: COLORS.textMuted }}>{pkg.location}</td>
                                                    );
                                                })}
                                            </tr>
                                            <tr style={{ borderColor: 'rgba(0, 0, 0, 0.1)' }}>
                                                <td className="p-2 font-semibold" style={{ color: COLORS.textDark }}>Group Size</td>
                                                {comparisonList.map(id => {
                                                    const pkg = packages.find(p => p.id === id);
                                                    return (
                                                        <td key={id} className="p-2 text-center" style={{ color: COLORS.textMuted }}>{pkg.group_size}</td>
                                                    );
                                                })}
                                            </tr>
                                            <tr style={{ borderColor: 'rgba(0, 0, 0, 0.1)' }}>
                                                <td className="p-2 font-semibold" style={{ color: COLORS.textDark }}>Inclusions</td>
                                                {comparisonList.map(id => {
                                                    const pkg = packages.find(p => p.id === id);
                                                    return (
                                                        <td key={id} className="p-2">
                                                            <ul className="list-disc pl-5">
                                                                {pkg.inclusions.map((item, index) => (
                                                                    <li key={index} className="text-sm" style={{ color: COLORS.textMuted }}>{item}</li>
                                                                ))}
                                                            </ul>
                                                        </td>
                                                    );
                                                })}
                                            </tr>
                                            <tr style={{ borderColor: 'rgba(0, 0, 0, 0.1)' }}>
                                                <td className="p-2 font-semibold" style={{ color: COLORS.textDark }}>Actions</td>
                                                {comparisonList.map(id => {
                                                    const pkg = packages.find(p => p.id === id);
                                                    return (
                                                        <td key={id} className="p-2 text-center">
                                                            <button
                                                                onClick={() => viewPackageDetails(pkg)}
                                                                className="px-4 py-2 rounded-lg font-medium transition hover:shadow-md"
                                                                style={{ backgroundColor: COLORS.accentGold, color: COLORS.textDark }}
                                                            >
                                                                View Details
                                                            </button>
                                                        </td>
                                                    );
                                                })}
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Glass Morphism Scroll to Top Button */}
            {showScrollTop && (
                <button
                    onClick={scrollToTop}
                    className="fixed bottom-8 right-8 p-3 rounded-full shadow-lg transition-all duration-300 hover:shadow-xl transform hover:-translate-y-1"
                    style={{
                        background: 'rgba(255, 255, 255, 0.7)',
                        backdropFilter: 'blur(10px)',
                        border: '1px solid rgba(255, 255, 255, 0.5)',
                        color: COLORS.primaryDark
                    }}
                >
                    <ArrowUp className="h-5 w-5" />
                </button>
            )}
        </div>
    );
};

export default TravelTemplate;