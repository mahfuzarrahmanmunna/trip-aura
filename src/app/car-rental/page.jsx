"use client";
import { useState, useEffect, useMemo, useRef } from 'react';
import Head from 'next/head';
import {
    Search, Filter, Heart, Star, MapPin,
    Calendar, Clock, Users, ChevronDown, X, Check,
    ArrowRight, TrendingUp, Award, Grid, List,
    AlertCircle, RefreshCw, Bookmark, Share2,
    Plane, Hotel, Mountain, Umbrella, Building, Trees,
    Sparkles, Zap, Globe, Camera, Compass, ArrowUp,
    Menu, Facebook, Twitter, Instagram, Youtube, Mail,
    Phone, Send, Shield, DollarSign, Map, ChevronLeft,
    ChevronRight, Info, User, Lock, CreditCard, Wifi,
    Car, Coffee, Dumbbell, Baby, PawPrint, Smoking,
    SmokingOff, Wind, Sun, Cloud, CloudRain, Fuel,
    Settings, Gauge, Luggage, Navigation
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
    info: '#17a2b8'
};

export default function CarRentalPage() {
    // State for cars data
    const [cars, setCars] = useState([]);
    const [carTypes, setCarTypes] = useState([]);
    const [locations, setLocations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [featuredCars, setFeaturedCars] = useState([]);

    // State for UI interactions
    const [searchTerm, setSearchTerm] = useState('');
    const [showFilters, setShowFilters] = useState(false);
    const [priceRange, setPriceRange] = useState([0, 200]);
    const [carType, setCarType] = useState('any');
    const [transmission, setTransmission] = useState('any');
    const [fuelType, setFuelType] = useState('any');
    const [location, setLocation] = useState('any');
    const [viewMode, setViewMode] = useState('grid');
    const [sortBy, setSortBy] = useState('recommended');
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(9);
    const [selectedCar, setSelectedCar] = useState(null);
    const [showCarDetails, setShowCarDetails] = useState(false);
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
    const carsRef = useRef(null);
    const statsRef = useRef(null);

    // State for filters
    const [filters, setFilters] = useState({
        priceRange: [0, 200],
        carType: 'any',
        transmission: 'any',
        fuelType: 'any',
        location: 'any',
        rating: 0,
        seats: 'any',
        features: []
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
            const carsData = [
                {
                    id: 1,
                    make: 'Toyota',
                    model: 'Camry',
                    year: 2023,
                    price: 65,
                    original_price: 85,
                    discount: 24,
                    rating: 4.8,
                    reviews: 127,
                    image: 'https://picsum.photos/seed/camry/400/300.jpg',
                    description: 'Comfortable and reliable sedan with excellent fuel economy and modern features.',
                    car_type: 'sedan',
                    transmission: 'automatic',
                    fuel_type: 'hybrid',
                    seats: 5,
                    luggage_capacity: '3 large bags',
                    features: ['GPS Navigation', 'Bluetooth', 'USB Charging', 'Cruise Control', 'Backup Camera'],
                    availability: 'Available now',
                    location: 'San Francisco Airport',
                    featured: true,
                    trending: false,
                    tags: ['Economy', 'Comfortable', 'Fuel Efficient'],
                    mileage: 'unlimited',
                    insurance: 'Basic insurance included',
                    fuel_policy: 'Full-to-full',
                    cancellation: 'Free cancellation up to 24 hours',
                    age_requirement: '25+ years',
                    deposit: '$300',
                    specifications: {
                        engine: '2.5L Hybrid',
                        horsepower: '208 hp',
                        acceleration: '0-60 mph in 8.3 sec',
                        fuel_economy: '52 MPG combined',
                        dimensions: 'L: 192.1" W: 72.4" H: 56.9"'
                    }
                },
                {
                    id: 2,
                    make: 'Ford',
                    model: 'Explorer',
                    year: 2023,
                    price: 95,
                    original_price: 120,
                    discount: 21,
                    rating: 4.7,
                    reviews: 98,
                    image: 'https://picsum.photos/seed/explorer/400/300.jpg',
                    description: 'Spacious SUV perfect for families and groups, with advanced safety features.',
                    car_type: 'suv',
                    transmission: 'automatic',
                    fuel_type: 'gasoline',
                    seats: 7,
                    luggage_capacity: '5 large bags',
                    features: ['GPS Navigation', 'Bluetooth', 'USB Charging', 'Cruise Control', 'Backup Camera', 'Third Row Seating'],
                    availability: 'Available now',
                    location: 'Los Angeles Airport',
                    featured: true,
                    trending: true,
                    tags: ['Family', 'Spacious', 'All-Wheel Drive'],
                    mileage: 'unlimited',
                    insurance: 'Basic insurance included',
                    fuel_policy: 'Full-to-full',
                    cancellation: 'Free cancellation up to 24 hours',
                    age_requirement: '25+ years',
                    deposit: '$500',
                    specifications: {
                        engine: '2.3L EcoBoost',
                        horsepower: '300 hp',
                        acceleration: '0-60 mph in 6.8 sec',
                        fuel_economy: '24 MPG combined',
                        dimensions: 'L: 198.8" W: 78.9" H: 70.0"'
                    }
                },
                {
                    id: 3,
                    make: 'Tesla',
                    model: 'Model 3',
                    year: 2023,
                    price: 120,
                    original_price: 150,
                    discount: 20,
                    rating: 4.9,
                    reviews: 156,
                    image: 'https://picsum.photos/seed/tesla3/400/300.jpg',
                    description: 'High-performance electric sedan with cutting-edge technology and autopilot features.',
                    car_type: 'sedan',
                    transmission: 'automatic',
                    fuel_type: 'electric',
                    seats: 5,
                    luggage_capacity: '3 large bags',
                    features: ['Autopilot', 'GPS Navigation', 'Bluetooth', 'USB Charging', 'Premium Audio', 'Touchscreen Display'],
                    availability: 'Available now',
                    location: 'New York City',
                    featured: true,
                    trending: true,
                    tags: ['Electric', 'Luxury', 'High-Tech'],
                    mileage: '250 miles/day',
                    insurance: 'Premium insurance included',
                    fuel_policy: 'Charged to 80%',
                    cancellation: 'Free cancellation up to 48 hours',
                    age_requirement: '25+ years',
                    deposit: '$750',
                    specifications: {
                        engine: 'Electric Motor',
                        horsepower: '283 hp',
                        acceleration: '0-60 mph in 5.8 sec',
                        fuel_economy: '132 MPGe combined',
                        dimensions: 'L: 184.8" W: 72.8" H: 56.8"'
                    }
                },
                {
                    id: 4,
                    make: 'Jeep',
                    model: 'Wrangler',
                    year: 2023,
                    price: 110,
                    original_price: 140,
                    discount: 21,
                    rating: 4.6,
                    reviews: 89,
                    image: 'https://picsum.photos/seed/wrangler/400/300.jpg',
                    description: 'Perfect for off-road adventures and exploring rugged terrain with confidence.',
                    car_type: 'suv',
                    transmission: 'manual',
                    fuel_type: 'gasoline',
                    seats: 4,
                    luggage_capacity: '2 large bags',
                    features: ['4WD System', 'GPS Navigation', 'Bluetooth', 'USB Charging', 'Removable Roof'],
                    availability: 'Available now',
                    location: 'Denver Airport',
                    featured: false,
                    trending: true,
                    tags: ['Off-Road', 'Adventure', '4WD'],
                    mileage: 'unlimited',
                    insurance: 'Basic insurance included',
                    fuel_policy: 'Full-to-full',
                    cancellation: 'Free cancellation up to 24 hours',
                    age_requirement: '25+ years',
                    deposit: '$500',
                    specifications: {
                        engine: '3.6L V6',
                        horsepower: '285 hp',
                        acceleration: '0-60 mph in 6.1 sec',
                        fuel_economy: '22 MPG combined',
                        dimensions: 'L: 166.8" W: 73.8" H: 73.6"'
                    }
                },
                {
                    id: 5,
                    make: 'BMW',
                    model: '3 Series',
                    year: 2023,
                    price: 105,
                    original_price: 130,
                    discount: 19,
                    rating: 4.8,
                    reviews: 112,
                    image: 'https://picsum.photos/seed/bmw3/400/300.jpg',
                    description: 'Luxury sports sedan with exceptional performance and premium interior.',
                    car_type: 'sedan',
                    transmission: 'automatic',
                    fuel_type: 'gasoline',
                    seats: 5,
                    luggage_capacity: '3 large bags',
                    features: ['GPS Navigation', 'Bluetooth', 'USB Charging', 'Cruise Control', 'Premium Audio', 'Leather Seats'],
                    availability: 'Available now',
                    location: 'Miami Airport',
                    featured: true,
                    trending: false,
                    tags: ['Luxury', 'Performance', 'Premium'],
                    mileage: 'unlimited',
                    insurance: 'Premium insurance included',
                    fuel_policy: 'Full-to-full',
                    cancellation: 'Free cancellation up to 48 hours',
                    age_requirement: '25+ years',
                    deposit: '$600',
                    specifications: {
                        engine: '2.0L Turbocharged',
                        horsepower: '255 hp',
                        acceleration: '0-60 mph in 5.6 sec',
                        fuel_economy: '29 MPG combined',
                        dimensions: 'L: 185.7" W: 71.9" H: 56.8"'
                    }
                },
                {
                    id: 6,
                    make: 'Chevrolet',
                    model: 'Suburban',
                    year: 2023,
                    price: 125,
                    original_price: 160,
                    discount: 22,
                    rating: 4.5,
                    reviews: 76,
                    image: 'https://picsum.photos/seed/suburban/400/300.jpg',
                    description: 'Extra-large SUV with seating for up to 9 passengers and massive cargo space.',
                    car_type: 'suv',
                    transmission: 'automatic',
                    fuel_type: 'gasoline',
                    seats: 9,
                    luggage_capacity: '6 large bags',
                    features: ['GPS Navigation', 'Bluetooth', 'USB Charging', 'Cruise Control', 'Backup Camera', 'Entertainment System'],
                    availability: 'Available now',
                    location: 'Orlando Airport',
                    featured: false,
                    trending: false,
                    tags: ['Large SUV', 'Family', 'Extra Space'],
                    mileage: 'unlimited',
                    insurance: 'Basic insurance included',
                    fuel_policy: 'Full-to-full',
                    cancellation: 'Free cancellation up to 24 hours',
                    age_requirement: '25+ years',
                    deposit: '$600',
                    specifications: {
                        engine: '5.3L V8',
                        horsepower: '355 hp',
                        acceleration: '0-60 mph in 7.2 sec',
                        fuel_economy: '19 MPG combined',
                        dimensions: 'L: 225.2" W: 81.1" H: 75.7"'
                    }
                },
                {
                    id: 7,
                    make: 'Honda',
                    model: 'Civic',
                    year: 2023,
                    price: 55,
                    original_price: 70,
                    discount: 21,
                    rating: 4.7,
                    reviews: 134,
                    image: 'https://picsum.photos/seed/civic/400/300.jpg',
                    description: 'Compact and efficient car perfect for city driving and short trips.',
                    car_type: 'compact',
                    transmission: 'automatic',
                    fuel_type: 'gasoline',
                    seats: 5,
                    luggage_capacity: '2 large bags',
                    features: ['Bluetooth', 'USB Charging', 'Backup Camera', 'Fuel Efficient'],
                    availability: 'Available now',
                    location: 'Seattle Airport',
                    featured: false,
                    trending: true,
                    tags: ['Economy', 'Compact', 'Fuel Efficient'],
                    mileage: 'unlimited',
                    insurance: 'Basic insurance included',
                    fuel_policy: 'Full-to-full',
                    cancellation: 'Free cancellation up to 24 hours',
                    age_requirement: '21+ years',
                    deposit: '$300',
                    specifications: {
                        engine: '2.0L 4-Cylinder',
                        horsepower: '158 hp',
                        acceleration: '0-60 mph in 8.5 sec',
                        fuel_economy: '36 MPG combined',
                        dimensions: 'L: 182.7" W: 70.9" H: 55.7"'
                    }
                },
                {
                    id: 8,
                    make: 'Mercedes-Benz',
                    model: 'E-Class',
                    year: 2023,
                    price: 140,
                    original_price: 175,
                    discount: 20,
                    rating: 4.9,
                    reviews: 98,
                    image: 'https://picsum.photos/seed/eclass/400/300.jpg',
                    description: 'Ultimate luxury sedan with advanced technology and exceptional comfort.',
                    car_type: 'sedan',
                    transmission: 'automatic',
                    fuel_type: 'gasoline',
                    seats: 5,
                    luggage_capacity: '4 large bags',
                    features: ['GPS Navigation', 'Bluetooth', 'USB Charging', 'Cruise Control', 'Premium Audio', 'Leather Seats', 'Massage Seats'],
                    availability: 'Available now',
                    location: 'Las Vegas Airport',
                    featured: true,
                    trending: false,
                    tags: ['Luxury', 'Premium', 'Comfort'],
                    mileage: 'unlimited',
                    insurance: 'Premium insurance included',
                    fuel_policy: 'Full-to-full',
                    cancellation: 'Free cancellation up to 48 hours',
                    age_requirement: '25+ years',
                    deposit: '$800',
                    specifications: {
                        engine: '3.0L Turbocharged V6',
                        horsepower: '362 hp',
                        acceleration: '0-60 mph in 5.1 sec',
                        fuel_economy: '26 MPG combined',
                        dimensions: 'L: 194.3" W: 74.4" H: 57.8"'
                    }
                },
                {
                    id: 9,
                    make: 'Nissan',
                    model: 'Leaf',
                    year: 2023,
                    price: 75,
                    original_price: 95,
                    discount: 21,
                    rating: 4.6,
                    reviews: 67,
                    image: 'https://picsum.photos/seed/leaf/400/300.jpg',
                    description: 'Eco-friendly electric vehicle with impressive range and zero emissions.',
                    car_type: 'compact',
                    transmission: 'automatic',
                    fuel_type: 'electric',
                    seats: 5,
                    luggage_capacity: '3 large bags',
                    features: ['GPS Navigation', 'Bluetooth', 'USB Charging', 'Eco Mode', 'Regenerative Braking'],
                    availability: 'Available now',
                    location: 'Portland Airport',
                    featured: false,
                    trending: true,
                    tags: ['Electric', 'Eco-Friendly', 'Economy'],
                    mileage: '200 miles/day',
                    insurance: 'Basic insurance included',
                    fuel_policy: 'Charged to 80%',
                    cancellation: 'Free cancellation up to 24 hours',
                    age_requirement: '25+ years',
                    deposit: '$400',
                    specifications: {
                        engine: 'Electric Motor',
                        horsepower: '147 hp',
                        acceleration: '0-60 mph in 7.9 sec',
                        fuel_economy: '111 MPGe combined',
                        dimensions: 'L: 176.4" W: 70.5" H: 61.4"'
                    }
                }
            ];

            setCars(carsData);
            setFeaturedCars(carsData.filter(car => car.featured));

            setCarTypes([
                { id: 1, name: 'Sedan' },
                { id: 2, name: 'SUV' },
                { id: 3, name: 'Compact' },
                { id: 4, name: 'Luxury' },
                { id: 5, name: 'Convertible' },
                { id: 6, name: 'Van' }
            ]);

            setLocations([
                { id: 1, name: 'San Francisco Airport' },
                { id: 2, name: 'Los Angeles Airport' },
                { id: 3, name: 'New York City' },
                { id: 4, name: 'Denver Airport' },
                { id: 5, name: 'Miami Airport' },
                { id: 6, name: 'Orlando Airport' },
                { id: 7, name: 'Seattle Airport' },
                { id: 8, name: 'Las Vegas Airport' },
                { id: 9, name: 'Portland Airport' }
            ]);

            setLoading(false);
        }, 1000);
    }, []);

    // Add/remove car from wishlist
    const toggleWishlist = (carId) => {
        if (wishlist.includes(carId)) {
            setWishlist(wishlist.filter(id => id !== carId));
        } else {
            setWishlist([...wishlist, carId]);
        }
    };

    // Add/remove car from comparison list
    const toggleComparison = (carId) => {
        if (comparisonList.includes(carId)) {
            setComparisonList(comparisonList.filter(id => id !== carId));
        } else {
            if (comparisonList.length >= 3) {
                alert('You can compare up to 3 cars at a time');
                return;
            }
            setComparisonList([...comparisonList, carId]);
        }
    };

    // Filter cars based on search and filters
    const filteredCars = useMemo(() => {
        let result = [...cars];

        if (activeTab === 'featured') {
            result = result.filter(car => car.featured);
        } else if (activeTab === 'trending') {
            result = result.filter(car => car.trending);
        }

        if (searchTerm) {
            result = result.filter(car =>
                car.make.toLowerCase().includes(searchTerm.toLowerCase()) ||
                car.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
                car.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
                (car.tags && car.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase())))
            );
        }

        result = result.filter(car =>
            car.price >= filters.priceRange[0] && car.price <= filters.priceRange[1]
        );

        if (filters.carType !== 'any') {
            result = result.filter(car => car.car_type === filters.carType);
        }

        if (filters.transmission !== 'any') {
            result = result.filter(car => car.transmission === filters.transmission);
        }

        if (filters.fuelType !== 'any') {
            result = result.filter(car => car.fuel_type === filters.fuelType);
        }

        if (filters.location !== 'any') {
            result = result.filter(car =>
                car.location.includes(locations.find(l => l.id === parseInt(filters.location))?.name || '')
            );
        }

        if (filters.rating > 0) {
            result = result.filter(car => car.rating >= filters.rating);
        }

        if (filters.seats !== 'any') {
            const minSeats = parseInt(filters.seats);
            result = result.filter(car => car.seats >= minSeats);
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
            case 'recommended':
            default:
                break;
        }

        return result;
    }, [cars, searchTerm, filters, sortBy, locations, activeTab]);

    // Pagination
    const totalPages = Math.ceil(filteredCars.length / itemsPerPage);
    const paginatedCars = useMemo(() => {
        const startIndex = (currentPage - 1) * itemsPerPage;
        return filteredCars.slice(startIndex, startIndex + itemsPerPage);
    }, [filteredCars, currentPage, itemsPerPage]);

    // Get car icon based on car type
    const getCarIcon = (carType) => {
        switch (carType) {
            case 'sedan': return <Car className="h-5 w-5" />;
            case 'suv': return <Car className="h-5 w-5" />;
            case 'compact': return <Car className="h-5 w-5" />;
            case 'luxury': return <Car className="h-5 w-5" />;
            case 'convertible': return <Car className="h-5 w-5" />;
            case 'van': return <Car className="h-5 w-5" />;
            default: return <Car className="h-5 w-5" />;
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

    // Handle car details view
    const viewCarDetails = (car) => {
        setSelectedCar(car);
        setShowCarDetails(true);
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
                <title>DriveAway - Premium Car Rentals</title>
                <meta name="description" content="Find the perfect rental car for your journey" />
                <link rel="icon" href="/favicon.ico" />
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
                <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
            </Head>

            {/* Hero Section with Glass Morphism Background */}
            <section ref={heroRef} id="home" className="relative pt-40 pb-20 px-6 overflow-hidden" style={{
                background: 'linear-gradient(135deg, rgba(26, 58, 54, 0.9), rgba(42, 90, 82, 0.8)), url("https://picsum.photos/seed/cars/1920/800.jpg")',
                backgroundSize: 'cover',
                backgroundPosition: 'center'
            }}>
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-20"></div>
                <div className="container mx-auto text-center relative z-10">
                    <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-white" style={{
                        fontFamily: 'Playfair Display, serif',
                        textShadow: '0 2px 10px rgba(0,0,0,0.2)'
                    }}>
                        Drive Your Journey
                    </h1>
                    <p className="text-lg sm:text-xl md:text-2xl mb-10 max-w-3xl mx-auto text-white" style={{
                        fontFamily: 'Inter, sans-serif',
                        textShadow: '0 1px 5px rgba(0,0,0,0.2)'
                    }}>
                        Find the perfect rental car for your next adventure, from economy to luxury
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
                                placeholder="Search for make, model, or location..."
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
                            { name: 'Economy', icon: <DollarSign className="h-4 w-4" /> },
                            { name: 'SUV', icon: <Car className="h-4 w-4" /> },
                            { name: 'Luxury', icon: <Sparkles className="h-4 w-4" /> },
                            { name: 'Electric', icon: <Zap className="h-4 w-4" /> },
                            { name: 'Convertible', icon: <Sun className="h-4 w-4" /> },
                            { name: 'Van', icon: <Users className="h-4 w-4" /> }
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
                            { value: '500+', label: 'Vehicles' },
                            { value: '50+', label: 'Locations' },
                            { value: '100K+', label: 'Happy Customers' },
                            { value: '4.8/5', label: 'Average Rating' }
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
                                    {tab === 'all' ? 'All Cars' : tab === 'featured' ? 'Featured' : 'Trending'}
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
                                {Object.values(filters).filter(v => v !== 'any' && v !== 0 && v !== null && (Array.isArray(v) ? v.length > 0 : true)).length > 0 && (
                                    <span className="ml-1 px-2 py-0.5 text-xs rounded-full" style={{ backgroundColor: COLORS.accentGold, color: COLORS.textDark }}>
                                        {Object.values(filters).filter(v => v !== 'any' && v !== 0 && v !== null && (Array.isArray(v) ? v.length > 0 : true)).length}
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
                            <span className="hidden sm:inline">{filteredCars.length} cars found</span>
                            <span className="sm:hidden">{filteredCars.length} results</span>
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
                                <h3 className="text-lg font-semibold" style={{ color: COLORS.primaryDark }}>Filter Your Car</h3>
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
                                            Up to ${filters.priceRange[1]}/day
                                        </span>
                                    </label>
                                    <div className="relative">
                                        <input
                                            type="range"
                                            min="0"
                                            max="200"
                                            value={filters.priceRange[1]}
                                            onChange={(e) => setFilters({ ...filters, priceRange: [filters.priceRange[0], parseInt(e.target.value)] })}
                                            className="w-full h-2 rounded-lg appearance-none cursor-pointer"
                                            style={{
                                                background: `linear-gradient(to right, ${COLORS.accentGold} 0%, ${COLORS.accentGold} ${filters.priceRange[1] / 2}%, #e2e8f0 ${filters.priceRange[1] / 2}%, #e2e8f0 100%)`,
                                            }}
                                        />
                                        <div className="flex justify-between text-xs mt-1" style={{ color: COLORS.textMuted }}>
                                            <span>$0</span>
                                            <span>$200</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="block text-sm font-medium" style={{ color: COLORS.textDark }}>Car Type</label>
                                    <div className="relative">
                                        <select
                                            value={filters.carType}
                                            onChange={(e) => setFilters({ ...filters, carType: e.target.value })}
                                            className="w-full px-3 py-2 pr-8 border rounded-lg focus:outline-none focus:ring-2 focus:ring-opacity-50 appearance-none"
                                            style={{
                                                background: 'rgba(255, 255, 255, 0.7)',
                                                backdropFilter: 'blur(10px)',
                                                border: '1px solid rgba(255, 255, 255, 0.5)',
                                                focusRingColor: COLORS.accentGold
                                            }}
                                        >
                                            <option value="any">Any Type</option>
                                            <option value="sedan">Sedan</option>
                                            <option value="suv">SUV</option>
                                            <option value="compact">Compact</option>
                                            <option value="luxury">Luxury</option>
                                            <option value="convertible">Convertible</option>
                                            <option value="van">Van</option>
                                        </select>
                                        <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                                            <ChevronDown className="h-4 w-4" style={{ color: COLORS.textMuted }} />
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="block text-sm font-medium" style={{ color: COLORS.textDark }}>Transmission</label>
                                    <div className="relative">
                                        <select
                                            value={filters.transmission}
                                            onChange={(e) => setFilters({ ...filters, transmission: e.target.value })}
                                            className="w-full px-3 py-2 pr-8 border rounded-lg focus:outline-none focus:ring-2 focus:ring-opacity-50 appearance-none"
                                            style={{
                                                background: 'rgba(255, 255, 255, 0.7)',
                                                backdropFilter: 'blur(10px)',
                                                border: '1px solid rgba(255, 255, 255, 0.5)',
                                                focusRingColor: COLORS.accentGold
                                            }}
                                        >
                                            <option value="any">Any Transmission</option>
                                            <option value="automatic">Automatic</option>
                                            <option value="manual">Manual</option>
                                        </select>
                                        <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                                            <ChevronDown className="h-4 w-4" style={{ color: COLORS.textMuted }} />
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="block text-sm font-medium" style={{ color: COLORS.textDark }}>Fuel Type</label>
                                    <div className="relative">
                                        <select
                                            value={filters.fuelType}
                                            onChange={(e) => setFilters({ ...filters, fuelType: e.target.value })}
                                            className="w-full px-3 py-2 pr-8 border rounded-lg focus:outline-none focus:ring-2 focus:ring-opacity-50 appearance-none"
                                            style={{
                                                background: 'rgba(255, 255, 255, 0.7)',
                                                backdropFilter: 'blur(10px)',
                                                border: '1px solid rgba(255, 255, 255, 0.5)',
                                                focusRingColor: COLORS.accentGold
                                            }}
                                        >
                                            <option value="any">Any Fuel Type</option>
                                            <option value="gasoline">Gasoline</option>
                                            <option value="diesel">Diesel</option>
                                            <option value="hybrid">Hybrid</option>
                                            <option value="electric">Electric</option>
                                        </select>
                                        <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                                            <ChevronDown className="h-4 w-4" style={{ color: COLORS.textMuted }} />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
                                <div className="space-y-2">
                                    <label className="block text-sm font-medium" style={{ color: COLORS.textDark }}>Location</label>
                                    <div className="relative">
                                        <select
                                            value={filters.location}
                                            onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                                            className="w-full px-3 py-2 pr-8 border rounded-lg focus:outline-none focus:ring-2 focus:ring-opacity-50 appearance-none"
                                            style={{
                                                background: 'rgba(255, 255, 255, 0.7)',
                                                backdropFilter: 'blur(10px)',
                                                border: '1px solid rgba(255, 255, 255, 0.5)',
                                                focusRingColor: COLORS.accentGold
                                            }}
                                        >
                                            <option value="any">Any Location</option>
                                            {locations.map(loc => (
                                                <option key={loc.id} value={loc.id}>{loc.name}</option>
                                            ))}
                                        </select>
                                        <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                                            <ChevronDown className="h-4 w-4" style={{ color: COLORS.textMuted }} />
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="block text-sm font-medium" style={{ color: COLORS.textDark }}>Minimum Seats</label>
                                    <div className="relative">
                                        <select
                                            value={filters.seats}
                                            onChange={(e) => setFilters({ ...filters, seats: e.target.value })}
                                            className="w-full px-3 py-2 pr-8 border rounded-lg focus:outline-none focus:ring-2 focus:ring-opacity-50 appearance-none"
                                            style={{
                                                background: 'rgba(255, 255, 255, 0.7)',
                                                backdropFilter: 'blur(10px)',
                                                border: '1px solid rgba(255, 255, 255, 0.5)',
                                                focusRingColor: COLORS.accentGold
                                            }}
                                        >
                                            <option value="any">Any Seats</option>
                                            <option value="2">2+ Seats</option>
                                            <option value="4">4+ Seats</option>
                                            <option value="5">5+ Seats</option>
                                            <option value="7">7+ Seats</option>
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

                                <div className="space-y-2">
                                    <label className="block text-sm font-medium" style={{ color: COLORS.textDark }}>Features</label>
                                    <div className="flex flex-wrap gap-2">
                                        {['GPS', 'Bluetooth', 'USB', 'Backup Camera'].map(feature => (
                                            <button
                                                key={feature}
                                                onClick={() => {
                                                    const newFeatures = filters.features.includes(feature)
                                                        ? filters.features.filter(f => f !== feature)
                                                        : [...filters.features, feature];
                                                    setFilters({ ...filters, features: newFeatures });
                                                }}
                                                className={`px-2 py-1 text-xs rounded-full transition ${filters.features.includes(feature) ? 'text-white' : ''}`}
                                                style={{
                                                    backgroundColor: filters.features.includes(feature) ? COLORS.primary : 'rgba(255, 255, 255, 0.5)',
                                                    border: '1px solid rgba(255, 255, 255, 0.3)',
                                                    color: filters.features.includes(feature) ? 'white' : COLORS.textMuted
                                                }}
                                            >
                                                {feature}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="mt-6 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
                                <div className="flex flex-wrap gap-2">
                                    {filters.carType !== 'any' && (
                                        <div className="flex items-center px-3 py-1 rounded-full text-xs" style={{ backgroundColor: COLORS.lightAccent, color: COLORS.textDark }}>
                                            Type: {filters.carType}
                                            <button
                                                onClick={() => setFilters({ ...filters, carType: 'any' })}
                                                className="ml-1"
                                                aria-label="Remove car type filter"
                                            >
                                                <X className="h-3 w-3" />
                                            </button>
                                        </div>
                                    )}
                                    {filters.transmission !== 'any' && (
                                        <div className="flex items-center px-3 py-1 rounded-full text-xs" style={{ backgroundColor: COLORS.lightAccent, color: COLORS.textDark }}>
                                            Transmission: {filters.transmission}
                                            <button
                                                onClick={() => setFilters({ ...filters, transmission: 'any' })}
                                                className="ml-1"
                                                aria-label="Remove transmission filter"
                                            >
                                                <X className="h-3 w-3" />
                                            </button>
                                        </div>
                                    )}
                                    {filters.fuelType !== 'any' && (
                                        <div className="flex items-center px-3 py-1 rounded-full text-xs" style={{ backgroundColor: COLORS.lightAccent, color: COLORS.textDark }}>
                                            Fuel: {filters.fuelType}
                                            <button
                                                onClick={() => setFilters({ ...filters, fuelType: 'any' })}
                                                className="ml-1"
                                                aria-label="Remove fuel type filter"
                                            >
                                                <X className="h-3 w-3" />
                                            </button>
                                        </div>
                                    )}
                                    {filters.location !== 'any' && (
                                        <div className="flex items-center px-3 py-1 rounded-full text-xs" style={{ backgroundColor: COLORS.lightAccent, color: COLORS.textDark }}>
                                            Location: {locations.find(l => l.id === parseInt(filters.location))?.name}
                                            <button
                                                onClick={() => setFilters({ ...filters, location: 'any' })}
                                                className="ml-1"
                                                aria-label="Remove location filter"
                                            >
                                                <X className="h-3 w-3" />
                                            </button>
                                        </div>
                                    )}
                                    {filters.seats !== 'any' && (
                                        <div className="flex items-center px-3 py-1 rounded-full text-xs" style={{ backgroundColor: COLORS.lightAccent, color: COLORS.textDark }}>
                                            Seats: {filters.seats}+
                                            <button
                                                onClick={() => setFilters({ ...filters, seats: 'any' })}
                                                className="ml-1"
                                                aria-label="Remove seats filter"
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
                                    {filters.features.length > 0 && (
                                        <div className="flex items-center px-3 py-1 rounded-full text-xs" style={{ backgroundColor: COLORS.lightAccent, color: COLORS.textDark }}>
                                            Features: {filters.features.length}
                                            <button
                                                onClick={() => setFilters({ ...filters, features: [] })}
                                                className="ml-1"
                                                aria-label="Remove features filter"
                                            >
                                                <X className="h-3 w-3" />
                                            </button>
                                        </div>
                                    )}
                                </div>

                                <button
                                    onClick={() => setFilters({
                                        priceRange: [0, 200],
                                        carType: 'any',
                                        transmission: 'any',
                                        fuelType: 'any',
                                        location: 'any',
                                        rating: 0,
                                        seats: 'any',
                                        features: []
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

            {/* Car Listings Section */}
            <section ref={carsRef} id="cars" className="container mx-auto px-4 py-12">
                <div className="text-center mb-12">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4" style={{
                        color: COLORS.primaryDark,
                        fontFamily: 'Playfair Display, serif'
                    }}>
                        Premium Car Rentals
                    </h2>
                    <p className="text-lg max-w-2xl mx-auto" style={{ color: COLORS.textMuted }}>
                        Choose from our wide selection of vehicles to make your journey memorable
                    </p>
                </div>

                {loading ? (
                    <div className="flex justify-center items-center py-12">
                        <RefreshCw className="h-8 w-8 animate-spin mr-2" style={{ color: COLORS.accentGold }} />
                        <span style={{ color: COLORS.textMuted }}>Loading cars...</span>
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
                ) : filteredCars.length === 0 ? (
                    <div className="text-center py-12">
                        <div className="rounded-full p-6 inline-flex mb-4" style={{ backgroundColor: 'rgba(0, 0, 0, 0.05)' }}>
                            <Search className="h-10 w-10" style={{ color: COLORS.textMuted }} />
                        </div>
                        <h3 className="text-xl font-semibold mb-2" style={{ color: COLORS.textDark }}>No cars found</h3>
                        <p className="mb-6" style={{ color: COLORS.textMuted }}>Try adjusting your search or filters to find what you're looking for.</p>
                        <button
                            onClick={() => {
                                setSearchTerm('');
                                setFilters({
                                    priceRange: [0, 200],
                                    carType: 'any',
                                    transmission: 'any',
                                    fuelType: 'any',
                                    location: 'any',
                                    rating: 0,
                                    seats: 'any',
                                    features: []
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
                                {paginatedCars.map(car => (
                                    <div key={car.id} className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2" style={{
                                        background: 'rgba(255, 255, 255, 0.7)',
                                        backdropFilter: 'blur(10px)',
                                        border: '1px solid rgba(255, 255, 255, 0.5)'
                                    }}>
                                        <div className="relative h-64 overflow-hidden">
                                            <img src={car.image} alt={`${car.make} ${car.model}`} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>

                                            {car.discount > 0 && (
                                                <div className="absolute top-4 left-4 text-white px-3 py-1 rounded-md text-sm font-semibold shadow-lg animate-pulse" style={{ backgroundColor: COLORS.danger }}>
                                                    {car.discount}% OFF
                                                </div>
                                            )}

                                            {car.featured && (
                                                <div className="absolute top-4 left-4 text-white px-3 py-1 rounded-md text-sm font-semibold shadow-lg flex items-center" style={{ backgroundColor: COLORS.accentGold }}>
                                                    <Sparkles className="h-4 w-4 mr-1" />
                                                    Featured
                                                </div>
                                            )}

                                            {car.trending && (
                                                <div className="absolute top-4 right-4 text-white px-3 py-1 rounded-md text-sm font-semibold shadow-lg flex items-center" style={{ backgroundColor: COLORS.warning }}>
                                                    <TrendingUp className="h-4 w-4 mr-1" />
                                                    Trending
                                                </div>
                                            )}

                                            <div className="absolute bottom-4 left-4 right-4 flex justify-between">
                                                <div className="flex items-center">
                                                    {[...Array(5)].map((_, i) => (
                                                        <Star key={i} className={`h-4 w-4 ${i < Math.floor(car.rating) ? 'text-yellow-400 fill-current' : 'text-white'}`} />
                                                    ))}
                                                    <span className="text-white ml-1 text-sm">{car.rating}</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="p-6">
                                            <div className="flex items-center justify-between mb-2">
                                                <h3 className="text-xl font-semibold" style={{ color: COLORS.primaryDark }}>{car.make} {car.model}</h3>
                                                <span className="text-sm px-2 py-1 rounded-full" style={{ backgroundColor: COLORS.lightAccent, color: COLORS.textMuted }}>
                                                    {car.year}
                                                </span>
                                            </div>

                                            <p className="text-sm flex items-center mb-3" style={{ color: COLORS.textMuted }}>
                                                {getCarIcon(car.car_type)}
                                                <MapPin className="h-3 w-3 mr-1 ml-1" />
                                                {car.location}
                                            </p>

                                            <div className="flex items-center space-x-4 mb-4 text-sm" style={{ color: COLORS.textMuted }}>
                                                <div className="flex items-center">
                                                    <Users className="h-3 w-3 mr-1" />
                                                    {car.seats} Seats
                                                </div>
                                                <div className="flex items-center">
                                                    <Fuel className="h-3 w-3 mr-1" />
                                                    {car.fuel_type}
                                                </div>
                                                <div className="flex items-center">
                                                    <Settings className="h-3 w-3 mr-1" />
                                                    {car.transmission}
                                                </div>
                                            </div>

                                            <p className="text-sm mb-4 line-clamp-2" style={{ color: COLORS.textMuted }}>{car.description}</p>

                                            {car.tags && (
                                                <div className="flex flex-wrap gap-2 mb-4">
                                                    {car.tags.slice(0, 2).map((tag, index) => (
                                                        <span key={index} className="text-xs px-2 py-1 rounded-full" style={{ backgroundColor: COLORS.lightAccent, color: COLORS.textMuted }}>
                                                            {tag}
                                                        </span>
                                                    ))}
                                                </div>
                                            )}

                                            <div className="border-t pt-4 flex justify-between items-center" style={{ borderColor: 'rgba(0, 0, 0, 0.1)' }}>
                                                <div>
                                                    {car.discount > 0 ? (
                                                        <>
                                                            <span className="text-sm line-through" style={{ color: COLORS.textMuted }}>{formatPrice(car.original_price)}</span>
                                                            <span className="text-xl font-bold ml-2" style={{ color: COLORS.primaryDark }}>{formatPrice(car.price)}</span>
                                                        </>
                                                    ) : (
                                                        <span className="text-xl font-bold" style={{ color: COLORS.primaryDark }}>{formatPrice(car.price)}</span>
                                                    )}
                                                    <span className="text-xs ml-1" style={{ color: COLORS.textMuted }}> per day</span>
                                                </div>

                                                <div className="flex space-x-2">
                                                    <button
                                                        onClick={() => toggleWishlist(car.id)}
                                                        className="p-2 rounded-full transition hover:bg-gray-100 transform hover:scale-110"
                                                        style={{ color: wishlist.includes(car.id) ? COLORS.danger : COLORS.textMuted }}
                                                    >
                                                        <Heart className={`h-4 w-4 ${wishlist.includes(car.id) ? 'fill-current' : ''}`} />
                                                    </button>
                                                    <button
                                                        onClick={() => toggleComparison(car.id)}
                                                        className="p-2 rounded-full transition hover:bg-gray-100 transform hover:scale-110"
                                                        style={{ color: comparisonList.includes(car.id) ? COLORS.accentGold : COLORS.textMuted }}
                                                    >
                                                        <Grid className="h-4 w-4" />
                                                    </button>
                                                    <button
                                                        onClick={() => viewCarDetails(car)}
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
                                {paginatedCars.map(car => (
                                    <div key={car.id} className="rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300" style={{
                                        background: 'rgba(255, 255, 255, 0.7)',
                                        backdropFilter: 'blur(10px)',
                                        border: '1px solid rgba(255, 255, 255, 0.5)'
                                    }}>
                                        <div className="flex flex-col md:flex-row">
                                            <div className="md:w-1/3 h-64 md:h-auto relative">
                                                <img src={car.image} alt={`${car.make} ${car.model}`} className="w-full h-full object-cover" />
                                                {car.discount > 0 && (
                                                    <div className="absolute top-4 left-4 text-white px-3 py-1 rounded-md text-sm font-semibold shadow-lg" style={{ backgroundColor: COLORS.danger }}>
                                                        {car.discount}% OFF
                                                    </div>
                                                )}
                                                {car.featured && (
                                                    <div className="absolute top-4 left-4 text-white px-3 py-1 rounded-md text-sm font-semibold shadow-lg flex items-center" style={{ backgroundColor: COLORS.accentGold }}>
                                                        <Sparkles className="h-4 w-4 mr-1" />
                                                        Featured
                                                    </div>
                                                )}
                                            </div>
                                            <div className="md:w-2/3 p-6">
                                                <div className="flex justify-between items-start mb-2">
                                                    <div>
                                                        <h3 className="text-2xl font-semibold" style={{ color: COLORS.primaryDark }}>{car.make} {car.model}</h3>
                                                        <p className="text-sm flex items-center mt-1" style={{ color: COLORS.textMuted }}>
                                                            {getCarIcon(car.car_type)}
                                                            <MapPin className="h-4 w-4 mr-1 ml-1" />
                                                            {car.location}
                                                        </p>
                                                    </div>
                                                    <div className="flex items-center">
                                                        {[...Array(5)].map((_, i) => (
                                                            <Star key={i} className={`h-4 w-4 ${i < Math.floor(car.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
                                                        ))}
                                                        <span className="text-sm ml-1" style={{ color: COLORS.textMuted }}>{car.rating}</span>
                                                    </div>
                                                </div>

                                                <div className="flex flex-wrap gap-4 mb-3 text-sm" style={{ color: COLORS.textMuted }}>
                                                    <div className="flex items-center">
                                                        <Users className="h-4 w-4 mr-1" />
                                                        {car.seats} Seats
                                                    </div>
                                                    <div className="flex items-center">
                                                        <Fuel className="h-4 w-4 mr-1" />
                                                        {car.fuel_type}
                                                    </div>
                                                    <div className="flex items-center">
                                                        <Settings className="h-4 w-4 mr-1" />
                                                        {car.transmission}
                                                    </div>
                                                    <div className="flex items-center">
                                                        <Luggage className="h-4 w-4 mr-1" />
                                                        {car.luggage_capacity}
                                                    </div>
                                                </div>

                                                <p className="mb-4" style={{ color: COLORS.textMuted }}>{car.description}</p>

                                                {car.tags && (
                                                    <div className="flex flex-wrap gap-2 mb-4">
                                                        {car.tags.map((tag, index) => (
                                                            <span key={index} className="text-xs px-2 py-1 rounded-full" style={{ backgroundColor: COLORS.lightAccent, color: COLORS.textMuted }}>
                                                                {tag}
                                                            </span>
                                                        ))}
                                                    </div>
                                                )}

                                                <div className="mb-4">
                                                    <h4 className="text-sm font-semibold mb-2" style={{ color: COLORS.textDark }}>Features:</h4>
                                                    <div className="flex flex-wrap gap-2">
                                                        {car.features.slice(0, 3).map((feature, index) => (
                                                            <span key={index} className="text-xs px-2 py-1 rounded" style={{ backgroundColor: 'rgba(0, 0, 0, 0.05)', color: COLORS.textMuted }}>
                                                                {feature}
                                                            </span>
                                                        ))}
                                                        {car.features.length > 3 && (
                                                            <span className="text-xs px-2 py-1 rounded" style={{ backgroundColor: 'rgba(0, 0, 0, 0.05)', color: COLORS.textMuted }}>
                                                                +{car.features.length - 3} more
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>

                                                <div className="flex justify-between items-center">
                                                    <div>
                                                        {car.discount > 0 ? (
                                                            <>
                                                                <span className="text-lg line-through" style={{ color: COLORS.textMuted }}>{formatPrice(car.original_price)}</span>
                                                                <span className="text-2xl font-bold ml-2" style={{ color: COLORS.primaryDark }}>{formatPrice(car.price)}</span>
                                                            </>
                                                        ) : (
                                                            <span className="text-2xl font-bold" style={{ color: COLORS.primaryDark }}>{formatPrice(car.price)}</span>
                                                        )}
                                                        <span className="text-sm ml-1" style={{ color: COLORS.textMuted }}> per day</span>
                                                    </div>

                                                    <div className="flex space-x-2">
                                                        <button
                                                            onClick={() => toggleWishlist(car.id)}
                                                            className="p-2 rounded-lg transition transform hover:scale-110"
                                                            style={{
                                                                background: 'rgba(255, 255, 255, 0.5)',
                                                                border: '1px solid rgba(255, 255, 255, 0.3)',
                                                                color: wishlist.includes(car.id) ? COLORS.danger : COLORS.textMuted
                                                            }}
                                                        >
                                                            <Heart className={`h-4 w-4 ${wishlist.includes(car.id) ? 'fill-current' : ''}`} />
                                                        </button>
                                                        <button
                                                            onClick={() => toggleComparison(car.id)}
                                                            className="p-2 rounded-lg transition transform hover:scale-110"
                                                            style={{
                                                                background: 'rgba(255, 255, 255, 0.5)',
                                                                border: '1px solid rgba(255, 255, 255, 0.3)',
                                                                color: comparisonList.includes(car.id) ? COLORS.accentGold : COLORS.textMuted
                                                            }}
                                                        >
                                                            <Grid className="h-4 w-4" />
                                                        </button>
                                                        <button
                                                            onClick={() => viewCarDetails(car)}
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
                            What Our Customers Say
                        </h2>
                        <p className="text-lg max-w-2xl mx-auto" style={{ color: COLORS.textMuted }}>
                            Real experiences from real customers who have rented with us
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                name: "Alex Johnson",
                                location: "Chicago, USA",
                                rating: 5,
                                comment: "The Tesla Model 3 I rented was absolutely fantastic! The booking process was smooth, the car was clean and in perfect condition, and the customer service was exceptional. I'll definitely be renting from DriveAway again.",
                                avatar: "https://picsum.photos/seed/avatar1/100/100.jpg"
                            },
                            {
                                name: "Maria Rodriguez",
                                location: "Miami, USA",
                                rating: 5,
                                comment: "I rented the BMW 3 Series for a weekend getaway and it was a dream to drive. The luxury features made the trip extra special, and the price was very reasonable compared to other rental companies.",
                                avatar: "https://picsum.photos/seed/avatar2/100/100.jpg"
                            },
                            {
                                name: "David Chen",
                                location: "Seattle, USA",
                                rating: 4,
                                comment: "The Honda Civic was perfect for my city trip. It was fuel-efficient, easy to park, and had all the features I needed. The pickup and drop-off process was quick and hassle-free.",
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
                        Ready to Hit the Road?
                    </h2>
                    <p className="text-xl mb-8 max-w-2xl mx-auto text-white" style={{
                        textShadow: '0 1px 5px rgba(0,0,0,0.2)'
                    }}>
                        Join our newsletter to receive exclusive deals, travel tips, and special offers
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

            {/* Glass Morphism Car Details Modal */}
            {showCarDetails && selectedCar && (
                <div className="fixed inset-0 bg-black bg-opacity-70 z-50 flex items-center justify-center p-4">
                    <div className="rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto" style={{
                        background: 'rgba(255, 255, 255, 0.9)',
                        backdropFilter: 'blur(20px)',
                        border: '1px solid rgba(255, 255, 255, 0.5)'
                    }}>
                        <div className="relative h-64 md:h-80">
                            <img src={selectedCar.image} alt={`${selectedCar.make} ${selectedCar.model}`} className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
                            <button
                                onClick={() => setShowCarDetails(false)}
                                className="absolute top-4 right-4 p-2 rounded-full shadow-lg"
                                style={{
                                    background: 'rgba(255, 255, 255, 0.7)',
                                    backdropFilter: 'blur(10px)',
                                    border: '1px solid rgba(255, 255, 255, 0.5)'
                                }}
                            >
                                <X className="h-5 w-5" style={{ color: COLORS.textDark }} />
                            </button>
                            {selectedCar.discount > 0 && (
                                <div className="absolute top-4 left-4 text-white px-3 py-1 rounded-md text-sm font-semibold shadow-lg" style={{ backgroundColor: COLORS.danger }}>
                                    {selectedCar.discount}% OFF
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
                                        {selectedCar.make} {selectedCar.model}
                                    </h2>
                                    <p className="flex items-center" style={{ color: COLORS.textMuted }}>
                                        {getCarIcon(selectedCar.car_type)}
                                        <MapPin className="h-4 w-4 mr-1 ml-1" />
                                        {selectedCar.location}
                                    </p>
                                </div>
                                <div className="flex items-center">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className={`h-5 w-5 ${i < Math.floor(selectedCar.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
                                    ))}
                                    <span className="ml-1" style={{ color: COLORS.textMuted }}>{selectedCar.rating}</span>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                                {[
                                    { icon: <Users className="h-6 w-6 mx-auto mb-1" style={{ color: COLORS.accentGold }} />, label: 'Seats', value: `${selectedCar.seats} Seats` },
                                    { icon: <Fuel className="h-6 w-6 mx-auto mb-1" style={{ color: COLORS.accentGold }} />, label: 'Fuel Type', value: selectedCar.fuel_type },
                                    { icon: <Settings className="h-6 w-6 mx-auto mb-1" style={{ color: COLORS.accentGold }} />, label: 'Transmission', value: selectedCar.transmission },
                                    { icon: <Luggage className="h-6 w-6 mx-auto mb-1" style={{ color: COLORS.accentGold }} />, label: 'Luggage', value: selectedCar.luggage_capacity }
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
                                <p style={{ color: COLORS.textMuted }}>{selectedCar.description}</p>
                            </div>

                            <div className="mb-6">
                                <h3 className="text-xl font-semibold mb-2" style={{ color: COLORS.primaryDark }}>Features</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                    {selectedCar.features.map((feature, index) => (
                                        <div key={index} className="flex items-center">
                                            <Check className="h-4 w-4 mr-2" style={{ color: COLORS.success }} />
                                            <span style={{ color: COLORS.textMuted }}>{feature}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="mb-6">
                                <h3 className="text-xl font-semibold mb-2" style={{ color: COLORS.primaryDark }}>Specifications</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {Object.entries(selectedCar.specifications).map(([key, value]) => (
                                        <div key={key} className="flex justify-between" style={{ borderBottom: '1px solid rgba(0, 0, 0, 0.1)', paddingBottom: '8px' }}>
                                            <span className="capitalize" style={{ color: COLORS.textMuted }}>{key.replace('_', ' ')}</span>
                                            <span style={{ color: COLORS.textDark }}>{value}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="mb-6">
                                <h3 className="text-xl font-semibold mb-2" style={{ color: COLORS.primaryDark }}>Rental Information</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {[
                                        { label: 'Mileage', value: selectedCar.mileage },
                                        { label: 'Insurance', value: selectedCar.insurance },
                                        { label: 'Fuel Policy', value: selectedCar.fuel_policy },
                                        { label: 'Cancellation', value: selectedCar.cancellation },
                                        { label: 'Age Requirement', value: selectedCar.age_requirement },
                                        { label: 'Security Deposit', value: selectedCar.deposit }
                                    ].map((item, index) => (
                                        <div key={index} className="flex justify-between" style={{ borderBottom: '1px solid rgba(0, 0, 0, 0.1)', paddingBottom: '8px' }}>
                                            <span style={{ color: COLORS.textMuted }}>{item.label}</span>
                                            <span style={{ color: COLORS.textDark }}>{item.value}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="flex justify-between items-center">
                                <div>
                                    {selectedCar.discount > 0 ? (
                                        <>
                                            <span className="text-lg line-through" style={{ color: COLORS.textMuted }}>{formatPrice(selectedCar.original_price)}</span>
                                            <span className="text-3xl font-bold ml-2" style={{ color: COLORS.primaryDark }}>{formatPrice(selectedCar.price)}</span>
                                        </>
                                    ) : (
                                        <span className="text-3xl font-bold" style={{ color: COLORS.primaryDark }}>{formatPrice(selectedCar.price)}</span>
                                    )}
                                    <span className="text-sm ml-1" style={{ color: COLORS.textMuted }}> per day</span>
                                </div>

                                <button
                                    className="px-6 py-3 rounded-lg font-medium transition hover:shadow-lg transform hover:-translate-y-1"
                                    style={{ backgroundColor: COLORS.accentGold, color: COLORS.textDark }}
                                >
                                    Proceed to Book
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

