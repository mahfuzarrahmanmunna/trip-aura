"use client";
import { useState, useEffect, useRef } from 'react';
import {
    MapPin, Star, Clock, Calendar, Search, Filter, ChevronDown,
    Heart, Share2, Navigation, Camera, Users, DollarSign,
    Globe, Award, Sparkles, TrendingUp, Grid, List, X,
    Mountain, Building, Trees, Waves, Umbrella, Compass, Check,
    ChevronLeft, ChevronRight, Info, Bookmark, Shuffle, 
    TrendingDown, Zap, Shield, Crown, Diamond
} from 'lucide-react';

// Enhanced color palette
const COLORS = {
    primaryDark: '#1C413E',      
    primary: '#1E433C',          
    accentGold: '#CDB07B',       
    accentLight: '#D4AF37',      
    backgroundCream: '#FAF8F1',  
    textWhite: '#FFFFFF',        
    textDark: '#333333',         
    textMuted: '#666666',        
    lightAccent: '#F5F5F5',      
    shadow: 'rgba(0, 0, 0, 0.15)', 
    success: '#28a745',          
    danger: '#dc3545',           
    warning: '#ffc107',          
    info: '#17a2b8',
    overlay: 'rgba(0, 0, 0, 0.6)',
    gradientGold: 'linear-gradient(135deg, #CDB07B 0%, #D4AF37 100%)',
    gradientDark: 'linear-gradient(135deg, #1C413E 0%, #1E433C 100%)'
};

