"use client";
import { useState, useEffect, useMemo, useRef } from 'react';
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

// Enhanced color palette with more depth
export const COLORS = {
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
    info: '#17a2b8',
    primaryLight: 'rgba(149, 197, 189, 1)'
};

export default function PackagesPage() {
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
            const packagesData = [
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
                },
                {
                    id: 3,
                    name: 'Bioluminescent Wonders',
                    location: 'Laguna Grande, Puerto Rico',
                    price: 2799,
                    original_price: 3499,
                    discount: 20,
                    duration: '5 days / 4 nights',
                    rating: 4.7,
                    reviews: 76,
                    image: 'https://picsum.photos/seed/bioluminescent/400/300.jpg',
                    description: 'Witness the magical glow of bioluminescent organisms in their natural habitat.',
                    inclusions: ['Hotel accommodation', 'Daily breakfast', 'Bioluminescent tours', 'Kayaking equipment', 'Nature guide'],
                    availability: 'Year-round',
                    difficulty: 'Moderate',
                    destination_type: 'nature',
                    group_size: '4-10 people',
                    trending: true,
                    tags: ['Nature', 'Adventure', 'Unique Experience'],
                    highlights: ['Bioluminescent bay', 'Mangrove forests', 'Night kayaking'],
                    accommodation: 'Eco-lodge',
                    transportation: 'Van transfers',
                    meals: 'Breakfast included',
                    guide: 'Naturalist guide',
                    insurance: 'Travel insurance included',
                    itinerary: [
                        {
                            title: 'Arrival in San Juan',
                            description: 'Arrive at San Juan International Airport, check into your hotel, and enjoy a welcome dinner.'
                        },
                        {
                            title: 'Bioluminescent Bay Tour',
                            description: 'Take a guided tour to the Bioluminescent Bay and witness the magical glow of the water.'
                        },
                        {
                            title: 'Kayaking Adventure',
                            description: 'Enjoy a kayaking adventure through the mangrove forests and explore the natural beauty of the area.'
                        }
                    ]
                },
                {
                    id: 4,
                    name: 'Santorini Sunset Experience',
                    location: 'Santorini, Greece',
                    price: 3199,
                    original_price: 3899,
                    discount: 18,
                    duration: '6 days / 5 nights',
                    rating: 4.9,
                    reviews: 156,
                    image: 'https://picsum.photos/seed/santorini/400/300.jpg',
                    description: 'Experience the breathtaking sunsets and white-washed buildings of the iconic Greek island.',
                    inclusions: ['Hotel accommodation', 'Daily breakfast', 'Sunset cruise', 'Wine tasting', 'Island tour'],
                    availability: 'May - October',
                    difficulty: 'Easy',
                    destination_type: 'beach',
                    group_size: '4-12 people',
                    featured: true,
                    tags: ['Romance', 'Culture', 'Beach'],
                    highlights: ['Oia sunset', 'Wine tasting', 'Caldera cruise'],
                    accommodation: 'Boutique hotel',
                    transportation: 'Private transfers',
                    meals: 'Breakfast included',
                    guide: 'Local guide',
                    insurance: 'Travel insurance included',
                    itinerary: [
                        {
                            title: 'Arrival in Santorini',
                            description: 'Arrive at Santorini Airport, transfer to your hotel, and enjoy a welcome drink.'
                        },
                        {
                            title: 'Island Exploration',
                            description: 'Explore the charming villages of Oia, Fira, and Imerovigli with their stunning views.'
                        },
                        {
                            title: 'Sunset Experience',
                            description: 'Enjoy a sunset cruise around the caldera with dinner and live music.'
                        }
                    ]
                },
                {
                    id: 5,
                    name: 'Amazon Rainforest Trek',
                    location: 'Amazon, Brazil',
                    price: 2599,
                    original_price: 3299,
                    discount: 21,
                    duration: '8 days / 7 nights',
                    rating: 4.6,
                    reviews: 89,
                    image: 'https://picsum.photos/seed/amazon/400/300.jpg',
                    description: 'Immerse yourself in the world\'s largest rainforest and discover its incredible biodiversity.',
                    inclusions: ['Jungle lodge accommodation', 'All meals', 'Guided jungle treks', 'Wildlife spotting', 'River cruise'],
                    availability: 'April - November',
                    difficulty: 'Challenging',
                    destination_type: 'nature',
                    group_size: '6-10 people',
                    tags: ['Adventure', 'Wildlife', 'Nature'],
                    highlights: ['Wildlife spotting', 'Canopy walk', 'Indigenous village visit'],
                    accommodation: 'Jungle lodge',
                    transportation: 'River boat',
                    meals: 'All meals included',
                    guide: 'Naturalist guide',
                    insurance: 'Travel insurance included',
                    itinerary: [
                        {
                            title: 'Arrival in Manaus',
                            description: 'Arrive at Manaus Airport, transfer to your jungle lodge, and enjoy a welcome dinner.'
                        },
                        {
                            title: 'Rainforest Exploration',
                            description: 'Trek through the rainforest with expert guides and learn about the local flora and fauna.'
                        },
                        {
                            title: 'River Adventure',
                            description: 'Take a boat trip along the Amazon River and spot dolphins, monkeys, and exotic birds.'
                        }
                    ]
                },
                {
                    id: 6,
                    name: 'Northern Lights Adventure',
                    location: 'Tromsø, Norway',
                    price: 4299,
                    original_price: 5299,
                    discount: 19,
                    duration: '5 days / 4 nights',
                    rating: 4.8,
                    reviews: 112,
                    image: 'https://picsum.photos/seed/norway/400/300.jpg',
                    description: 'Chase the spectacular Aurora Borealis in one of the best viewing locations in the world.',
                    inclusions: ['Hotel accommodation', 'Daily breakfast', 'Northern lights tours', 'Snow activities', 'Winter gear'],
                    availability: 'September - March',
                    difficulty: 'Moderate',
                    destination_type: 'mountain',
                    group_size: '4-8 people',
                    trending: true,
                    tags: ['Adventure', 'Winter', 'Unique Experience'],
                    highlights: ['Aurora hunting', 'Dog sledding', 'Reindeer farm visit'],
                    accommodation: 'Arctic hotel',
                    transportation: 'Minibus',
                    meals: 'Breakfast included',
                    guide: 'Aurora guide',
                    insurance: 'Travel insurance included',
                    itinerary: [
                        {
                            title: 'Arrival in Tromsø',
                            description: 'Arrive at Tromsø Airport, transfer to your hotel, and get fitted with winter gear.'
                        },
                        {
                            title: 'Aurora Hunting',
                            description: 'Join expert guides on nightly excursions to hunt for the Northern Lights in optimal locations.'
                        },
                        {
                            title: 'Winter Activities',
                            description: 'Enjoy dog sledding, snowshoeing, and visiting a Sami reindeer camp.'
                        }
                    ]
                },
                {
                    id: 7,
                    name: 'Japanese Cultural Journey',
                    location: 'Tokyo & Kyoto, Japan',
                    price: 3899,
                    original_price: 4599,
                    discount: 15,
                    duration: '10 days / 9 nights',
                    rating: 4.9,
                    reviews: 203,
                    image: 'https://picsum.photos/seed/japan/400/300.jpg',
                    description: 'Immerse yourself in the rich culture, ancient traditions, and modern wonders of Japan.',
                    inclusions: ['Hotel accommodation', 'Daily breakfast', 'Guided city tours', 'Cultural experiences', 'Rail pass'],
                    availability: 'March - May, October - November',
                    difficulty: 'Easy',
                    destination_type: 'city',
                    group_size: '8-15 people',
                    featured: true,
                    tags: ['Culture', 'City', 'Food'],
                    highlights: ['Tea ceremony', 'Temple visits', 'Bullet train experience'],
                    accommodation: '4-star hotels',
                    transportation: 'JR Pass',
                    meals: 'Breakfast included',
                    guide: 'English-speaking guide',
                    insurance: 'Travel insurance included',
                    itinerary: [
                        {
                            title: 'Arrival in Tokyo',
                            description: 'Arrive at Narita Airport, transfer to your hotel, and enjoy a welcome dinner in Shinjuku.'
                        },
                        {
                            title: 'Tokyo Exploration',
                            description: 'Visit Tokyo Tower, Asakusa Temple, and experience the bustling Shibuya Crossing.'
                        },
                        {
                            title: 'Kyoto Experience',
                            description: 'Travel to Kyoto by bullet train, visit Fushimi Inari Shrine, and participate in a tea ceremony.'
                        }
                    ]
                },
                {
                    id: 8,
                    name: 'Safari Adventure',
                    location: 'Serengeti, Tanzania',
                    price: 3599,
                    original_price: 4299,
                    discount: 16,
                    duration: '7 days / 6 nights',
                    rating: 4.8,
                    reviews: 167,
                    image: 'https://picsum.photos/seed/safari/400/300.jpg',
                    description: 'Witness the incredible wildlife of the Serengeti and experience the beauty of the African savanna.',
                    inclusions: ['Safari lodge accommodation', 'All meals', 'Game drives', 'Wildlife guide', 'Park fees'],
                    availability: 'June - October',
                    difficulty: 'Moderate',
                    destination_type: 'nature',
                    group_size: '6-10 people',
                    tags: ['Wildlife', 'Adventure', 'Nature'],
                    highlights: ['Big Five spotting', 'Great Migration', 'Maasai village visit'],
                    accommodation: 'Safari lodge',
                    transportation: '4x4 safari vehicle',
                    meals: 'All meals included',
                    guide: 'Professional safari guide',
                    insurance: 'Travel insurance included',
                    itinerary: [
                        {
                            title: 'Arrival in Arusha',
                            description: 'Arrive at Kilimanjaro Airport, transfer to your hotel, and enjoy a welcome dinner.'
                        },
                        {
                            title: 'Serengeti National Park',
                            description: 'Travel to the Serengeti and embark on your first game drive to spot the Big Five.'
                        },
                        {
                            title: 'Ngorongoro Crater',
                            description: 'Descend into the Ngorongoro Crater for a full day of wildlife viewing.'
                        }
                    ]
                },
                {
                    id: 9,
                    name: 'Mediterranean Island Hopping',
                    location: 'Greek Islands',
                    price: 3299,
                    original_price: 3999,
                    discount: 18,
                    duration: '9 days / 8 nights',
                    rating: 4.7,
                    reviews: 134,
                    image: 'https://picsum.photos/seed/greekislands/400/300.jpg',
                    description: 'Explore the stunning beauty and rich history of the Greek Islands on this island-hopping adventure.',
                    inclusions: ['Hotel accommodation', 'Daily breakfast', 'Ferry tickets', 'Guided tours', 'Island transfers'],
                    availability: 'May - October',
                    difficulty: 'Easy',
                    destination_type: 'beach',
                    group_size: '8-16 people',
                    trending: true,
                    tags: ['Beach', 'Culture', 'Island'],
                    highlights: ['Multiple islands', 'Beach hopping', 'Local cuisine'],
                    accommodation: '3-star hotels',
                    transportation: 'Ferry & private transfers',
                    meals: 'Breakfast included',
                    guide: 'Local guide',
                    insurance: 'Travel insurance included',
                    itinerary: [
                        {
                            title: 'Arrival in Athens',
                            description: 'Arrive at Athens Airport, transfer to your hotel, and explore the Plaka district.'
                        },
                        {
                            title: 'Mykonos',
                            description: 'Travel to Mykonos, explore the charming town, and relax on beautiful beaches.'
                        },
                        {
                            title: 'Santorini',
                            description: 'Ferry to Santorini, visit Oia for sunset, and explore the island\'s unique villages.'
                        }
                    ]
                }
            ];

            setPackages(packagesData);
            setFeaturedPackages(packagesData.filter(pkg => pkg.featured));

            setDestinations([
                { id: 1, name: 'Bhutan', country: 'Bhutan' },
                { id: 2, name: 'Maldives', country: 'Maldives' },
                { id: 3, name: 'Puerto Rico', country: 'Puerto Rico' },
                { id: 4, name: 'Greece', country: 'Greece' },
                { id: 5, name: 'Brazil', country: 'Brazil' },
                { id: 6, name: 'Norway', country: 'Norway' },
                { id: 7, name: 'Japan', country: 'Japan' },
                { id: 8, name: 'Tanzania', country: 'Tanzania' }
            ]);

            setActivities([
                { id: 1, name: 'Trekking' },
                { id: 2, name: 'Cultural Tours' },
                { id: 3, name: 'Beach Activities' },
                { id: 4, name: 'Wildlife Safari' },
                { id: 5, name: 'Photography' },
                { id: 6, name: 'Water Sports' },
                { id: 7, name: 'Northern Lights' },
                { id: 8, name: 'City Exploration' }
            ]);

            setLoading(false);
        }, 1000);
    }, []);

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
    const filteredPackages = useMemo(() => {
        let result = [...packages];

        if (activeTab === 'featured') {
            result = result.filter(pkg => pkg.featured);
        } else if (activeTab === 'trending') {
            result = result.filter(pkg => pkg.trending);
        }

        if (searchTerm) {
            result = result.filter(pkg =>
                pkg.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                pkg.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
                pkg.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                (pkg.tags && pkg.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase())))
            );
        }

        result = result.filter(pkg =>
            pkg.price >= filters.priceRange[0] && pkg.price <= filters.priceRange[1]
        );

        if (filters.duration !== 'any') {
            const [min, max] = filters.duration.split('-').map(d => parseInt(d));
            result = result.filter(pkg => {
                const days = parseInt(pkg.duration.split(' ')[0]);
                return max ? days >= min && days <= max : days >= min;
            });
        }

        if (filters.destination !== 'any') {
            result = result.filter(pkg =>
                pkg.location.includes(destinations.find(d => d.id === parseInt(filters.destination))?.name || '')
            );
        }

        if (filters.rating > 0) {
            result = result.filter(pkg => pkg.rating >= filters.rating);
        }

        switch (sortBy) {
            case 'price-low':
                result.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                result.sort((a, b) => b.price - a.price);
                break;
            case 'rating':
                result.sort((a, b) => b.rating - a.rating);
                break;
            case 'duration':
                result.sort((a, b) => {
                    const aDays = parseInt(a.duration.split(' ')[0]);
                    const bDays = parseInt(b.duration.split(' ')[0]);
                    return aDays - bDays;
                });
                break;
            case 'recommended':
            default:
                break;
        }

        return result;
    }, [packages, searchTerm, filters, sortBy, destinations, activeTab]);

    // Pagination
    const totalPages = Math.ceil(filteredPackages.length / itemsPerPage);
    const paginatedPackages = useMemo(() => {
        const startIndex = (currentPage - 1) * itemsPerPage;
        return filteredPackages.slice(startIndex, startIndex + itemsPerPage);
    }, [filteredPackages, currentPage, itemsPerPage]);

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

    return (
        <div className="min-h-screen" style={{ backgroundColor: COLORS.backgroundCream }}>
            <Head>
                <title>Aurora Expeditions - Signature Journeys</title>
                <meta name="description" content="Discover extraordinary journeys to the world's most remarkable destinations" />
                <link rel="icon" href="/favicon.ico" />
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
                <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
            </Head>

            {/* Hero Section with Glass Morphism Background */}
            <section ref={heroRef} id="home" className="relative pt-40 pb-20 px-6 overflow-hidden" style={{
                background: 'linear-gradient(135deg, rgba(26, 58, 54, 0.9), rgba(42, 90, 82, 0.8)), url("https://picsum.photos/seed/travel/1920/800.jpg")',
                backgroundSize: 'cover',
                backgroundPosition: 'center'
            }}>
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-20"></div>
                <div className="container mx-auto text-center relative z-10">
                    <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-white" style={{
                        fontFamily: 'Playfair Display, serif',
                        textShadow: '0 2px 10px rgba(0,0,0,0.2)'
                    }}>
                        Unveil Your Next Great Escape
                    </h1>
                    <p className="text-lg sm:text-xl md:text-2xl mb-10 max-w-3xl mx-auto text-white" style={{
                        fontFamily: 'Inter, sans-serif',
                        textShadow: '0 1px 5px rgba(0,0,0,0.2)'
                    }}>
                        Find the perfect journey for your next adventure, from mountain treks to coastal discoveries
                    </p>

                    {/* Glass Morphism Search Bar */}
                    <div className="max-w-3xl mx-auto mb-8">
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
                                placeholder="Search for destinations, experiences, or activities..."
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
                    <div className="flex flex-wrap justify-center gap-3">
                        {[
                            { name: 'Beach', icon: <Umbrella className="h-4 w-4" /> },
                            { name: 'Mountain', icon: <Mountain className="h-4 w-4" /> },
                            { name: 'City', icon: <Building className="h-4 w-4" /> },
                            { name: 'Nature', icon: <Trees className="h-4 w-4" /> },
                            { name: 'Adventure', icon: <Compass className="h-4 w-4" /> },
                            { name: 'Cultural', icon: <Camera className="h-4 w-4" /> }
                        ].map(category => (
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

            {/* Glass Morphism Stats Section */}
            <section ref={statsRef} className="py-12 px-6" style={{ backgroundColor: COLORS.backgroundCream }}>
                <div className="container mx-auto">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        {[
                            { value: '50+', label: 'Destinations' },
                            { value: '200+', label: 'Unique Experiences' },
                            { value: '10K+', label: 'Happy Travelers' },
                            { value: '4.9/5', label: 'Average Rating' }
                        ].map((stat, index) => (
                            <div key={index} className="group transform transition-all duration-300 hover:scale-105">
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

            {/* Glass Morphism Tabs Section */}
            <section className="py-8 px-6" style={{ backgroundColor: COLORS.backgroundCream }}>
                <div className="container mx-auto">
                    <div className="flex justify-center mb-8">
                        <div className="inline-flex rounded-full shadow-lg p-1" style={{
                            background: 'rgba(255, 255, 255, 0.7)',
                            backdropFilter: 'blur(10px)',
                            border: '1px solid rgba(255, 255, 255, 0.5)'
                        }}>
                            {['all', 'featured', 'trending'].map(tab => (
                                <button
                                    key={tab}
                                    onClick={() => setActiveTab(tab)}
                                    className={`px-4 sm:px-6 py-2 rounded-full font-medium transition transform hover:scale-105 ${activeTab === tab ? 'text-white' : ''}`}
                                    style={{
                                        backgroundColor: activeTab === tab ? COLORS.primary : 'transparent',
                                        color: activeTab === tab ? 'white' : COLORS.textDark
                                    }}
                                >
                                    {tab === 'all' ? 'All Journeys' : tab === 'featured' ? 'Featured' : 'Trending'}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Glass Morphism Filters Section */}
            <section className="shadow-sm" style={{ backgroundColor: COLORS.lightAccent }}>
                <div className="container mx-auto px-4 py-4">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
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

            {/* Signature Journeys Section */}
            <section ref={packagesRef} id="packages" className="container mx-auto px-4 py-12">
                <div className="text-center mb-12">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4" style={{
                        color: COLORS.primaryDark,
                        fontFamily: 'Playfair Display, serif'
                    }}>
                        Signature Journeys
                    </h2>
                    <p className="text-lg max-w-2xl mx-auto" style={{ color: COLORS.textMuted }}>
                        Discover our handpicked collection of extraordinary experiences that will create memories to last a lifetime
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
                                {paginatedPackages.map(pkg => (
                                    <div key={pkg.id} className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2" style={{
                                        background: 'rgba(255, 255, 255, 0.7)',
                                        backdropFilter: 'blur(10px)',
                                        border: '1px solid rgba(255, 255, 255, 0.5)'
                                    }}>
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
                                                    {pkg.tags.slice(0, 2).map((tag, index) => (
                                                        <span key={index} className="text-xs px-2 py-1 rounded-full" style={{ backgroundColor: COLORS.lightAccent, color: COLORS.textMuted }}>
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
                                {paginatedPackages.map(pkg => (
                                    <div key={pkg.id} className="rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300" style={{
                                        background: 'rgba(255, 255, 255, 0.7)',
                                        backdropFilter: 'blur(10px)',
                                        border: '1px solid rgba(255, 255, 255, 0.5)'
                                    }}>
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
                                                        {pkg.tags.map((tag, index) => (
                                                            <span key={index} className="text-xs px-2 py-1 rounded-full" style={{ backgroundColor: COLORS.lightAccent, color: COLORS.textMuted }}>
                                                                {tag}
                                                            </span>
                                                        ))}
                                                    </div>
                                                )}

                                                <div className="mb-4">
                                                    <h4 className="text-sm font-semibold mb-2" style={{ color: COLORS.textDark }}>Journey Includes:</h4>
                                                    <div className="flex flex-wrap gap-2">
                                                        {pkg.inclusions.slice(0, 3).map((item, index) => (
                                                            <span key={index} className="text-xs px-2 py-1 rounded" style={{ backgroundColor: 'rgba(0, 0, 0, 0.05)', color: COLORS.textMuted }}>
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

            {/* Glass Morphism Testimonials Section */}
            <section className="py-16 px-6" style={{ backgroundColor: COLORS.lightAccent }}>
                <div className="container mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{
                            color: COLORS.primaryDark,
                            fontFamily: 'Playfair Display, serif'
                        }}>
                            What Our Travelers Say
                        </h2>
                        <p className="text-lg max-w-2xl mx-auto" style={{ color: COLORS.textMuted }}>
                            Real experiences from real adventurers who have journeyed with us
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                name: "Sarah Johnson",
                                location: "New York, USA",
                                rating: 5,
                                comment: "The Bhutan Serenity Trek was a life-changing experience. The guides were knowledgeable, scenery was breathtaking, and cultural immersion was incredible. I can't wait to book my next adventure with Aurora Expeditions!",
                                avatar: "https://picsum.photos/seed/avatar1/100/100.jpg"
                            },
                            {
                                name: "Michael Chen",
                                location: "Toronto, Canada",
                                rating: 5,
                                comment: "Our Northern Lights Adventure in Norway exceeded all expectations. The Aurora was spectacular, and the winter activities were so much fun. The accommodations were cozy and the food was delicious. Highly recommend!",
                                avatar: "https://picsum.photos/seed/avatar2/100/100.jpg"
                            },
                            {
                                name: "Emma Rodriguez",
                                location: "London, UK",
                                rating: 4,
                                comment: "The Santorini Sunset Experience was absolutely magical. The views were stunning, the wine tasting was delightful, and the sunset cruise was the highlight of our trip. The only downside was that it had to end!",
                                avatar: "https://picsum.photos/seed/avatar3/100/100.jpg"
                            }
                        ].map((testimonial, index) => (
                            <div key={index} className="rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow" style={{
                                background: 'rgba(255, 255, 255, 0.7)',
                                backdropFilter: 'blur(10px)',
                                border: '1px solid rgba(255, 255, 255, 0.5)'
                            }}>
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

            {/* Glass Morphism CTA Section */}
            <section className="py-16 px-6" style={{
                background: 'linear-gradient(135deg, rgba(26, 58, 54, 0.9), rgba(42, 90, 82, 0.8)), url("https://picsum.photos/seed/cta/1920/600.jpg")',
                backgroundSize: 'cover',
                backgroundPosition: 'center'
            }}>
                <div className="container mx-auto text-center">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white" style={{
                        fontFamily: 'Playfair Display, serif',
                        textShadow: '0 2px 10px rgba(0,0,0,0.2)'
                    }}>
                        Ready for Your Next Adventure?
                    </h2>
                    <p className="text-xl mb-8 max-w-2xl mx-auto text-white" style={{
                        textShadow: '0 1px 5px rgba(0,0,0,0.2)'
                    }}>
                        Join our newsletter to receive exclusive deals, travel tips, and inspiration for your next journey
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
}