export default function AttractionsPage() {
    const [activeCategory, setActiveCategory] = useState('all');
    const [viewMode, setViewMode] = useState('grid');
    const [searchQuery, setSearchQuery] = useState('');
    const [priceRange, setPriceRange] = useState([0, 500]);
    const [showFilters, setShowFilters] = useState(false);
    const [favorites, setFavorites] = useState([]);
    const [selectedRating, setSelectedRating] = useState(0);
    const [selectedDuration, setSelectedDuration] = useState('all');
    const [sortBy, setSortBy] = useState('recommended');
    const [savedCollections, setSavedCollections] = useState([]);
    const [showCompare, setShowCompare] = useState(false);
    const [compareList, setCompareList] = useState([]);
    const [activeAttraction, setActiveAttraction] = useState(null);
    const [showQuickView, setShowQuickView] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage] = useState(9);
    const [showNotification, setShowNotification] = useState(false);
    const [notificationMessage, setNotificationMessage] = useState('');
    const dropdownRef = useRef(null);

    // Enhanced categories with more detailed information
    const categories = [
        { 
            id: 'all', 
            name: 'All Attractions', 
            icon: <Globe className="h-5 w-5" />,
            description: 'Explore our complete collection',
            count: 156
        },
        { 
            id: 'historical', 
            name: 'Historical', 
            icon: <Building className="h-5 w-5" />,
            description: 'Journey through time',
            count: 42
        },
        { 
            id: 'natural', 
            name: 'Natural', 
            icon: <Trees className="h-5 w-5" />,
            description: 'Wonders of the natural world',
            count: 38
        },
        { 
            id: 'adventure', 
            name: 'Adventure', 
            icon: <Mountain className="h-5 w-5" />,
            description: 'Thrilling experiences',
            count: 31
        },
        { 
            id: 'beach', 
            name: 'Beach', 
            icon: <Waves className="h-5 w-5" />,
            description: 'Sun, sand and sea',
            count: 25
        },
        { 
            id: 'cultural', 
            name: 'Cultural', 
            icon: <Sparkles className="h-5 w-5" />,
            description: 'Immersive cultural experiences',
            count: 20
        }
    ];

    // Enhanced sample attractions data with more details
    const attractions = [
        {
            id: 1,
            name: 'Ancient Temple Complex',
            category: 'historical',
            location: 'Siem Reap, Cambodia',
            rating: 4.9,
            reviews: 2453,
            price: 45,
            originalPrice: 65,
            duration: '4-5 hours',
            difficulty: 'Easy',
            groupSize: 'Small Group (Max 12)',
            image: 'https://picsum.photos/seed/temple/800/600.jpg',
            gallery: [
                'https://picsum.photos/seed/temple1/800/600.jpg',
                'https://picsum.photos/seed/temple2/800/600.jpg',
                'https://picsum.photos/seed/temple3/800/600.jpg'
            ],
            description: 'Explore the magnificent ancient temple complex with stunning architecture and rich history spanning over 900 years.',
            highlights: ['Guided Tour', 'Skip the Line', 'Small Group', 'Hotel Pickup', 'Professional Guide', 'Audio Guide'],
            tags: ['UNESCO Site', 'Historical', 'Architecture', 'Photography'],
            included: ['Entrance fees', 'Transportation', 'Guide', 'Water', 'Snacks'],
            excluded: ['Personal expenses', 'Tips', 'Lunch'],
            availability: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
            languages: ['English', 'French', 'Spanish'],
            featured: true,
            discount: 30,
            provider: {
                name: 'Heritage Tours',
                rating: 4.8,
                verified: true
            }
        },
        {
            id: 2,
            name: 'Tropical Island Paradise',
            category: 'beach',
            location: 'Maldives',
            rating: 4.8,
            reviews: 1821,
            price: 120,
            originalPrice: 150,
            duration: 'Full day',
            difficulty: 'Easy',
            groupSize: 'Medium Group (Max 20)',
            image: 'https://picsum.photos/seed/beach/800/600.jpg',
            gallery: [
                'https://picsum.photos/seed/beach1/800/600.jpg',
                'https://picsum.photos/seed/beach2/800/600.jpg',
                'https://picsum.photos/seed/beach3/800/600.jpg'
            ],
            description: 'Relax on pristine white sand beaches and swim in crystal clear turquoise waters of this tropical paradise.',
            highlights: ['Snorkeling', 'Beach BBQ', 'Island Hopping', 'Sunset Cruise', 'Marine Life Guide'],
            tags: ['Beach', 'Water Sports', 'Relaxation', 'Romance'],
            included: ['Boat transfers', 'Snorkeling gear', 'BBQ lunch', 'Drinks', 'Guide'],
            excluded: ['Alcoholic beverages', 'Personal expenses'],
            availability: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            languages: ['English', 'German', 'Italian'],
            featured: true,
            discount: 20,
            provider: {
                name: 'Island Escapes',
                rating: 4.7,
                verified: true
            }
        },
        {
            id: 3,
            name: 'Mountain Trekking Adventure',
            category: 'adventure',
            location: 'Swiss Alps, Switzerland',
            rating: 4.7,
            reviews: 942,
            price: 180,
            originalPrice: 220,
            duration: 'Full day',
            difficulty: 'Moderate',
            groupSize: 'Small Group (Max 8)',
            image: 'https://picsum.photos/seed/mountain/800/600.jpg',
            gallery: [
                'https://picsum.photos/seed/mountain1/800/600.jpg',
                'https://picsum.photos/seed/mountain2/800/600.jpg',
                'https://picsum.photos/seed/mountain3/800/600.jpg'
            ],
            description: 'Challenge yourself with an exhilarating trek through breathtaking mountain landscapes with panoramic views.',
            highlights: ['Professional Guide', 'Equipment Included', 'Mountain Lunch', 'Scenic Views', 'Photography Spots'],
            tags: ['Adventure', 'Hiking', 'Nature', 'Photography'],
            included: ['Mountain guide', 'Equipment', 'Lunch', 'Transportation', 'Insurance'],
            excluded: ['Personal hiking gear', 'Tips'],
            availability: ['Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            languages: ['English', 'German', 'French'],
            featured: false,
            discount: 18,
            provider: {
                name: 'Alpine Adventures',
                rating: 4.9,
                verified: true
            }
        },
        {
            id: 4,
            name: 'Traditional Cultural Experience',
            category: 'cultural',
            location: 'Kyoto, Japan',
            rating: 4.9,
            reviews: 1536,
            price: 75,
            originalPrice: 95,
            duration: '3-4 hours',
            difficulty: 'Easy',
            groupSize: 'Small Group (Max 10)',
            image: 'https://picsum.photos/seed/cultural/800/600.jpg',
            gallery: [
                'https://picsum.photos/seed/cultural1/800/600.jpg',
                'https://picsum.photos/seed/cultural2/800/600.jpg',
                'https://picsum.photos/seed/cultural3/800/600.jpg'
            ],
            description: 'Immerse yourself in traditional Japanese culture with authentic tea ceremonies and performances.',
            highlights: ['Tea Ceremony', 'Cultural Performance', 'Traditional Meal', 'Souvenir', 'Cultural Expert'],
            tags: ['Culture', 'Tradition', 'Experience', 'Food'],
            included: ['Tea ceremony', 'Cultural performance', 'Traditional meal', 'Souvenir', 'Guide'],
            excluded: ['Personal expenses', 'Additional food'],
            availability: ['Mon', 'Wed', 'Fri', 'Sat'],
            languages: ['English', 'Japanese'],
            featured: true,
            discount: 21,
            provider: {
                name: 'Kyoto Experiences',
                rating: 4.8,
                verified: true
            }
        },
        {
            id: 5,
            name: 'National Wildlife Safari',
            category: 'natural',
            location: 'Serengeti, Tanzania',
            rating: 4.8,
            reviews: 1124,
            price: 250,
            originalPrice: 300,
            duration: 'Full day',
            difficulty: 'Easy',
            groupSize: 'Medium Group (Max 15)',
            image: 'https://picsum.photos/seed/safari/800/600.jpg',
            gallery: [
                'https://picsum.photos/seed/safari1/800/600.jpg',
                'https://picsum.photos/seed/safari2/800/600.jpg',
                'https://picsum.photos/seed/safari3/800/600.jpg'
            ],
            description: 'Witness the incredible wildlife in their natural habitat on this unforgettable safari adventure.',
            highlights: ['Game Drive', 'Expert Guide', 'Lunch in the Wild', 'Photography', 'Wildlife Expert'],
            tags: ['Wildlife', 'Nature', 'Safari', 'Photography'],
            included: ['Game drive', 'Expert guide', 'Lunch', 'Transportation', 'Park fees'],
            excluded: ['Personal expenses', 'Tips', 'Alcoholic beverages'],
            availability: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            languages: ['English', 'Swahili'],
            featured: true,
            discount: 17,
            provider: {
                name: 'Safari Ventures',
                rating: 4.9,
                verified: true
            }
        },
        {
            id: 6,
            name: 'Underwater World Discovery',
            category: 'beach',
            location: 'Great Barrier Reef, Australia',
            rating: 4.9,
            reviews: 2103,
            price: 165,
            originalPrice: 195,
            duration: 'Half day',
            difficulty: 'Moderate',
            groupSize: 'Medium Group (Max 18)',
            image: 'https://picsum.photos/seed/underwater/800/600.jpg',
            gallery: [
                'https://picsum.photos/seed/underwater1/800/600.jpg',
                'https://picsum.photos/seed/underwater2/800/600.jpg',
                'https://picsum.photos/seed/underwater3/800/600.jpg'
            ],
            description: 'Explore the vibrant underwater world of the Great Barrier Reef with marine biology experts.',
            highlights: ['Scuba Diving', 'Marine Biologist Guide', 'Underwater Photography', 'Equipment', 'Reef Conservation'],
            tags: ['Marine Life', 'Diving', 'Reef', 'Conservation'],
            included: ['Scuba diving', 'Marine biologist guide', 'Equipment', 'Underwater photos', 'Refreshments'],
            excluded: ['Certification fees', 'Personal expenses'],
            availability: ['Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            languages: ['English', 'Japanese', 'Mandarin'],
            featured: false,
            discount: 15,
            provider: {
                name: 'Reef Explorers',
                rating: 4.7,
                verified: true
            }
        },
        {
            id: 7,
            name: 'Historic Castle Tour',
            category: 'historical',
            location: 'Edinburgh, Scotland',
            rating: 4.7,
            reviews: 1829,
            price: 55,
            originalPrice: 70,
            duration: '2-3 hours',
            difficulty: 'Easy',
            groupSize: 'Large Group (Max 25)',
            image: 'https://picsum.photos/seed/castle/800/600.jpg',
            gallery: [
                'https://picsum.photos/seed/castle1/800/600.jpg',
                'https://picsum.photos/seed/castle2/800/600.jpg',
                'https://picsum.photos/seed/castle3/800/600.jpg'
            ],
            description: 'Step back in time as you explore the historic castle and learn about royal history and legends.',
            highlights: ['Historical Guide', 'Audio Tour', 'Royal Apartments', 'Crown Jewels', 'Castle History'],
            tags: ['History', 'Architecture', 'Royalty', 'Legends'],
            included: ['Historical guide', 'Audio tour', 'Entrance fees', 'Transportation'],
            excluded: ['Personal expenses', 'Tips', 'Souvenirs'],
            availability: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            languages: ['English', 'French', 'German', 'Spanish'],
            featured: false,
            discount: 21,
            provider: {
                name: 'Historic Tours Scotland',
                rating: 4.6,
                verified: true
            }
        },
        {
            id: 8,
            name: 'Rainforest Canopy Walk',
            category: 'natural',
            location: 'Amazon, Brazil',
            rating: 4.8,
            reviews: 967,
            price: 95,
            originalPrice: 120,
            duration: 'Half day',
            difficulty: 'Moderate',
            groupSize: 'Small Group (Max 12)',
            image: 'https://picsum.photos/seed/rainforest/800/600.jpg',
            gallery: [
                'https://picsum.photos/seed/rainforest1/800/600.jpg',
                'https://picsum.photos/seed/rainforest2/800/600.jpg',
                'https://picsum.photos/seed/rainforest3/800/600.jpg'
            ],
            description: 'Experience the breathtaking beauty of the Amazon rainforest from above the canopy with expert naturalists.',
            highlights: ['Canopy Walkway', 'Wildlife Spotting', 'Naturalist Guide', 'River Cruise', 'Medicinal Plants'],
            tags: ['Rainforest', 'Nature', 'Wildlife', 'Conservation'],
            included: ['Canopy walkway', 'Naturalist guide', 'River cruise', 'Refreshments', 'Transportation'],
            excluded: ['Personal expenses', 'Tips', 'Additional activities'],
            availability: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
            languages: ['English', 'Portuguese', 'Spanish'],
            featured: false,
            discount: 21,
            provider: {
                name: 'Amazon Adventures',
                rating: 4.8,
                verified: true
            }
        },
        {
            id: 9,
            name: 'Northern Lights Expedition',
            category: 'natural',
            location: 'Tromsø, Norway',
            rating: 4.9,
            reviews: 1876,
            price: 210,
            originalPrice: 260,
            duration: 'Evening (6-8 hours)',
            difficulty: 'Easy',
            groupSize: 'Small Group (Max 15)',
            image: 'https://picsum.photos/seed/aurora/800/600.jpg',
            gallery: [
                'https://picsum.photos/seed/aurora1/800/600.jpg',
                'https://picsum.photos/seed/aurora2/800/600.jpg',
                'https://picsum.photos/seed/aurora3/800/600.jpg'
            ],
            description: 'Chase the spectacular Northern Lights with expert guides in the Arctic wilderness.',
            highlights: ['Aurora Borealis', 'Photography Tips', 'Warm Clothing', 'Hot Beverages', 'Astronomy Guide'],
            tags: ['Northern Lights', 'Astronomy', 'Photography', 'Arctic'],
            included: ['Transportation', 'Guide', 'Warm clothing', 'Hot beverages', 'Photography assistance'],
            excluded: ['Personal expenses', 'Tips', 'Dinner'],
            availability: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            languages: ['English', 'Norwegian', 'German'],
            featured: true,
            discount: 19,
            provider: {
                name: 'Arctic Adventures',
                rating: 4.9,
                verified: true
            }
        }
    ];

    // Sort options
    const sortOptions = [
        { id: 'recommended', name: 'Recommended', icon: <Star className="h-4 w-4" /> },
        { id: 'price_low', name: 'Price: Low to High', icon: <TrendingUp className="h-4 w-4" /> },
        { id: 'price_high', name: 'Price: High to Low', icon: <TrendingDown className="h-4 w-4" /> },
        { id: 'rating', name: 'Highest Rated', icon: <Award className="h-4 w-4" /> },
        { id: 'discount', name: 'Biggest Discount', icon: <Zap className="h-4 w-4" /> },
        { id: 'reviews', name: 'Most Reviewed', icon: <Users className="h-4 w-4" /> }
    ];

    // Filter attractions based on selected criteria
    const filteredAttractions = attractions.filter(attraction => {
        // Filter by category
        if (activeCategory !== 'all' && attraction.category !== activeCategory) {
            return false;
        }
        
        // Filter by search query
        if (searchQuery && !attraction.name.toLowerCase().includes(searchQuery.toLowerCase()) && 
            !attraction.location.toLowerCase().includes(searchQuery.toLowerCase())) {
            return false;
        }
        
        // Filter by price
        if (attraction.price < priceRange[0] || attraction.price > priceRange[1]) {
            return false;
        }
        
        // Filter by rating
        if (selectedRating > 0 && attraction.rating < selectedRating) {
            return false;
        }
        
        // Filter by duration
        if (selectedDuration !== 'all') {
            const durationHours = parseInt(attraction.duration);
            if (selectedDuration === 'short' && durationHours > 4) return false;
            if (selectedDuration === 'medium' && (durationHours <= 4 || durationHours > 8)) return false;
            if (selectedDuration === 'long' && durationHours <= 8) return false;
        }
        
        return true;
    }).sort((a, b) => {
        // Sort by selected option
        switch (sortBy) {
            case 'price_low':
                return a.price - b.price;
            case 'price_high':
                return b.price - a.price;
            case 'rating':
                return b.rating - a.rating;
            case 'discount':
                return b.discount - a.discount;
            case 'reviews':
                return b.reviews - a.reviews;
            default:
                // Recommended sort (featured first, then by rating)
                if (a.featured && !b.featured) return -1;
                if (!a.featured && b.featured) return 1;
                return b.rating - a.rating;
        }
    });

    // Pagination
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = filteredAttractions.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(filteredAttractions.length / itemsPerPage);

    // Toggle favorite status
    const toggleFavorite = (id) => {
        setFavorites(prev => 
            prev.includes(id) 
                ? prev.filter(favId => favId !== id)
                : [...prev, id]
        );
        
        // Show notification
        const attraction = attractions.find(a => a.id === id);
        const isFavorite = favorites.includes(id);
        setNotificationMessage(isFavorite 
            ? `${attraction.name} removed from favorites` 
            : `${attraction.name} added to favorites`
        );
        setShowNotification(true);
        
        setTimeout(() => setShowNotification(false), 3000);
    };

    // Toggle compare list
    const toggleCompare = (id) => {
        setCompareList(prev => 
            prev.includes(id) 
                ? prev.filter(itemId => itemId !== id)
                : [...prev, id]
        );
    };

    // Open quick view
    const openQuickView = (attraction) => {
        setActiveAttraction(attraction);
        setShowQuickView(true);
    };

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setShowFilters(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    return (
        <div className="min-h-screen" style={{ backgroundColor: COLORS.backgroundCream }}>
            {/* Notification */}
            {showNotification && (
                <div className="fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-lg flex items-center space-x-3 transition-all duration-300 transform translate-y-0" 
                     style={{ backgroundColor: COLORS.primaryDark, color: COLORS.textWhite }}>
                    <Check className="h-5 w-5" style={{ color: COLORS.success }} />
                    <span>{notificationMessage}</span>
                </div>
            )}

            {/* Hero Section */}
            <div className="relative h-96 md:h-[500px] overflow-hidden">
                <div className="absolute inset-0">
                    <img 
                        src="https://picsum.photos/seed/attractions-hero/1920/800.jpg" 
                        alt="Attractions" 
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0" style={{ 
                        background: `linear-gradient(to bottom, rgba(28, 65, 62, 0.7) 0%, rgba(28, 65, 62, 0.4) 100%)` 
                    }}></div>
                </div>
                
                <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-4">
                    <div className="flex items-center mb-4">
                        <Crown className="h-8 w-8 mr-2" style={{ color: COLORS.accentGold }} />
                        <h1 className="text-5xl md:text-6xl font-bold text-white">Premium Attractions</h1>
                        <Crown className="h-8 w-8 ml-2" style={{ color: COLORS.accentGold }} />
                    </div>
                    <p className="text-xl text-white/90 max-w-3xl mb-8">
                        Discover the world's most extraordinary experiences with our handpicked selection of premium attractions
                    </p>
                    
                    {/* Enhanced Search Bar */}
                    <div className="w-full max-w-3xl">
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <Search className="h-5 w-5" style={{ color: COLORS.textMuted }} />
                            </div>
                            <input
                                type="text"
                                placeholder="Search attractions, destinations, or experiences..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-12 pr-20 py-4 rounded-lg focus:outline-none focus:ring-2"
                                style={{
                                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                                    focusRingColor: COLORS.accentGold
                                }}
                            />
                            <div className="absolute inset-y-0 right-0 flex items-center">
                                <button
                                    className="h-full px-4 text-sm font-medium transition-all hover:opacity-90"
                                    style={{ backgroundColor: COLORS.accentGold, color: COLORS.textDark }}
                                >
                                    Search
                                </button>
                            </div>
                        </div>
                        
                        {/* Quick Search Tags */}
                        <div className="flex flex-wrap justify-center gap-2 mt-4">
                            {['UNESCO Sites', 'Adventure', 'Beach', 'Cultural', 'Wildlife'].map(tag => (
                                <button
                                    key={tag}
                                    onClick={() => setSearchQuery(tag)}
                                    className="px-3 py-1 rounded-full text-sm transition-all hover:scale-105"
                                    style={{ 
                                        backgroundColor: 'rgba(255, 255, 255, 0.2)', 
                                        color: COLORS.textWhite,
                                        backdropFilter: 'blur(5px)'
                                    }}
                                >
                                    {tag}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Categories Section */}
            <div className="container mx-auto px-4 py-8">
                <div className="mb-6">
                    <h2 className="text-2xl font-bold mb-2" style={{ color: COLORS.textDark }}>Explore by Category</h2>
                    <p style={{ color: COLORS.textMuted }}>Find attractions that match your interests</p>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
                    {categories.map(category => (
                        <button
                            key={category.id}
                            onClick={() => setActiveCategory(category.id)}
                            className={`p-4 rounded-xl transition-all duration-300 hover:shadow-lg ${
                                activeCategory === category.id
                                    ? 'text-white shadow-lg transform -translate-y-1'
                                    : 'text-gray-700 hover:bg-gray-50'
                            }`}
                            style={{
                                backgroundColor: activeCategory === category.id ? COLORS.primaryDark : 'white',
                                fontWeight: activeCategory === category.id ? '600' : 'normal'
                            }}
                        >
                            <div className="flex flex-col items-center space-y-2">
                                <div className={`p-3 rounded-full ${
                                    activeCategory === category.id 
                                        ? 'bg-white/20' 
                                        : 'bg-gray-100'
                                }`}>
                                    {category.icon}
                                </div>
                                <span className="text-sm font-medium">{category.name}</span>
                                <span className={`text-xs ${
                                    activeCategory === category.id 
                                        ? 'text-white/70' 
                                        : 'text-gray-500'
                                }`}>
                                    {category.count} attractions
                                </span>
                            </div>
                        </button>
                    ))}
                </div>
            </div>

            {/* Filters and Controls */}
            <div className="container mx-auto px-4 pb-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                    <div className="flex items-center space-x-4">
                        <button
                            onClick={() => setShowFilters(!showFilters)}
                            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
                                showFilters ? 'text-white' : ''
                            }`}
                            style={{ 
                                backgroundColor: showFilters ? COLORS.primaryDark : COLORS.lightAccent,
                                color: showFilters ? COLORS.textWhite : COLORS.textDark
                            }}
                        >
                            <Filter className="h-4 w-4" />
                            <span>Filters</span>
                            <ChevronDown className={`h-4 w-4 transform transition-transform ${showFilters ? 'rotate-180' : ''}`} />
                        </button>
                        
                        <div className="flex items-center space-x-2 text-sm" style={{ color: COLORS.textMuted }}>
                            <span>Showing</span>
                            <span className="font-medium" style={{ color: COLORS.textDark }}>
                                {filteredAttractions.length} of {attractions.length}
                            </span>
                            <span>attractions</span>
                        </div>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                        {/* Sort Dropdown */}
                        <div className="relative" ref={dropdownRef}>
                            <button
                                onClick={() => setShowFilters(!showFilters)}
                                className="flex items-center space-x-2 px-4 py-2 rounded-lg transition-all"
                                style={{ backgroundColor: COLORS.lightAccent }}
                            >
                                <span className="text-sm font-medium" style={{ color: COLORS.textDark }}>
                                    {sortOptions.find(option => option.id === sortBy)?.name}
                                </span>
                                <ChevronDown className="h-4 w-4" style={{ color: COLORS.textMuted }} />
                            </button>
                            
                            {showFilters && (
                                <div className="absolute right-0 mt-2 w-48 rounded-lg shadow-xl z-10" 
                                     style={{ backgroundColor: 'white' }}>
                                    {sortOptions.map(option => (
                                        <button
                                            key={option.id}
                                            onClick={() => {
                                                setSortBy(option.id);
                                                setShowFilters(false);
                                            }}
                                            className={`w-full flex items-center space-x-2 px-4 py-3 text-left hover:bg-gray-50 ${
                                                sortBy === option.id ? 'bg-gray-50' : ''
                                            }`}
                                        >
                                            {option.icon}
                                            <span className="text-sm">{option.name}</span>
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                        
                        {/* View Mode Toggle */}
                        <div className="flex items-center space-x-1 p-1 rounded-lg" style={{ backgroundColor: COLORS.lightAccent }}>
                            <button
                                onClick={() => setViewMode('grid')}
                                className={`p-2 rounded ${viewMode === 'grid' ? 'text-white' : 'text-gray-700'}`}
                                style={{ backgroundColor: viewMode === 'grid' ? COLORS.primaryDark : 'transparent' }}
                            >
                                <Grid className="h-5 w-5" />
                            </button>
                            <button
                                onClick={() => setViewMode('list')}
                                className={`p-2 rounded ${viewMode === 'list' ? 'text-white' : 'text-gray-700'}`}
                                style={{ backgroundColor: viewMode === 'list' ? COLORS.primaryDark : 'transparent' }}
                            >
                                <List className="h-5 w-5" />
                            </button>
                        </div>
                        
                        {/* Compare Button */}
                        {compareList.length > 0 && (
                            <button
                                onClick={() => setShowCompare(true)}
                                className="flex items-center space-x-2 px-4 py-2 rounded-lg transition-all"
                                style={{ backgroundColor: COLORS.accentGold, color: COLORS.textDark }}
                            >
                                <span className="text-sm font-medium">Compare ({compareList.length})</span>
                            </button>
                        )}
                    </div>
                </div>

                {/* Filters Panel */}
                {showFilters && (
                    <div className="mb-8 p-6 rounded-lg shadow-lg" style={{ backgroundColor: 'white' }}>
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                            {/* Price Range Filter */}
                            <div>
                                <h3 className="font-semibold mb-3 flex items-center" style={{ color: COLORS.textDark }}>
                                    <DollarSign className="h-4 w-4 mr-2" />
                                    Price Range
                                </h3>
                                <div className="space-y-2">
                                    <div className="flex justify-between text-sm">
                                        <span style={{ color: COLORS.textMuted }}>$0</span>
                                        <span style={{ color: COLORS.textMuted }}>$500+</span>
                                    </div>
                                    <input
                                        type="range"
                                        min="0"
                                        max="500"
                                        value={priceRange[1]}
                                        onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                                        className="w-full h-2 rounded-lg appearance-none cursor-pointer"
                                        style={{
                                            background: `linear-gradient(to right, ${COLORS.accentGold} 0%, ${COLORS.accentGold} ${priceRange[1] / 500 * 100}%, #e2e8f0 ${priceRange[1] / 500 * 100}%, #e2e8f0 100%)`,
                                        }}
                                    />
                                    <div className="text-center font-medium" style={{ color: COLORS.primaryDark }}>
                                        Up to ${priceRange[1]}
                                    </div>
                                </div>
                            </div>
                            
                            {/* Rating Filter */}
                            <div>
                                <h3 className="font-semibold mb-3 flex items-center" style={{ color: COLORS.textDark }}>
                                    <Star className="h-4 w-4 mr-2" />
                                    Minimum Rating
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {[0, 3, 3.5, 4, 4.5].map(rating => (
                                        <button
                                            key={rating}
                                            onClick={() => setSelectedRating(rating)}
                                            className={`px-3 py-2 rounded-md text-sm transition-all ${
                                                selectedRating === rating
                                                    ? 'text-white shadow-md'
                                                    : 'text-gray-700 hover:bg-gray-100'
                                            }`}
                                            style={{
                                                backgroundColor: selectedRating === rating ? COLORS.primaryDark : 'transparent',
                                                fontWeight: selectedRating === rating ? '600' : 'normal'
                                            }}
                                        >
                                            {rating === 0 ? 'All' : `${rating}+`}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            
                            {/* Duration Filter */}
                            <div>
                                <h3 className="font-semibold mb-3 flex items-center" style={{ color: COLORS.textDark }}>
                                    <Clock className="h-4 w-4 mr-2" />
                                    Duration
                                </h3>
                                <div className="grid grid-cols-2 gap-2">
                                    {[
                                        { id: 'all', label: 'All' },
                                        { id: 'short', label: 'Short (≤4h)' },
                                        { id: 'medium', label: 'Medium (4-8h)' },
                                        { id: 'long', label: 'Long (>8h)' }
                                    ].map(duration => (
                                        <button
                                            key={duration.id}
                                            onClick={() => setSelectedDuration(duration.id)}
                                            className={`px-3 py-2 rounded-md text-sm transition-all ${
                                                selectedDuration === duration.id
                                                    ? 'text-white shadow-md'
                                                    : 'text-gray-700 hover:bg-gray-100'
                                            }`}
                                            style={{
                                                backgroundColor: selectedDuration === duration.id ? COLORS.primaryDark : 'transparent',
                                                fontWeight: selectedDuration === duration.id ? '600' : 'normal'
                                            }}
                                        >
                                            {duration.label}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            
                            {/* Special Features */}
                            <div>
                                <h3 className="font-semibold mb-3 flex items-center" style={{ color: COLORS.textDark }}>
                                    <Zap className="h-4 w-4 mr-2" />
                                    Special Features
                                </h3>
                                <div className="space-y-2">
                                    {[
                                        { id: 'featured', label: 'Featured Only' },
                                        { id: 'discount', label: 'Special Offers' },
                                        { id: 'verified', label: 'Verified Providers' }
                                    ].map(feature => (
                                        <div key={feature.id} className="flex items-center space-x-2">
                                            <input
                                                type="checkbox"
                                                id={feature.id}
                                                className="rounded"
                                                style={{ accentColor: COLORS.accentGold }}
                                            />
                                            <label htmlFor={feature.id} className="text-sm" style={{ color: COLORS.textDark }}>
                                                {feature.label}
                                            </label>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                        
                        <div className="mt-6 flex justify-end">
                            <button
                                onClick={() => {
                                    setActiveCategory('all');
                                    setSearchQuery('');
                                    setPriceRange([0, 500]);
                                    setSelectedRating(0);
                                    setSelectedDuration('all');
                                }}
                                className="px-6 py-2 rounded-md font-medium transition-all"
                                style={{ backgroundColor: COLORS.lightAccent, color: COLORS.textDark }}
                            >
                                Reset Filters
                            </button>
                        </div>
                    </div>
                )}

                {/* Attractions Grid/List */}
                {currentItems.length > 0 ? (
                    <div className={viewMode === 'grid' 
                        ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" 
                        : "space-y-6"
                    }>
                        {currentItems.map(attraction => (
                            <div
                                key={attraction.id}
                                className={`rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 ${
                                    viewMode === 'list' ? 'flex flex-col md:flex-row' : ''
                                } ${attraction.featured ? 'ring-2' : ''}`}
                                style={{ 
                                    backgroundColor: 'white',
                                    ringColor: attraction.featured ? COLORS.accentGold : 'transparent'
                                }}
                            >
                                {/* Featured Badge */}
                                {attraction.featured && (
                                    <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full text-xs font-medium flex items-center space-x-1" 
                                         style={{ backgroundColor: COLORS.accentGold, color: COLORS.textDark }}>
                                        <Diamond className="h-3 w-3" />
                                        <span>Featured</span>
                                    </div>
                                )}
                                
                                {/* Discount Badge */}
                                {attraction.discount > 0 && (
                                    <div className="absolute top-4 right-4 z-10 px-3 py-1 rounded-full text-xs font-medium flex items-center space-x-1" 
                                         style={{ backgroundColor: COLORS.danger, color: COLORS.textWhite }}>
                                        <Zap className="h-3 w-3" />
                                        <span>{attraction.discount}% OFF</span>
                                    </div>
                                )}
                                
                                {/* Image */}
                                <div className={`relative ${viewMode === 'list' ? 'md:w-1/3' : ''}`}>
                                    <div className="h-64 md:h-full">
                                        <img 
                                            src={attraction.image} 
                                            alt={attraction.name} 
                                            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
                                        
                                        {/* Quick Actions */}
                                        <div className="absolute bottom-4 left-4 right-4 flex justify-between opacity-0 hover:opacity-100 transition-opacity duration-300">
                                            <button
                                                onClick={() => openQuickView(attraction)}
                                                className="p-2 rounded-full bg-white/90 text-gray-700 hover:bg-white transition-all"
                                            >
                                                <Info className="h-4 w-4" />
                                            </button>
                                            <div className="flex space-x-2">
                                                <button
                                                    onClick={() => toggleCompare(attraction.id)}
                                                    className={`p-2 rounded-full transition-all ${
                                                        compareList.includes(attraction.id)
                                                            ? 'bg-white text-blue-600'
                                                            : 'bg-white/90 text-gray-700 hover:bg-white'
                                                    }`}
                                                >
                                                    <Shuffle className="h-4 w-4" />
                                                </button>
                                                <button
                                                    onClick={() => toggleFavorite(attraction.id)}
                                                    className={`p-2 rounded-full transition-all ${
                                                        favorites.includes(attraction.id)
                                                            ? 'bg-white text-red-500'
                                                            : 'bg-white/90 text-gray-700 hover:bg-white'
                                                    }`}
                                                >
                                                    <Heart className={`h-4 w-4 ${favorites.includes(attraction.id) ? 'fill-current' : ''}`} />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                
                                {/* Content */}
                                <div className={`p-6 ${viewMode === 'list' ? 'md:w-2/3' : ''}`}>
                                    {/* Header */}
                                    <div className="flex justify-between items-start mb-3">
                                        <div>
                                            <h3 className="text-xl font-bold mb-1" style={{ color: COLORS.textDark }}>
                                                {attraction.name}
                                            </h3>
                                            <div className="flex items-center space-x-3 text-sm" style={{ color: COLORS.textMuted }}>
                                                <div className="flex items-center space-x-1">
                                                    <MapPin className="h-4 w-4" />
                                                    <span>{attraction.location}</span>
                                                </div>
                                                <div className="flex items-center space-x-1">
                                                    <Clock className="h-4 w-4" />
                                                    <span>{attraction.duration}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <div className="flex items-center space-x-1">
                                                <Star className="h-4 w-4 fill-current" style={{ color: COLORS.accentGold }} />
                                                <span className="font-medium" style={{ color: COLORS.textDark }}>
                                                    {attraction.rating}
                                                </span>
                                                <span className="text-sm" style={{ color: COLORS.textMuted }}>
                                                    ({attraction.reviews})
                                                </span>
                                            </div>
                                            <div className="flex items-center space-x-1 mt-1">
                                                {attraction.provider.verified && (
                                                    <Shield className="h-3 w-3" style={{ color: COLORS.success }} />
                                                )}
                                                <span className="text-xs" style={{ color: COLORS.textMuted }}>
                                                    {attraction.provider.name}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    
                                    {/* Description */}
                                    <p className="mb-4 line-clamp-2" style={{ color: COLORS.textMuted }}>
                                        {attraction.description}
                                    </p>
                                    
                                    {/* Tags */}
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {attraction.tags.slice(0, 3).map((tag, index) => (
                                            <span 
                                                key={index} 
                                                className="px-2 py-1 rounded-full text-xs"
                                                style={{ backgroundColor: COLORS.lightAccent, color: COLORS.textMuted }}
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                        {attraction.tags.length > 3 && (
                                            <span className="text-xs" style={{ color: COLORS.textMuted }}>
                                                +{attraction.tags.length - 3} more
                                            </span>
                                        )}
                                    </div>
                                    
                                    {/* Highlights */}
                                    <div className="mb-4">
                                        <div className="flex flex-wrap gap-2">
                                            {attraction.highlights.slice(0, 3).map((highlight, index) => (
                                                <div key={index} className="flex items-center space-x-1 text-sm" style={{ color: COLORS.textMuted }}>
                                                    <Check className="h-3 w-3" style={{ color: COLORS.success }} />
                                                    <span>{highlight}</span>
                                                </div>
                                            ))}
                                            {attraction.highlights.length > 3 && (
                                                <span className="text-sm" style={{ color: COLORS.textMuted }}>
                                                    +{attraction.highlights.length - 3} more
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                    
                                    {/* Footer */}
                                    <div className="flex justify-between items-center pt-4 border-t" style={{ borderColor: COLORS.lightAccent }}>
                                        <div>
                                            <div className="flex items-baseline space-x-2">
                                                {attraction.discount > 0 && (
                                                    <span className="text-sm line-through" style={{ color: COLORS.textMuted }}>
                                                        ${attraction.originalPrice}
                                                    </span>
                                                )}
                                                <div className="text-2xl font-bold" style={{ color: COLORS.primaryDark }}>
                                                    ${attraction.price}
                                                </div>
                                            </div>
                                            <div className="text-sm" style={{ color: COLORS.textMuted }}>
                                                per person
                                            </div>
                                        </div>
                                        <div className="flex space-x-2">
                                            <button
                                                className="p-2 rounded-full transition-all"
                                                style={{ backgroundColor: COLORS.lightAccent }}
                                            >
                                                <Share2 className="h-4 w-4" style={{ color: COLORS.textMuted }} />
                                            </button>
                                            <button
                                                className="px-4 py-2 rounded-md font-medium transition-all hover:shadow-md"
                                                style={{ backgroundColor: COLORS.accentGold, color: COLORS.textDark }}
                                            >
                                                Book Now
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-12">
                        <div className="flex justify-center mb-4">
                            <div className="p-4 rounded-full" style={{ backgroundColor: COLORS.lightAccent }}>
                                <Search className="h-8 w-8" style={{ color: COLORS.textMuted }} />
                            </div>
                        </div>
                        <h3 className="text-xl font-semibold mb-2" style={{ color: COLORS.textDark }}>
                            No attractions found
                        </h3>
                        <p className="mb-6" style={{ color: COLORS.textMuted }}>
                            Try adjusting your filters or search criteria
                        </p>
                        <button
                            onClick={() => {
                                setActiveCategory('all');
                                setSearchQuery('');
                                setPriceRange([0, 500]);
                                setSelectedRating(0);
                                setSelectedDuration('all');
                            }}
                            className="px-6 py-2 rounded-md font-medium transition-all"
                            style={{ backgroundColor: COLORS.accentGold, color: COLORS.textDark }}
                        >
                            Reset Filters
                        </button>
                    </div>
                )}
                
                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="flex justify-center mt-8">
                        <div className="flex items-center space-x-2">
                            <button
                                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                                disabled={currentPage === 1}
                                className={`p-2 rounded-lg transition-all ${
                                    currentPage === 1
                                        ? 'text-gray-400 cursor-not-allowed'
                                        : 'text-gray-700 hover:bg-gray-100'
                                }`}
                                style={{ backgroundColor: currentPage === 1 ? COLORS.lightAccent : 'transparent' }}
                            >
                                <ChevronLeft className="h-5 w-5" />
                            </button>
                            
                            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                                <button
                                    key={page}
                                    onClick={() => setCurrentPage(page)}
                                    className={`w-10 h-10 rounded-lg font-medium transition-all ${
                                        currentPage === page
                                            ? 'text-white'
                                            : 'text-gray-700 hover:bg-gray-100'
                                    }`}
                                    style={{ 
                                        backgroundColor: currentPage === page ? COLORS.primaryDark : 'transparent'
                                    }}
                                >
                                    {page}
                                </button>
                            ))}
                            
                            <button
                                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                                disabled={currentPage === totalPages}
                                className={`p-2 rounded-lg transition-all ${
                                    currentPage === totalPages
                                        ? 'text-gray-400 cursor-not-allowed'
                                        : 'text-gray-700 hover:bg-gray-100'
                                }`}
                                style={{ backgroundColor: currentPage === totalPages ? COLORS.lightAccent : 'transparent' }}
                            >
                                <ChevronRight className="h-5 w-5" />
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Quick View Modal */}
            {showQuickView && activeAttraction && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ backgroundColor: COLORS.overlay }}>
                    <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                        <div className="relative">
                            <button
                                onClick={() => setShowQuickView(false)}
                                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/90 text-gray-700 hover:bg-white transition-all"
                            >
                                <X className="h-5 w-5" />
                            </button>
                            
                            <div className="h-64 md:h-80">
                                <img 
                                    src={activeAttraction.image} 
                                    alt={activeAttraction.name} 
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </div>
                        
                        <div className="p-6">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h2 className="text-2xl font-bold mb-2" style={{ color: COLORS.textDark }}>
                                        {activeAttraction.name}
                                    </h2>
                                    <div className="flex items-center space-x-4 text-sm" style={{ color: COLORS.textMuted }}>
                                        <div className="flex items-center space-x-1">
                                            <MapPin className="h-4 w-4" />
                                            <span>{activeAttraction.location}</span>
                                        </div>
                                        <div className="flex items-center space-x-1">
                                            <Clock className="h-4 w-4" />
                                            <span>{activeAttraction.duration}</span>
                                        </div>
                                        <div className="flex items-center space-x-1">
                                            <Users className="h-4 w-4" />
                                            <span>{activeAttraction.groupSize}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="flex items-center space-x-1">
                                        <Star className="h-5 w-5 fill-current" style={{ color: COLORS.accentGold }} />
                                        <span className="font-bold text-lg" style={{ color: COLORS.textDark }}>
                                            {activeAttraction.rating}
                                        </span>
                                        <span className="text-sm" style={{ color: COLORS.textMuted }}>
                                            ({activeAttraction.reviews} reviews)
                                        </span>
                                    </div>
                                    <div className="flex items-center space-x-1 mt-1">
                                        {activeAttraction.provider.verified && (
                                            <Shield className="h-4 w-4" style={{ color: COLORS.success }} />
                                        )}
                                        <span className="text-sm" style={{ color: COLORS.textMuted }}>
                                            {activeAttraction.provider.name}
                                        </span>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="mb-6">
                                <h3 className="font-semibold mb-2" style={{ color: COLORS.textDark }}>About this experience</h3>
                                <p style={{ color: COLORS.textMuted }}>{activeAttraction.description}</p>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                                <div>
                                    <h3 className="font-semibold mb-3" style={{ color: COLORS.textDark }}>What's included</h3>
                                    <ul className="space-y-2">
                                        {activeAttraction.included.map((item, index) => (
                                            <li key={index} className="flex items-start space-x-2">
                                                <Check className="h-5 w-5 mt-0.5" style={{ color: COLORS.success }} />
                                                <span style={{ color: COLORS.textMuted }}>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                
                                <div>
                                    <h3 className="font-semibold mb-3" style={{ color: COLORS.textDark }}>What's not included</h3>
                                    <ul className="space-y-2">
                                        {activeAttraction.excluded.map((item, index) => (
                                            <li key={index} className="flex items-start space-x-2">
                                                <X className="h-5 w-5 mt-0.5" style={{ color: COLORS.danger }} />
                                                <span style={{ color: COLORS.textMuted }}>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                            
                            <div className="flex justify-between items-center pt-4 border-t" style={{ borderColor: COLORS.lightAccent }}>
                                <div>
                                    <div className="flex items-baseline space-x-2">
                                        {activeAttraction.discount > 0 && (
                                            <span className="text-lg line-through" style={{ color: COLORS.textMuted }}>
                                                ${activeAttraction.originalPrice}
                                            </span>
                                        )}
                                        <div className="text-3xl font-bold" style={{ color: COLORS.primaryDark }}>
                                            ${activeAttraction.price}
                                        </div>
                                    </div>
                                    <div className="text-sm" style={{ color: COLORS.textMuted }}>
                                        per person
                                    </div>
                                </div>
                                <div className="flex space-x-3">
                                    <button
                                        onClick={() => toggleFavorite(activeAttraction.id)}
                                        className={`p-3 rounded-full transition-all ${
                                            favorites.includes(activeAttraction.id)
                                                ? 'bg-white text-red-500 border border-red-500'
                                                : 'bg-white text-gray-700 border border-gray-300 hover:border-gray-400'
                                        }`}
                                    >
                                        <Heart className={`h-5 w-5 ${favorites.includes(activeAttraction.id) ? 'fill-current' : ''}`} />
                                    </button>
                                    <button
                                        className="px-6 py-3 rounded-md font-medium transition-all"
                                        style={{ backgroundColor: COLORS.accentGold, color: COLORS.textDark }}
                                    >
                                        Book Now
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Compare Modal */}
            {showCompare && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ backgroundColor: COLORS.overlay }}>
                    <div className="bg-white rounded-xl max-w-6xl w-full max-h-[90vh] overflow-y-auto">
                        <div className="p-6 border-b flex justify-between items-center" style={{ borderColor: COLORS.lightAccent }}>
                            <h2 className="text-2xl font-bold" style={{ color: COLORS.textDark }}>
                                Compare Attractions ({compareList.length})
                            </h2>
                            <button
                                onClick={() => setShowCompare(false)}
                                className="p-2 rounded-full bg-gray-100 text-gray-700 hover:bg-gray-200 transition-all"
                            >
                                <X className="h-5 w-5" />
                            </button>
                        </div>
                        
                        <div className="p-6">
                            {compareList.length >= 2 ? (
                                <div className="overflow-x-auto">
                                    <table className="w-full">
                                        <thead>
                                            <tr style={{ borderBottom: `1px solid ${COLORS.lightAccent}` }}>
                                                <th className="text-left py-3 px-4" style={{ color: COLORS.textDark }}>Feature</th>
                                                {compareList.map(id => {
                                                    const attraction = attractions.find(a => a.id === id);
                                                    return (
                                                        <th key={id} className="text-left py-3 px-4" style={{ color: COLORS.textDark }}>
                                                            {attraction.name}
                                                        </th>
                                                    );
                                                })}
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr style={{ borderBottom: `1px solid ${COLORS.lightAccent}` }}>
                                                <td className="py-3 px-4 font-medium" style={{ color: COLORS.textDark }}>Image</td>
                                                {compareList.map(id => {
                                                    const attraction = attractions.find(a => a.id === id);
                                                    return (
                                                        <td key={id} className="py-3 px-4">
                                                            <img 
                                                                src={attraction.image} 
                                                                alt={attraction.name} 
                                                                className="w-24 h-16 object-cover rounded"
                                                            />
                                                        </td>
                                                    );
                                                })}
                                            </tr>
                                            <tr style={{ borderBottom: `1px solid ${COLORS.lightAccent}` }}>
                                                <td className="py-3 px-4 font-medium" style={{ color: COLORS.textDark }}>Price</td>
                                                {compareList.map(id => {
                                                    const attraction = attractions.find(a => a.id === id);
                                                    return (
                                                        <td key={id} className="py-3 px-4 font-bold" style={{ color: COLORS.primaryDark }}>
                                                            ${attraction.price}
                                                        </td>
                                                    );
                                                })}
                                            </tr>
                                            <tr style={{ borderBottom: `1px solid ${COLORS.lightAccent}` }}>
                                                <td className="py-3 px-4 font-medium" style={{ color: COLORS.textDark }}>Rating</td>
                                                {compareList.map(id => {
                                                    const attraction = attractions.find(a => a.id === id);
                                                    return (
                                                        <td key={id} className="py-3 px-4">
                                                            <div className="flex items-center space-x-1">
                                                                <Star className="h-4 w-4 fill-current" style={{ color: COLORS.accentGold }} />
                                                                <span>{attraction.rating}</span>
                                                            </div>
                                                        </td>
                                                    );
                                                })}
                                            </tr>
                                            <tr style={{ borderBottom: `1px solid ${COLORS.lightAccent}` }}>
                                                <td className="py-3 px-4 font-medium" style={{ color: COLORS.textDark }}>Duration</td>
                                                {compareList.map(id => {
                                                    const attraction = attractions.find(a => a.id === id);
                                                    return (
                                                        <td key={id} className="py-3 px-4" style={{ color: COLORS.textMuted }}>
                                                            {attraction.duration}
                                                        </td>
                                                    );
                                                })}
                                            </tr>
                                            <tr style={{ borderBottom: `1px solid ${COLORS.lightAccent}` }}>
                                                <td className="py-3 px-4 font-medium" style={{ color: COLORS.textDark }}>Group Size</td>
                                                {compareList.map(id => {
                                                    const attraction = attractions.find(a => a.id === id);
                                                    return (
                                                        <td key={id} className="py-3 px-4" style={{ color: COLORS.textMuted }}>
                                                            {attraction.groupSize}
                                                        </td>
                                                    );
                                                })}
                                            </tr>
                                            <tr style={{ borderBottom: `1px solid ${COLORS.lightAccent}` }}>
                                                <td className="py-3 px-4 font-medium" style={{ color: COLORS.textDark }}>Difficulty</td>
                                                {compareList.map(id => {
                                                    const attraction = attractions.find(a => a.id === id);
                                                    return (
                                                        <td key={id} className="py-3 px-4" style={{ color: COLORS.textMuted }}>
                                                            {attraction.difficulty}
                                                        </td>
                                                    );
                                                })}
                                            </tr>
                                            <tr>
                                                <td className="py-3 px-4 font-medium" style={{ color: COLORS.textDark }}>Highlights</td>
                                                {compareList.map(id => {
                                                    const attraction = attractions.find(a => a.id === id);
                                                    return (
                                                        <td key={id} className="py-3 px-4">
                                                            <ul className="space-y-1">
                                                                {attraction.highlights.slice(0, 3).map((highlight, index) => (
                                                                    <li key={index} className="flex items-center space-x-1 text-sm">
                                                                        <Check className="h-3 w-3" style={{ color: COLORS.success }} />
                                                                        <span style={{ color: COLORS.textMuted }}>{highlight}</span>
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        </td>
                                                    );
                                                })}
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            ) : (
                                <div className="text-center py-12">
                                    <p className="mb-4" style={{ color: COLORS.textMuted }}>
                                        Add at least 2 attractions to compare
                                    </p>
                                    <button
                                        onClick={() => setShowCompare(false)}
                                        className="px-6 py-2 rounded-md font-medium transition-all"
                                        style={{ backgroundColor: COLORS.accentGold, color: COLORS.textDark }}
                                    >
                                        Continue Browsing
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Newsletter Section */}
            <div className="mt-16 py-12" style={{ backgroundColor: COLORS.primaryDark }}>
                <div className="container mx-auto px-4 text-center">
                    <div className="flex justify-center mb-4">
                        <div className="p-3 rounded-full" style={{ backgroundColor: COLORS.accentGold }}>
                            <Sparkles className="h-6 w-6" style={{ color: COLORS.textDark }} />
                        </div>
                    </div>
                    <h2 className="text-3xl font-bold text-white mb-4">Get Exclusive Travel Deals</h2>
                    <p className="text-white/80 mb-8 max-w-2xl mx-auto">
                        Subscribe to our newsletter and receive special offers, travel inspiration, and insider tips
                    </p>
                    <div className="max-w-md mx-auto flex flex-col sm:flex-row gap-4">
                        <input
                            type="email"
                            placeholder="Your email address"
                            className="flex-1 px-4 py-3 rounded-lg focus:outline-none focus:ring-2"
                            style={{ backgroundColor: 'rgba(255, 255, 255, 0.9)', focusRingColor: COLORS.accentGold }}
                        />
                        <button
                            className="px-6 py-3 rounded-lg font-medium transition-all hover:shadow-md"
                            style={{ backgroundColor: COLORS.accentGold, color: COLORS.textDark }}
                        >
                            Subscribe
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}