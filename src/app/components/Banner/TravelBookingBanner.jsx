"use client";
import { useState, useEffect, useRef } from 'react';
import {
    Calendar, MapPin, Users, Globe, Building, Sparkles, Search,
    Plane, ChevronDown, ArrowRight, Star, CreditCard, Shield,
    Clock, TrendingUp, Award, Heart, Filter, Grid, List,
    Wifi, Car, Coffee, Dumbbell, Utensils, ChevronLeft,
    ChevronRight, User, Luggage, Sun, Hotel, Map, X, Info,
    Baby, Settings, RefreshCw, Check, Diamond, Crown, AlertCircle
} from 'lucide-react';

// Color palette from the provided document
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
    info: '#17a2b8'              
};

export default function TravelBookingBanner() {
    const [activeTab, setActiveTab] = useState('flight');
    const [tripType, setTripType] = useState('oneWay');
    const [fromCity, setFromCity] = useState('DAC');
    const [toCity, setToCity] = useState('CXB');
    const [departureDate, setDepartureDate] = useState('2025-11-20');
    const [returnDate, setReturnDate] = useState('2025-11-23');
    const [hotelDestination, setHotelDestination] = useState("Cox's Bazar");
    const [checkIn, setCheckIn] = useState('2025-11-21');
    const [checkOut, setCheckOut] = useState('2025-11-23');
    const [guests, setGuests] = useState(2);
    const [rooms, setRooms] = useState(1);
    const [holidayDestination, setHolidayDestination] = useState('Cox\'s Bazar');
    const [holidayDate, setHolidayDate] = useState('2025-11-19');
    const [showFromDropdown, setShowFromDropdown] = useState(false);
    const [showToDropdown, setShowToDropdown] = useState(false);
    const [showHotelDropdown, setShowHotelDropdown] = useState(false);
    const [showHolidayDropdown, setShowHolidayDropdown] = useState(false);
    const [passengers, setPassengers] = useState({ adults: 1, children: 0, infants: 0 });
    const [selectedFlightClass, setSelectedFlightClass] = useState('business');
    const [isScrolled, setIsScrolled] = useState(false);
    const [showPromo, setShowPromo] = useState(true);
    const [showPassengerDropdown, setShowPassengerDropdown] = useState(false);
    const [showAdvancedOptions, setShowAdvancedOptions] = useState(false);
    const [directFlightsOnly, setDirectFlightsOnly] = useState(false);
    const [flexibleDates, setFlexibleDates] = useState(false);
    const [priceRange, setPriceRange] = useState([500, 5000]);
    const [selectedAirlines, setSelectedAirlines] = useState([]);
    const [timePreference, setTimePreference] = useState('any');
    const [baggage, setBaggage] = useState('plus');
    const [seatPreference, setSeatPreference] = useState('any');
    const [selectedHotelStars, setSelectedHotelStars] = useState(5);
    const [holidayType, setHolidayType] = useState('luxury');
    const [searchError, setSearchError] = useState('');
    const [isSearching, setIsSearching] = useState(false);
    const [searchResults, setSearchResults] = useState(null);
    const [showResults, setShowResults] = useState(false);
    const dropdownRef = useRef(null);

    // City data
    const cities = {
        'DAC': { name: 'Dhaka', country: 'Bangladesh', airport: 'Hazrat Shahjalal International Airport', code: 'DAC' },
        'CXB': { name: 'Cox\'s Bazar', country: 'Bangladesh', airport: 'Cox\'s Bazar Airport', code: 'CXB' },
        'CGP': { name: 'Chittagong', country: 'Bangladesh', airport: 'Shah Amanat International Airport', code: 'CGP' },
        'SYL': { name: 'Sylhet', country: 'Bangladesh', airport: 'Osmani International Airport', code: 'SYL' },
        'RJH': { name: 'Rajshahi', country: 'Bangladesh', airport: 'Shah Makhdum Airport', code: 'RJH' },
        'BKK': { name: 'Bangkok', country: 'Thailand', airport: 'Suvarnabhumi Airport', code: 'BKK' },
        'SIN': { name: 'Singapore', country: 'Singapore', airport: 'Changi Airport', code: 'SIN' },
        'KUL': { name: 'Kuala Lumpur', country: 'Malaysia', airport: 'Kuala Lumpur International Airport', code: 'KUL' },
        'DXB': { name: 'Dubai', country: 'UAE', airport: 'Dubai International Airport', code: 'DXB' },
        'LHR': { name: 'London', country: 'UK', airport: 'Heathrow Airport', code: 'LHR' },
        'CDG': { name: 'Paris', country: 'France', airport: 'Charles de Gaulle Airport', code: 'CDG' },
        'JFK': { name: 'New York', country: 'USA', airport: 'John F. Kennedy Airport', code: 'JFK' }
    };

    // Airlines data
    const airlines = [
        { id: 1, name: 'Emirates', code: 'EK', luxury: true },
        { id: 2, name: 'Qatar Airways', code: 'QR', luxury: true },
        { id: 3, name: 'Singapore Airlines', code: 'SQ', luxury: true },
        { id: 4, name: 'Etihad Airways', code: 'EY', luxury: true },
        { id: 5, name: 'British Airways', code: 'BA', luxury: true },
        { id: 6, name: 'Lufthansa', code: 'LH', luxury: true },
        { id: 7, name: 'Air France', code: 'AF', luxury: true },
        { id: 8, name: 'Turkish Airlines', code: 'TK', luxury: false }
    ];

    // Holiday destinations
    const holidayDestinations = [
        { id: 1, name: 'Maldives', country: 'Maldives', price: 2999, rating: 4.9, luxury: true },
        { id: 2, name: 'Santorini', country: 'Greece', price: 2499, rating: 4.8, luxury: true },
        { id: 3, name: 'Dubai', country: 'UAE', price: 1999, rating: 4.7, luxury: true },
        { id: 4, name: 'Swiss Alps', country: 'Switzerland', price: 3499, rating: 4.9, luxury: true },
        { id: 5, name: 'Bali', country: 'Indonesia', price: 1799, rating: 4.6, luxury: true },
        { id: 6, name: 'Paris', country: 'France', price: 2299, rating: 4.8, luxury: true },
        { id: 7, name: 'Tokyo', country: 'Japan', price: 2799, rating: 4.9, luxury: true },
        { id: 8, name: 'Seychelles', country: 'Seychelles', price: 3299, rating: 4.9, luxury: true }
    ];

    // Sample flight results
    const sampleFlightResults = [
        {
            id: 1,
            airline: 'Emirates',
            airlineCode: 'EK',
            flightNumber: 'EK585',
            departure: {
                airport: 'DAC',
                city: 'Dhaka',
                time: '09:45',
                terminal: '1'
            },
            arrival: {
                airport: 'DXB',
                city: 'Dubai',
                time: '13:30',
                terminal: '3'
            },
            duration: '4h 45m',
            price: 1250,
            class: 'Business',
            stops: 0,
            baggage: '2 pieces',
            amenities: ['WiFi', 'Meal', 'Entertainment', 'Lounge Access']
        },
        {
            id: 2,
            airline: 'Qatar Airways',
            airlineCode: 'QR',
            flightNumber: 'QR638',
            departure: {
                airport: 'DAC',
                city: 'Dhaka',
                time: '14:20',
                terminal: '1'
            },
            arrival: {
                airport: 'DOH',
                city: 'Doha',
                time: '17:45',
                terminal: '1'
            },
            duration: '5h 25m',
            price: 1180,
            class: 'Business',
            stops: 0,
            baggage: '2 pieces',
            amenities: ['WiFi', 'Meal', 'Entertainment', 'Lounge Access']
        },
        {
            id: 3,
            airline: 'Singapore Airlines',
            airlineCode: 'SQ',
            flightNumber: 'SQ447',
            departure: {
                airport: 'DAC',
                city: 'Dhaka',
                time: '23:50',
                terminal: '1'
            },
            arrival: {
                airport: 'SIN',
                city: 'Singapore',
                time: '06:15',
                terminal: '3'
            },
            duration: '4h 25m',
            price: 1450,
            class: 'Business',
            stops: 0,
            baggage: '2 pieces',
            amenities: ['WiFi', 'Meal', 'Entertainment', 'Lounge Access', 'Priority Boarding']
        }
    ];

    // Sample hotel results
    const sampleHotelResults = [
        {
            id: 1,
            name: 'The Ritz-Carlton',
            location: 'Downtown Dubai',
            rating: 4.9,
            stars: 5,
            price: 450,
            image: 'https://picsum.photos/seed/hotel1/400/300.jpg',
            amenities: ['WiFi', 'Spa', 'Pool', 'Gym', 'Restaurant', 'Bar'],
            roomType: 'Deluxe Suite',
            breakfast: true,
            cancellation: 'Free'
        },
        {
            id: 2,
            name: 'Burj Al Arab',
            location: 'Jumeirah Beach',
            rating: 5.0,
            stars: 5,
            price: 1200,
            image: 'https://picsum.photos/seed/hotel2/400/300.jpg',
            amenities: ['WiFi', 'Spa', 'Pool', 'Gym', 'Restaurant', 'Bar', 'Butler Service'],
            roomType: 'Royal Suite',
            breakfast: true,
            cancellation: 'Free'
        },
        {
            id: 3,
            name: 'Four Seasons Resort',
            location: 'Palm Jumeirah',
            rating: 4.8,
            stars: 5,
            price: 650,
            image: 'https://picsum.photos/seed/hotel3/400/300.jpg',
            amenities: ['WiFi', 'Spa', 'Pool', 'Gym', 'Restaurant', 'Beach Access'],
            roomType: 'Ocean View Suite',
            breakfast: true,
            cancellation: 'Free'
        }
    ];

    // Sample holiday results
    const sampleHolidayResults = [
        {
            id: 1,
            name: 'Maldives Luxury Escape',
            destination: 'Maldives',
            duration: '7 nights',
            price: 2999,
            rating: 4.9,
            image: 'https://picsum.photos/seed/maldives/400/300.jpg',
            includes: ['Flights', '5-Star Resort', 'All Meals', 'Water Sports', 'Spa Treatment'],
            dates: 'Nov 19 - Nov 26'
        },
        {
            id: 2,
            name: 'Swiss Alps Adventure',
            destination: 'Switzerland',
            duration: '5 nights',
            price: 3499,
            rating: 4.9,
            image: 'https://picsum.photos/seed/swiss/400/300.jpg',
            includes: ['Flights', 'Luxury Chalet', 'Breakfast & Dinner', 'Ski Pass', 'Guide'],
            dates: 'Nov 19 - Nov 24'
        },
        {
            id: 3,
            name: 'Tokyo Cultural Journey',
            destination: 'Japan',
            duration: '6 nights',
            price: 2799,
            rating: 4.9,
            image: 'https://picsum.photos/seed/tokyo/400/300.jpg',
            includes: ['Flights', '5-Star Hotel', 'Breakfast', 'City Tours', 'Museum Passes'],
            dates: 'Nov 19 - Nov 25'
        }
    ];

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 20) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setShowFromDropdown(false);
                setShowToDropdown(false);
                setShowHotelDropdown(false);
                setShowHolidayDropdown(false);
                setShowPassengerDropdown(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const getDayName = (dateString) => {
        const options = { weekday: 'short' };
        return new Date(dateString).toLocaleDateString(undefined, options);
    };

    const getMonthName = (dateString) => {
        const options = { month: 'short' };
        return new Date(dateString).toLocaleDateString(undefined, options);
    };

    const getDayNumber = (dateString) => {
        return new Date(dateString).getDate();
    };

    const getCityDisplay = (code) => {
        if (cities[code]) {
            return `${code} - ${cities[code].name}`;
        }
        return code;
    };

    const swapCities = () => {
        const temp = fromCity;
        setFromCity(toCity);
        setToCity(temp);
    };

    const incrementPassenger = (type) => {
        setPassengers(prev => ({
            ...prev,
            [type]: prev[type] + 1
        }));
    };

    const decrementPassenger = (type) => {
        if (type === 'adults' && passengers.adults > 1) {
            setPassengers(prev => ({
                ...prev,
                [type]: prev[type] - 1
            }));
        } else if (type !== 'adults' && passengers[type] > 0) {
            setPassengers(prev => ({
                ...prev,
                [type]: prev[type] - 1
            }));
        }
    };

    const getTotalPassengers = () => {
        return passengers.adults + passengers.children + passengers.infants;
    };

    const toggleAirline = (airlineId) => {
        setSelectedAirlines(prev => {
            if (prev.includes(airlineId)) {
                return prev.filter(id => id !== airlineId);
            } else {
                return [...prev, airlineId];
            }
        });
    };

    const validateSearch = () => {
        let isValid = true;
        let errorMessage = '';

        if (activeTab === 'flight') {
            if (!fromCity || !toCity) {
                isValid = false;
                errorMessage = 'Please select both departure and destination cities';
            } else if (fromCity === toCity) {
                isValid = false;
                errorMessage = 'Departure and destination cities cannot be the same';
            } else if (!departureDate) {
                isValid = false;
                errorMessage = 'Please select a departure date';
            } else if (tripType === 'roundTrip' && !returnDate) {
                isValid = false;
                errorMessage = 'Please select a return date';
            } else if (new Date(departureDate) < new Date()) {
                isValid = false;
                errorMessage = 'Departure date cannot be in the past';
            } else if (tripType === 'roundTrip' && new Date(returnDate) < new Date(departureDate)) {
                isValid = false;
                errorMessage = 'Return date must be after departure date';
            }
        } else if (activeTab === 'hotel') {
            if (!hotelDestination) {
                isValid = false;
                errorMessage = 'Please enter a destination';
            } else if (!checkIn || !checkOut) {
                isValid = false;
                errorMessage = 'Please select both check-in and check-out dates';
            } else if (new Date(checkIn) < new Date()) {
                isValid = false;
                errorMessage = 'Check-in date cannot be in the past';
            } else if (new Date(checkOut) <= new Date(checkIn)) {
                isValid = false;
                errorMessage = 'Check-out date must be after check-in date';
            }
        } else if (activeTab === 'holiday') {
            if (!holidayDestination) {
                isValid = false;
                errorMessage = 'Please select a destination';
            } else if (!holidayDate) {
                isValid = false;
                errorMessage = 'Please select a date';
            } else if (new Date(holidayDate) < new Date()) {
                isValid = false;
                errorMessage = 'Holiday date cannot be in the past';
            }
        }

        setSearchError(errorMessage);
        return isValid;
    };

    const handleSearch = () => {
        if (!validateSearch()) {
            setShowResults(true);
            setSearchResults(null);
            return;
        }

        setIsSearching(true);
        setShowResults(true);

        // Simulate API call
        setTimeout(() => {
            let results = null;

            if (activeTab === 'flight') {
                // Check if destination exists
                if (!cities[toCity]) {
                    setSearchError(`No flights found to ${toCity}. Please check the destination and try again.`);
                    setSearchResults(null);
                } else {
                    results = sampleFlightResults;
                    setSearchError('');
                }
            } else if (activeTab === 'hotel') {
                // Simulate hotel search
                results = sampleHotelResults;
                setSearchError('');
            } else if (activeTab === 'holiday') {
                // Check if destination exists
                const destination = holidayDestinations.find(d => d.name.toLowerCase() === holidayDestination.toLowerCase());
                if (!destination) {
                    setSearchError(`No holidays found for ${holidayDestination}. Please check the destination and try again.`);
                    setSearchResults(null);
                } else {
                    results = sampleHolidayResults;
                    setSearchError('');
                }
            }

            setSearchResults(results);
            setIsSearching(false);
        }, 1500);
    };

    const resetSearch = () => {
        setShowResults(false);
        setSearchResults(null);
        setSearchError('');
    };

    return (
        <div className="relative min-h-screen overflow-hidden" style={{ backgroundColor: COLORS.backgroundCream }}>
            {/* Background Video/Image */}
            <div className="absolute inset-0 z-0">
                <div className="w-full h-full bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('https://picsum.photos/seed/luxury-travel/1920/1080.jpg')" }}>
                    <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${COLORS.primaryDark} 0%, ${COLORS.primary} 100%)`, opacity: 0.85 }}></div>
                </div>
            </div>

            {/* Content */}
            <div className="relative z-10 flex flex-col min-h-screen">
                {/* Promo Banner */}
                {showPromo && (
                    <div className="relative overflow-hidden" style={{ backgroundColor: COLORS.accentGold }}>
                        <div className="absolute inset-0 opacity-10">
                            <div className="h-full w-full" style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg width='100' height='20' xmlns='http://www.w3.org/2000/svg'%3E%3Cpattern id='wave' x='0' y='0' width='100' height='20' patternUnits='userSpaceOnUse'%3E%3Cpath d='M0,10 Q25,0 50,10 T100,10' fill='none' stroke='white' stroke-width='2'/%3E%3C/pattern%3E%3Crect x='0' y='0' width='100' height='20' fill='url(%23wave)' /%3E%3C/svg%3E')" }}></div>
                        </div>
                        <div className="container mx-auto flex justify-between items-center py-3 px-4 relative z-10">
                            <div className="flex items-center">
                                <Sparkles className="h-5 w-5 mr-2" style={{ color: COLORS.textDark }} />
                                <span className="text-sm font-medium" style={{ color: COLORS.textDark }}>Exclusive Luxury Collection: Premium upgrades and complimentary amenities</span>
                            </div>
                            <button
                                onClick={() => setShowPromo(false)}
                                className="text-gray-700 hover:text-gray-900 transition-colors"
                            >
                                <X className="h-5 w-5" />
                            </button>
                        </div>
                    </div>
                )}

                {/* Main Banner Content */}
                <div className="flex-grow flex flex-col justify-center items-center px-4 py-12">
                    {/* Title Section */}
                    <div className="text-center mb-10">
                        <div className="flex items-center justify-center mb-4">
                            <Diamond className="h-8 w-8 mr-2" style={{ color: COLORS.accentGold }} />
                            <h1 className="text-5xl md:text-7xl font-bold leading-tight" style={{
                                color: COLORS.textWhite,
                                fontFamily: 'Playfair Display, serif',
                                textShadow: '0 2px 4px rgba(0,0,0,0.2)'
                            }}>
                                Luxury Travel Experiences
                            </h1>
                            <Diamond className="h-8 w-8 ml-2" style={{ color: COLORS.accentGold }} />
                        </div>
                        <p className="text-xl md:text-2xl max-w-3xl mx-auto opacity-90" style={{ color: COLORS.textWhite }}>
                            Discover exclusive destinations and premium accommodations for the discerning traveler
                        </p>
                    </div>

                    {/* Search Form Container */}
                    <div className="w-full max-w-6xl">
                        {/* Tab Navigation */}
                        <div className="rounded-t-xl overflow-hidden" style={{
                            background: 'rgba(255, 255, 255, 0.15)',
                            backdropFilter: 'blur(10px)',
                            border: '1px solid rgba(255, 255, 255, 0.2)'
                        }}>
                            <div className="flex">
                                <button
                                    className={`flex-1 flex items-center justify-center space-x-2 px-6 py-4 font-medium transition-all ${activeTab === 'flight'
                                        ? 'text-white shadow-lg'
                                        : 'text-white/80 hover:text-white hover:bg-white/10'
                                        }`}
                                    style={{
                                        backgroundColor: activeTab === 'flight' ? COLORS.primaryDark : 'transparent',
                                        fontWeight: activeTab === 'flight' ? '600' : 'normal'
                                    }}
                                    onClick={() => setActiveTab('flight')}
                                >
                                    <Plane className="h-5 w-5" />
                                    <span>First Class Flights</span>
                                </button>
                                <button
                                    className={`flex-1 flex items-center justify-center space-x-2 px-6 py-4 font-medium transition-all ${activeTab === 'hotel'
                                        ? 'text-white shadow-lg'
                                        : 'text-white/80 hover:text-white hover:bg-white/10'
                                        }`}
                                    style={{
                                        backgroundColor: activeTab === 'hotel' ? COLORS.primaryDark : 'transparent',
                                        fontWeight: activeTab === 'hotel' ? '600' : 'normal'
                                    }}
                                    onClick={() => setActiveTab('hotel')}
                                >
                                    <Hotel className="h-5 w-5" />
                                    <span>5-Star Hotels</span>
                                </button>
                                <button
                                    className={`flex-1 flex items-center justify-center space-x-2 px-6 py-4 font-medium transition-all ${activeTab === 'holiday'
                                        ? 'text-white shadow-lg'
                                        : 'text-white/80 hover:text-white hover:bg-white/10'
                                        }`}
                                    style={{
                                        backgroundColor: activeTab === 'holiday' ? COLORS.primaryDark : 'transparent',
                                        fontWeight: activeTab === 'holiday' ? '600' : 'normal'
                                    }}
                                    onClick={() => setActiveTab('holiday')}
                                >
                                    <Map className="h-5 w-5" />
                                    <span>Luxury Holidays</span>
                                </button>
                            </div>
                        </div>

                        {/* Search Form */}
                        <div className="rounded-b-xl shadow-2xl overflow-hidden" style={{
                            background: 'rgba(255, 255, 255, 0.9)',
                            backdropFilter: 'blur(15px)',
                            border: '1px solid rgba(255, 255, 255, 0.2)'
                        }}>
                            {/* Flight Search Form */}
                            {activeTab === 'flight' && (
                                <div className="p-6">
                                    {/* Trip Type Selection */}
                                    <div className="flex space-x-2 mb-6">
                                        <button
                                            className={`px-4 py-2 rounded-md transition-all ${tripType === 'oneWay'
                                                ? 'text-white shadow-md'
                                                : 'text-gray-700 hover:bg-gray-100'
                                                }`}
                                            style={{
                                                backgroundColor: tripType === 'oneWay' ? COLORS.primaryDark : 'transparent',
                                                fontWeight: tripType === 'oneWay' ? '600' : 'normal'
                                            }}
                                            onClick={() => setTripType('oneWay')}
                                        >
                                            One Way
                                        </button>
                                        <button
                                            className={`px-4 py-2 rounded-md transition-all ${tripType === 'roundTrip'
                                                ? 'text-white shadow-md'
                                                : 'text-gray-700 hover:bg-gray-100'
                                                }`}
                                            style={{
                                                backgroundColor: tripType === 'roundTrip' ? COLORS.primaryDark : 'transparent',
                                                fontWeight: tripType === 'roundTrip' ? '600' : 'normal'
                                            }}
                                            onClick={() => setTripType('roundTrip')}
                                        >
                                            Round Trip
                                        </button>
                                        <button
                                            className={`px-4 py-2 rounded-md transition-all ${tripType === 'multiCity'
                                                ? 'text-white shadow-md'
                                                : 'text-gray-700 hover:bg-gray-100'
                                                }`}
                                            style={{
                                                backgroundColor: tripType === 'multiCity' ? COLORS.primaryDark : 'transparent',
                                                fontWeight: tripType === 'multiCity' ? '600' : 'normal'
                                            }}
                                            onClick={() => setTripType('multiCity')}
                                        >
                                            Multi City
                                        </button>
                                    </div>

                                    {/* Flight Form Fields */}
                                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                                        <div className="space-y-2">
                                            <label className="block text-sm font-semibold" style={{ color: COLORS.textDark }}>From</label>
                                            <div className="relative">
                                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                    <MapPin className="h-5 w-5" style={{ color: COLORS.textMuted }} />
                                                </div>
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setShowFromDropdown(!showFromDropdown);
                                                        setShowToDropdown(false);
                                                    }}
                                                    className="w-full pl-10 pr-10 py-3 border rounded-md focus:outline-none focus:ring-2 text-gray-700 appearance-none bg-white text-left flex items-center justify-between"
                                                    style={{
                                                        borderColor: COLORS.lightAccent,
                                                        focusRingColor: COLORS.accentGold,
                                                        background: 'rgba(255, 255, 255, 0.7)',
                                                        backdropFilter: 'blur(5px)'
                                                    }}
                                                >
                                                    <span>{getCityDisplay(fromCity)}</span>
                                                    <ChevronDown className="h-4 w-4" style={{ color: COLORS.textMuted }} />
                                                </button>
                                                {showFromDropdown && (
                                                    <div className="absolute z-10 mt-1 w-full rounded-md shadow-xl max-h-60 overflow-y-auto" style={{
                                                        background: 'rgba(255, 255, 255, 0.95)',
                                                        backdropFilter: 'blur(10px)',
                                                        border: '1px solid rgba(255, 255, 255, 0.2)'
                                                    }}>
                                                        {Object.keys(cities).map(code => (
                                                            <button
                                                                key={code}
                                                                type="button"
                                                                onClick={() => {
                                                                    setFromCity(code);
                                                                    setShowFromDropdown(false);
                                                                }}
                                                                className="w-full text-left px-4 py-2 hover:bg-gray-50 flex flex-col"
                                                            >
                                                                <span className="font-medium" style={{ color: COLORS.textDark }}>{code} - {cities[code].name}</span>
                                                                <span className="text-xs" style={{ color: COLORS.textMuted }}>{cities[code].airport}</span>
                                                            </button>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="block text-sm font-semibold" style={{ color: COLORS.textDark }}>To</label>
                                            <div className="relative">
                                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                    <MapPin className="h-5 w-5" style={{ color: COLORS.textMuted }} />
                                                </div>
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setShowToDropdown(!showToDropdown);
                                                        setShowFromDropdown(false);
                                                    }}
                                                    className="w-full pl-10 pr-10 py-3 border rounded-md focus:outline-none focus:ring-2 text-gray-700 appearance-none bg-white text-left flex items-center justify-between"
                                                    style={{
                                                        borderColor: COLORS.lightAccent,
                                                        focusRingColor: COLORS.accentGold,
                                                        background: 'rgba(255, 255, 255, 0.7)',
                                                        backdropFilter: 'blur(5px)'
                                                    }}
                                                >
                                                    <span>{getCityDisplay(toCity)}</span>
                                                    <ChevronDown className="h-4 w-4" style={{ color: COLORS.textMuted }} />
                                                </button>
                                                {showToDropdown && (
                                                    <div className="absolute z-10 mt-1 w-full rounded-md shadow-xl max-h-60 overflow-y-auto" style={{
                                                        background: 'rgba(255, 255, 255, 0.95)',
                                                        backdropFilter: 'blur(10px)',
                                                        border: '1px solid rgba(255, 255, 255, 0.2)'
                                                    }}>
                                                        {Object.keys(cities).map(code => (
                                                            <button
                                                                key={code}
                                                                type="button"
                                                                onClick={() => {
                                                                    setToCity(code);
                                                                    setShowToDropdown(false);
                                                                }}
                                                                className="w-full text-left px-4 py-2 hover:bg-gray-50 flex flex-col"
                                                            >
                                                                <span className="font-medium" style={{ color: COLORS.textDark }}>{code} - {cities[code].name}</span>
                                                                <span className="text-xs" style={{ color: COLORS.textMuted }}>{cities[code].airport}</span>
                                                            </button>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="block text-sm font-semibold" style={{ color: COLORS.textDark }}>Departure</label>
                                            <div className="relative">
                                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                    <Calendar className="h-5 w-5" style={{ color: COLORS.textMuted }} />
                                                </div>
                                                <input
                                                    type="date"
                                                    value={departureDate}
                                                    onChange={(e) => setDepartureDate(e.target.value)}
                                                    className="w-full pl-10 pr-3 py-3 border rounded-md focus:outline-none focus:ring-2 text-gray-700"
                                                    style={{
                                                        borderColor: COLORS.lightAccent,
                                                        focusRingColor: COLORS.accentGold,
                                                        background: 'rgba(255, 255, 255, 0.7)',
                                                        backdropFilter: 'blur(5px)'
                                                    }}
                                                />
                                            </div>
                                            <div className="flex items-center space-x-2 mt-2">
                                                <span className="text-2xl font-bold" style={{ color: COLORS.primaryDark }}>{getDayNumber(departureDate)}</span>
                                                <div>
                                                    <p className="text-sm font-medium" style={{ color: COLORS.textDark }}>{getMonthName(departureDate)}</p>
                                                    <p className="text-xs" style={{ color: COLORS.textMuted }}>{getDayName(departureDate)}</p>
                                                </div>
                                            </div>
                                        </div>

                                        {tripType === 'roundTrip' && (
                                            <div className="space-y-2">
                                                <label className="block text-sm font-semibold" style={{ color: COLORS.textDark }}>Return</label>
                                                <div className="relative">
                                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                        <Calendar className="h-5 w-5" style={{ color: COLORS.textMuted }} />
                                                    </div>
                                                    <input
                                                        type="date"
                                                        value={returnDate}
                                                        onChange={(e) => setReturnDate(e.target.value)}
                                                        className="w-full pl-10 pr-3 py-3 border rounded-md focus:outline-none focus:ring-2 text-gray-700"
                                                        style={{
                                                            borderColor: COLORS.lightAccent,
                                                            focusRingColor: COLORS.accentGold,
                                                            background: 'rgba(255, 255, 255, 0.7)',
                                                            backdropFilter: 'blur(5px)'
                                                        }}
                                                    />
                                                </div>
                                                <div className="flex items-center space-x-2 mt-2">
                                                    <span className="text-2xl font-bold" style={{ color: COLORS.primaryDark }}>{getDayNumber(returnDate)}</span>
                                                    <div>
                                                        <p className="text-sm font-medium" style={{ color: COLORS.textDark }}>{getMonthName(returnDate)}</p>
                                                        <p className="text-xs" style={{ color: COLORS.textMuted }}>{getDayName(returnDate)}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    {/* Swap Cities Button */}
                                    <div className="flex justify-center -my-2">
                                        <button
                                            onClick={swapCities}
                                            className="rounded-full p-3 transition-all hover:shadow-md"
                                            style={{
                                                backgroundColor: COLORS.lightAccent,
                                                background: 'rgba(255, 255, 255, 0.7)',
                                                backdropFilter: 'blur(5px)'
                                            }}
                                        >
                                            <ArrowRight className="h-5 w-5" style={{ color: COLORS.primaryDark }} />
                                        </button>
                                    </div>

                                    {/* Passengers and Class Selection */}
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                        <div className="space-y-2">
                                            <label className="block text-sm font-semibold" style={{ color: COLORS.textDark }}>Passengers & Class</label>
                                            <div className="relative">
                                                <button
                                                    type="button"
                                                    onClick={() => setShowPassengerDropdown(!showPassengerDropdown)}
                                                    className="w-full px-4 py-3 border rounded-md focus:outline-none focus:ring-2 text-gray-700 appearance-none bg-white text-left flex items-center justify-between"
                                                    style={{
                                                        borderColor: COLORS.lightAccent,
                                                        focusRingColor: COLORS.accentGold,
                                                        background: 'rgba(255, 255, 255, 0.7)',
                                                        backdropFilter: 'blur(5px)'
                                                    }}
                                                >
                                                    <span>{getTotalPassengers()} Passengers, {selectedFlightClass.charAt(0).toUpperCase() + selectedFlightClass.slice(1)}</span>
                                                    <ChevronDown className="h-4 w-4" style={{ color: COLORS.textMuted }} />
                                                </button>

                                                {showPassengerDropdown && (
                                                    <div className="absolute z-10 mt-1 w-full rounded-md shadow-xl" style={{
                                                        background: 'rgba(255, 255, 255, 0.95)',
                                                        backdropFilter: 'blur(10px)',
                                                        border: '1px solid rgba(255, 255, 255, 0.2)'
                                                    }}>
                                                        <div className="p-4 border-b" style={{ borderColor: 'rgba(0, 0, 0, 0.1)' }}>
                                                            <div className="space-y-3">
                                                                <div className="flex justify-between items-center">
                                                                    <span className="text-sm font-medium" style={{ color: COLORS.textDark }}>Adults</span>
                                                                    <div className="flex items-center space-x-2">
                                                                        <button
                                                                            onClick={() => decrementPassenger('adults')}
                                                                            className="w-6 h-6 rounded-full flex items-center justify-center transition-all"
                                                                            style={{ backgroundColor: COLORS.lightAccent }}
                                                                        >
                                                                            <ChevronLeft className="h-3 w-3" style={{ color: COLORS.textMuted }} />
                                                                        </button>
                                                                        <span className="w-6 text-center" style={{ color: COLORS.textDark }}>{passengers.adults}</span>
                                                                        <button
                                                                            onClick={() => incrementPassenger('adults')}
                                                                            className="w-6 h-6 rounded-full flex items-center justify-center transition-all"
                                                                            style={{ backgroundColor: COLORS.lightAccent }}
                                                                        >
                                                                            <ChevronRight className="h-3 w-3" style={{ color: COLORS.textMuted }} />
                                                                        </button>
                                                                    </div>
                                                                </div>
                                                                <div className="flex justify-between items-center">
                                                                    <span className="text-sm font-medium" style={{ color: COLORS.textDark }}>Children</span>
                                                                    <div className="flex items-center space-x-2">
                                                                        <button
                                                                            onClick={() => decrementPassenger('children')}
                                                                            className="w-6 h-6 rounded-full flex items-center justify-center transition-all"
                                                                            style={{ backgroundColor: COLORS.lightAccent }}
                                                                        >
                                                                            <ChevronLeft className="h-3 w-3" style={{ color: COLORS.textMuted }} />
                                                                        </button>
                                                                        <span className="w-6 text-center" style={{ color: COLORS.textDark }}>{passengers.children}</span>
                                                                        <button
                                                                            onClick={() => incrementPassenger('children')}
                                                                            className="w-6 h-6 rounded-full flex items-center justify-center transition-all"
                                                                            style={{ backgroundColor: COLORS.lightAccent }}
                                                                        >
                                                                            <ChevronRight className="h-3 w-3" style={{ color: COLORS.textMuted }} />
                                                                        </button>
                                                                    </div>
                                                                </div>
                                                                <div className="flex justify-between items-center">
                                                                    <span className="text-sm font-medium" style={{ color: COLORS.textDark }}>Infants</span>
                                                                    <div className="flex items-center space-x-2">
                                                                        <button
                                                                            onClick={() => decrementPassenger('infants')}
                                                                            className="w-6 h-6 rounded-full flex items-center justify-center transition-all"
                                                                            style={{ backgroundColor: COLORS.lightAccent }}
                                                                        >
                                                                            <ChevronLeft className="h-3 w-3" style={{ color: COLORS.textMuted }} />
                                                                        </button>
                                                                        <span className="w-6 text-center" style={{ color: COLORS.textDark }}>{passengers.infants}</span>
                                                                        <button
                                                                            onClick={() => incrementPassenger('infants')}
                                                                            className="w-6 h-6 rounded-full flex items-center justify-center transition-all"
                                                                            style={{ backgroundColor: COLORS.lightAccent }}
                                                                        >
                                                                            <ChevronRight className="h-3 w-3" style={{ color: COLORS.textMuted }} />
                                                                        </button>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>

                                                        <div className="p-4">
                                                            <h4 className="text-sm font-medium mb-2" style={{ color: COLORS.textDark }}>Travel Class</h4>
                                                            <div className="grid grid-cols-3 gap-2">
                                                                <button
                                                                    className={`px-3 py-2 rounded-md text-sm transition-all ${selectedFlightClass === 'economy'
                                                                        ? 'text-white shadow-md'
                                                                        : 'text-gray-700 hover:bg-gray-100'
                                                                        }`}
                                                                    style={{
                                                                        backgroundColor: selectedFlightClass === 'economy' ? COLORS.primaryDark : 'transparent',
                                                                        fontWeight: selectedFlightClass === 'economy' ? '600' : 'normal'
                                                                    }}
                                                                    onClick={() => setSelectedFlightClass('economy')}
                                                                >
                                                                    Economy
                                                                </button>
                                                                <button
                                                                    className={`px-3 py-2 rounded-md text-sm transition-all ${selectedFlightClass === 'business'
                                                                        ? 'text-white shadow-md'
                                                                        : 'text-gray-700 hover:bg-gray-100'
                                                                        }`}
                                                                    style={{
                                                                        backgroundColor: selectedFlightClass === 'business' ? COLORS.primaryDark : 'transparent',
                                                                        fontWeight: selectedFlightClass === 'business' ? '600' : 'normal'
                                                                    }}
                                                                    onClick={() => setSelectedFlightClass('business')}
                                                                >
                                                                    Business
                                                                </button>
                                                                <button
                                                                    className={`px-3 py-2 rounded-md text-sm transition-all ${selectedFlightClass === 'first'
                                                                        ? 'text-white shadow-md'
                                                                        : 'text-gray-700 hover:bg-gray-100'
                                                                        }`}
                                                                    style={{
                                                                        backgroundColor: selectedFlightClass === 'first' ? COLORS.primaryDark : 'transparent',
                                                                        fontWeight: selectedFlightClass === 'first' ? '600' : 'normal'
                                                                    }}
                                                                    onClick={() => setSelectedFlightClass('first')}
                                                                >
                                                                    First
                                                                </button>
                                                            </div>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="block text-sm font-semibold" style={{ color: COLORS.textDark }}>Baggage</label>
                                            <select
                                                value={baggage}
                                                onChange={(e) => setBaggage(e.target.value)}
                                                className="w-full px-3 py-3 border rounded-md focus:outline-none focus:ring-2 text-gray-700"
                                                style={{
                                                    borderColor: COLORS.lightAccent,
                                                    focusRingColor: COLORS.accentGold,
                                                    background: 'rgba(255, 255, 255, 0.7)',
                                                    backdropFilter: 'blur(5px)'
                                                }}
                                            >
                                                <option value="standard">Standard (1 piece)</option>
                                                <option value="plus">Plus (2 pieces)</option>
                                                <option value="extra">Extra (3+ pieces)</option>
                                                <option value="unlimited">Unlimited</option>
                                            </select>
                                        </div>

                                        <div className="flex items-end">
                                            <button
                                                onClick={handleSearch}
                                                disabled={isSearching}
                                                className="w-full font-bold py-3 px-6 rounded-md transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 shadow-lg"
                                                style={{
                                                    backgroundColor: isSearching ? COLORS.textMuted : COLORS.accentGold,
                                                    color: COLORS.textDark,
                                                    background: isSearching ? 'rgba(102, 102, 102, 0.7)' : 'rgba(205, 176, 123, 0.9)',
                                                    backdropFilter: 'blur(5px)'
                                                }}
                                            >
                                                {isSearching ? (
                                                    <>
                                                        <RefreshCw className="h-5 w-5 animate-spin" />
                                                        <span>Searching...</span>
                                                    </>
                                                ) : (
                                                    <>
                                                        <span>Search Flights</span>
                                                        <Search className="h-5 w-5" />
                                                    </>
                                                )}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Hotel Search Form */}
                            {activeTab === 'hotel' && (
                                <div className="p-6">
                                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                                        <div className="space-y-2 md:col-span-2">
                                            <label className="block text-sm font-semibold" style={{ color: COLORS.textDark }}>Destination</label>
                                            <div className="relative">
                                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                    <MapPin className="h-5 w-5" style={{ color: COLORS.textMuted }} />
                                                </div>
                                                <input
                                                    type="text"
                                                    value={hotelDestination}
                                                    onChange={(e) => setHotelDestination(e.target.value)}
                                                    className="w-full pl-10 pr-3 py-3 border rounded-md focus:outline-none focus:ring-2 text-gray-700"
                                                    style={{
                                                        borderColor: COLORS.lightAccent,
                                                        focusRingColor: COLORS.accentGold,
                                                        background: 'rgba(255, 255, 255, 0.7)',
                                                        backdropFilter: 'blur(5px)'
                                                    }}
                                                />
                                            </div>
                                            <p className="text-sm" style={{ color: COLORS.textMuted }}>City, region, district or specific hotel</p>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="block text-sm font-semibold" style={{ color: COLORS.textDark }}>Check-in</label>
                                            <div className="relative">
                                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                    <Calendar className="h-5 w-5" style={{ color: COLORS.textMuted }} />
                                                </div>
                                                <input
                                                    type="date"
                                                    value={checkIn}
                                                    onChange={(e) => setCheckIn(e.target.value)}
                                                    className="w-full pl-10 pr-3 py-3 border rounded-md focus:outline-none focus:ring-2 text-gray-700"
                                                    style={{
                                                        borderColor: COLORS.lightAccent,
                                                        focusRingColor: COLORS.accentGold,
                                                        background: 'rgba(255, 255, 255, 0.7)',
                                                        backdropFilter: 'blur(5px)'
                                                    }}
                                                />
                                            </div>
                                            <div className="flex items-center space-x-2 mt-2">
                                                <span className="text-2xl font-bold" style={{ color: COLORS.primaryDark }}>{getDayNumber(checkIn)}</span>
                                                <div>
                                                    <p className="text-sm font-medium" style={{ color: COLORS.textDark }}>{getMonthName(checkIn)}</p>
                                                    <p className="text-xs" style={{ color: COLORS.textMuted }}>{getDayName(checkIn)}</p>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="block text-sm font-semibold" style={{ color: COLORS.textDark }}>Check-out</label>
                                            <div className="relative">
                                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                    <Calendar className="h-5 w-5" style={{ color: COLORS.textMuted }} />
                                                </div>
                                                <input
                                                    type="date"
                                                    value={checkOut}
                                                    onChange={(e) => setCheckOut(e.target.value)}
                                                    className="w-full pl-10 pr-3 py-3 border rounded-md focus:outline-none focus:ring-2 text-gray-700"
                                                    style={{
                                                        borderColor: COLORS.lightAccent,
                                                        focusRingColor: COLORS.accentGold,
                                                        background: 'rgba(255, 255, 255, 0.7)',
                                                        backdropFilter: 'blur(5px)'
                                                    }}
                                                />
                                            </div>
                                            <div className="flex items-center space-x-2 mt-2">
                                                <span className="text-2xl font-bold" style={{ color: COLORS.primaryDark }}>{getDayNumber(checkOut)}</span>
                                                <div>
                                                    <p className="text-sm font-medium" style={{ color: COLORS.textDark }}>{getMonthName(checkOut)}</p>
                                                    <p className="text-xs" style={{ color: COLORS.textMuted }}>{getDayName(checkOut)}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                        <div className="space-y-2">
                                            <label className="block text-sm font-semibold" style={{ color: COLORS.textDark }}>Guests & Rooms</label>
                                            <div className="rounded-lg p-3" style={{
                                                backgroundColor: COLORS.lightAccent,
                                                background: 'rgba(255, 255, 255, 0.7)',
                                                backdropFilter: 'blur(5px)'
                                            }}>
                                                <div className="flex justify-between items-center mb-2">
                                                    <span className="text-sm font-medium" style={{ color: COLORS.textDark }}>Guests</span>
                                                    <div className="flex items-center space-x-2">
                                                        <button
                                                            onClick={() => setGuests(Math.max(1, guests - 1))}
                                                            className="w-6 h-6 rounded-full flex items-center justify-center transition-all"
                                                            style={{ backgroundColor: COLORS.textWhite }}
                                                        >
                                                            <ChevronLeft className="h-3 w-3" style={{ color: COLORS.textMuted }} />
                                                        </button>
                                                        <span className="w-6 text-center" style={{ color: COLORS.textDark }}>{guests}</span>
                                                        <button
                                                            onClick={() => setGuests(guests + 1)}
                                                            className="w-6 h-6 rounded-full flex items-center justify-center transition-all"
                                                            style={{ backgroundColor: COLORS.textWhite }}
                                                        >
                                                            <ChevronRight className="h-3 w-3" style={{ color: COLORS.textMuted }} />
                                                        </button>
                                                    </div>
                                                </div>
                                                <div className="flex justify-between items-center">
                                                    <span className="text-sm font-medium" style={{ color: COLORS.textDark }}>Rooms</span>
                                                    <div className="flex items-center space-x-2">
                                                        <button
                                                            onClick={() => setRooms(Math.max(1, rooms - 1))}
                                                            className="w-6 h-6 rounded-full flex items-center justify-center transition-all"
                                                            style={{ backgroundColor: COLORS.textWhite }}
                                                        >
                                                            <ChevronLeft className="h-3 w-3" style={{ color: COLORS.textMuted }} />
                                                        </button>
                                                        <span className="w-6 text-center" style={{ color: COLORS.textDark }}>{rooms}</span>
                                                        <button
                                                            onClick={() => setRooms(rooms + 1)}
                                                            className="w-6 h-6 rounded-full flex items-center justify-center transition-all"
                                                            style={{ backgroundColor: COLORS.textWhite }}
                                                        >
                                                            <ChevronRight className="h-3 w-3" style={{ color: COLORS.textMuted }} />
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="block text-sm font-semibold" style={{ color: COLORS.textDark }}>Hotel Rating</label>
                                            <div className="flex items-center space-x-1">
                                                {[1, 2, 3, 4, 5].map(rating => (
                                                    <button
                                                        key={rating}
                                                        onClick={() => setSelectedHotelStars(rating)}
                                                        className={`p-1 transition transform hover:scale-110 ${rating <= selectedHotelStars ? 'text-yellow-400' : 'text-gray-300'}`}
                                                    >
                                                        <Star className="h-5 w-5 fill-current" />
                                                    </button>
                                                ))}
                                                <span className="ml-2 text-sm" style={{ color: COLORS.textMuted }}>
                                                    {selectedHotelStars}+ Stars
                                                </span>
                                            </div>
                                        </div>

                                        <div className="flex items-end">
                                            <button
                                                onClick={handleSearch}
                                                disabled={isSearching}
                                                className="w-full font-bold py-3 px-6 rounded-md transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 shadow-lg"
                                                style={{
                                                    backgroundColor: isSearching ? COLORS.textMuted : COLORS.accentGold,
                                                    color: COLORS.textDark,
                                                    background: isSearching ? 'rgba(102, 102, 102, 0.7)' : 'rgba(205, 176, 123, 0.9)',
                                                    backdropFilter: 'blur(5px)'
                                                }}
                                            >
                                                {isSearching ? (
                                                    <>
                                                        <RefreshCw className="h-5 w-5 animate-spin" />
                                                        <span>Searching...</span>
                                                    </>
                                                ) : (
                                                    <>
                                                        <span>Search Hotels</span>
                                                        <Search className="h-5 w-5" />
                                                    </>
                                                )}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Holiday Search Form */}
                            {activeTab === 'holiday' && (
                                <div className="p-6">
                                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                                        <div className="space-y-2">
                                            <label className="block text-sm font-semibold" style={{ color: COLORS.textDark }}>From</label>
                                            <div className="relative">
                                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                    <MapPin className="h-5 w-5" style={{ color: COLORS.textMuted }} />
                                                </div>
                                                <select
                                                    value="BD"
                                                    className="w-full pl-10 pr-3 py-3 border rounded-md focus:outline-none focus:ring-2 text-gray-700 appearance-none bg-white"
                                                    style={{
                                                        borderColor: COLORS.lightAccent,
                                                        focusRingColor: COLORS.accentGold,
                                                        background: 'rgba(255, 255, 255, 0.7)',
                                                        backdropFilter: 'blur(5px)'
                                                    }}
                                                >
                                                    <option value="BD">Bangladesh</option>
                                                </select>
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="block text-sm font-semibold" style={{ color: COLORS.textDark }}>Destination</label>
                                            <div className="relative">
                                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                    <Globe className="h-5 w-5" style={{ color: COLORS.textMuted }} />
                                                </div>
                                                <button
                                                    type="button"
                                                    onClick={() => setShowHolidayDropdown(!showHolidayDropdown)}
                                                    className="w-full pl-10 pr-10 py-3 border rounded-md focus:outline-none focus:ring-2 text-gray-700 appearance-none bg-white text-left flex items-center justify-between"
                                                    style={{
                                                        borderColor: COLORS.lightAccent,
                                                        focusRingColor: COLORS.accentGold,
                                                        background: 'rgba(255, 255, 255, 0.7)',
                                                        backdropFilter: 'blur(5px)'
                                                    }}
                                                >
                                                    <span>{holidayDestination}</span>
                                                    <ChevronDown className="h-4 w-4" style={{ color: COLORS.textMuted }} />
                                                </button>
                                                {showHolidayDropdown && (
                                                    <div className="absolute z-10 mt-1 w-full rounded-md shadow-xl max-h-60 overflow-y-auto" style={{
                                                        background: 'rgba(255, 255, 255, 0.95)',
                                                        backdropFilter: 'blur(10px)',
                                                        border: '1px solid rgba(255, 255, 255, 0.2)'
                                                    }}>
                                                        {holidayDestinations.map(dest => (
                                                            <button
                                                                key={dest.id}
                                                                type="button"
                                                                onClick={() => {
                                                                    setHolidayDestination(dest.name);
                                                                    setShowHolidayDropdown(false);
                                                                }}
                                                                className="w-full text-left px-4 py-2 hover:bg-gray-50 flex flex-col"
                                                            >
                                                                <div className="flex justify-between items-start">
                                                                    <div>
                                                                        <span className="font-medium" style={{ color: COLORS.textDark }}>{dest.name}</span>
                                                                        <span className="text-xs ml-2" style={{ color: COLORS.textMuted }}>({dest.country})</span>
                                                                    </div>
                                                                    <span className="text-sm font-medium" style={{ color: COLORS.primaryDark }}>${dest.price}</span>
                                                                </div>
                                                            </button>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="block text-sm font-semibold" style={{ color: COLORS.textDark }}>Date</label>
                                            <div className="relative">
                                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                    <Calendar className="h-5 w-5" style={{ color: COLORS.textMuted }} />
                                                </div>
                                                <input
                                                    type="date"
                                                    value={holidayDate}
                                                    onChange={(e) => setHolidayDate(e.target.value)}
                                                    className="w-full pl-10 pr-3 py-3 border rounded-md focus:outline-none focus:ring-2 text-gray-700"
                                                    style={{
                                                        borderColor: COLORS.lightAccent,
                                                        focusRingColor: COLORS.accentGold,
                                                        background: 'rgba(255, 255, 255, 0.7)',
                                                        backdropFilter: 'blur(5px)'
                                                    }}
                                                />
                                            </div>
                                            <div className="flex items-center space-x-2 mt-2">
                                                <span className="text-2xl font-bold" style={{ color: COLORS.primaryDark }}>{getDayNumber(holidayDate)}</span>
                                                <div>
                                                    <p className="text-sm font-medium" style={{ color: COLORS.textDark }}>{getMonthName(holidayDate)}</p>
                                                    <p className="text-xs" style={{ color: COLORS.textMuted }}>{getDayName(holidayDate)}</p>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="block text-sm font-semibold" style={{ color: COLORS.textDark }}>Holiday Type</label>
                                            <div className="relative">
                                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                    <Sparkles className="h-5 w-5" style={{ color: COLORS.textMuted }} />
                                                </div>
                                                <select
                                                    value={holidayType}
                                                    onChange={(e) => setHolidayType(e.target.value)}
                                                    className="w-full pl-10 pr-3 py-3 border rounded-md focus:outline-none focus:ring-2 text-gray-700 appearance-none bg-white"
                                                    style={{
                                                        borderColor: COLORS.lightAccent,
                                                        focusRingColor: COLORS.accentGold,
                                                        background: 'rgba(255, 255, 255, 0.7)',
                                                        backdropFilter: 'blur(5px)'
                                                    }}
                                                >
                                                    <option value="luxury">Luxury Escape</option>
                                                    <option value="romantic">Romantic Getaway</option>
                                                    <option value="adventure">Adventure Journey</option>
                                                    <option value="family">Family Vacation</option>
                                                    <option value="wellness">Wellness Retreat</option>
                                                </select>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex justify-end mt-6">
                                        <button
                                            onClick={handleSearch}
                                            disabled={isSearching}
                                            className="font-bold py-3 px-8 rounded-md transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 shadow-lg"
                                            style={{
                                                backgroundColor: isSearching ? COLORS.textMuted : COLORS.accentGold,
                                                color: COLORS.textDark,
                                                background: isSearching ? 'rgba(102, 102, 102, 0.7)' : 'rgba(205, 176, 123, 0.9)',
                                                backdropFilter: 'blur(5px)'
                                            }}
                                        >
                                            {isSearching ? (
                                                <>
                                                    <RefreshCw className="h-5 w-5 animate-spin" />
                                                    <span>Searching...</span>
                                                </>
                                            ) : (
                                                <>
                                                    <span>Search Holidays</span>
                                                    <Search className="h-5 w-5" />
                                                </>
                                            )}
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Search Results Section */}
                    {showResults && (
                        <div className="mt-8 w-full max-w-6xl">
                            <div className="rounded-xl shadow-2xl overflow-hidden" style={{
                                background: 'rgba(255, 255, 255, 0.95)',
                                backdropFilter: 'blur(15px)',
                                border: '1px solid rgba(255, 255, 255, 0.2)'
                            }}>
                                <div className="p-6">
                                    <div className="flex justify-between items-center mb-6">
                                        <h2 className="text-2xl font-bold" style={{ color: COLORS.textDark }}>
                                            {isSearching ? 'Searching...' : 
                                             searchError ? 'Search Results' : 
                                             `Found ${searchResults?.length || 0} Results`}
                                        </h2>
                                        <button
                                            onClick={resetSearch}
                                            className="px-4 py-2 rounded-md text-sm font-medium transition-all"
                                            style={{
                                                backgroundColor: COLORS.lightAccent,
                                                color: COLORS.textDark
                                            }}
                                        >
                                            New Search
                                        </button>
                                    </div>

                                    {isSearching ? (
                                        <div className="flex flex-col items-center justify-center py-12">
                                            <RefreshCw className="h-12 w-12 animate-spin mb-4" style={{ color: COLORS.primaryDark }} />
                                            <p className="text-lg" style={{ color: COLORS.textDark }}>Searching for the best options...</p>
                                        </div>
                                    ) : searchError ? (
                                        <div className="flex flex-col items-center justify-center py-12">
                                            <AlertCircle className="h-12 w-12 mb-4" style={{ color: COLORS.danger }} />
                                            <p className="text-lg font-medium mb-2" style={{ color: COLORS.textDark }}>No Results Found</p>
                                            <p className="text-center max-w-md" style={{ color: COLORS.textMuted }}>{searchError}</p>
                                            <div className="mt-6">
                                                <p className="text-sm font-medium mb-2" style={{ color: COLORS.textDark}}>Try these suggestions for your search</p>
                                                <ul className="text-sm space-y-1" style={{ color: COLORS.textMuted }}>
                                                    <li>• Check your spelling and try again</li>
                                                    <li>• Try a more general search term</li>
                                                    <li>• Select from our popular destinations below</li>
                                                </ul>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="space-y-4">
                                            {activeTab === 'flight' && searchResults?.map(flight => (
                                                <div key={flight.id} className="border rounded-lg p-4 hover:shadow-lg transition-shadow" style={{
                                                    borderColor: COLORS.lightAccent,
                                                    background: 'rgba(255, 255, 255, 0.7)'
                                                }}>
                                                    <div className="flex flex-col md:flex-row md:items-center justify-between">
                                                        <div className="flex items-center space-x-4 mb-4 md:mb-0">
                                                            <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: COLORS.accentGold }}>
                                                                <Plane className="h-6 w-6" style={{ color: COLORS.textDark }} />
                                                            </div>
                                                            <div>
                                                                <div className="font-semibold" style={{ color: COLORS.textDark }}>
                                                                    {flight.airline} {flight.flightNumber}
                                                                </div>
                                                                <div className="text-sm" style={{ color: COLORS.textMuted }}>
                                                                    {flight.class} Class • {flight.stops === 0 ? 'Direct' : `${flight.stops} Stop${flight.stops > 1 ? 's' : ''}`}
                                                                </div>
                                                            </div>
                                                        </div>
                                                        
                                                        <div className="flex items-center space-x-8">
                                                            <div className="text-center">
                                                                <div className="font-bold text-lg" style={{ color: COLORS.textDark }}>{flight.departure.time}</div>
                                                                <div className="text-sm" style={{ color: COLORS.textMuted }}>{flight.departure.city}</div>
                                                            </div>
                                                            
                                                            <div className="flex-1 max-w-xs">
                                                                <div className="text-center text-sm" style={{ color: COLORS.textMuted }}>{flight.duration}</div>
                                                                <div className="relative">
                                                                    <div className="h-0.5 rounded-full" style={{ backgroundColor: COLORS.lightAccent }}></div>
                                                                    <Plane className="h-4 w-4 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" style={{ color: COLORS.primaryDark }} />
                                                                </div>
                                                            </div>
                                                            
                                                            <div className="text-center">
                                                                <div className="font-bold text-lg" style={{ color: COLORS.textDark }}>{flight.arrival.time}</div>
                                                                <div className="text-sm" style={{ color: COLORS.textMuted }}>{flight.arrival.city}</div>
                                                            </div>
                                                        </div>
                                                        
                                                        <div className="text-right mt-4 md:mt-0">
                                                            <div className="text-2xl font-bold" style={{ color: COLORS.primaryDark }}>${flight.price}</div>
                                                            <div className="text-sm" style={{ color: COLORS.textMuted }}>per person</div>
                                                            <button className="mt-2 px-4 py-2 rounded-md text-sm font-medium transition-all hover:shadow-md" style={{
                                                                backgroundColor: COLORS.accentGold,
                                                                color: COLORS.textDark
                                                            }}>
                                                                Select
                                                            </button>
                                                        </div>
                                                    </div>
                                                    
                                                    <div className="mt-4 flex flex-wrap gap-2">
                                                        {flight.amenities.map((amenity, index) => (
                                                            <span key={index} className="px-2 py-1 rounded-full text-xs" style={{
                                                                backgroundColor: COLORS.lightAccent,
                                                                color: COLORS.textMuted
                                                            }}>
                                                                {amenity}
                                                            </span>
                                                        ))}
                                                    </div>
                                                </div>
                                            ))}
                                            
                                            {activeTab === 'hotel' && searchResults?.map(hotel => (
                                                <div key={hotel.id} className="border rounded-lg overflow-hidden hover:shadow-lg transition-shadow" style={{
                                                    borderColor: COLORS.lightAccent,
                                                    background: 'rgba(255, 255, 255, 0.7)'
                                                }}>
                                                    <div className="flex flex-col md:flex-row">
                                                        <div className="md:w-1/3">
                                                            <img src={hotel.image} alt={hotel.name} className="w-full h-48 md:h-full object-cover" />
                                                        </div>
                                                        <div className="flex-1 p-4">
                                                            <div className="flex justify-between items-start mb-2">
                                                                <div>
                                                                    <h3 className="text-xl font-bold" style={{ color: COLORS.textDark }}>{hotel.name}</h3>
                                                                    <p className="text-sm" style={{ color: COLORS.textMuted }}>{hotel.location}</p>
                                                                </div>
                                                                <div className="text-right">
                                                                    <div className="flex items-center space-x-1 mb-1">
                                                                        {[...Array(5)].map((_, i) => (
                                                                            <Star key={i} className={`h-4 w-4 ${i < hotel.stars ? 'fill-current text-yellow-400' : 'text-gray-300'}`} />
                                                                        ))}
                                                                    </div>
                                                                    <div className="text-sm font-medium" style={{ color: COLORS.textMuted }}>
                                                                        {hotel.rating} Rating
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            
                                                            <div className="flex flex-wrap gap-2 mb-3">
                                                                {hotel.amenities.map((amenity, index) => (
                                                                    <span key={index} className="px-2 py-1 rounded-full text-xs" style={{
                                                                        backgroundColor: COLORS.lightAccent,
                                                                        color: COLORS.textMuted
                                                                    }}>
                                                                        {amenity}
                                                                    </span>
                                                                ))}
                                                            </div>
                                                            
                                                            <div className="flex justify-between items-center">
                                                                <div>
                                                                    <div className="text-sm" style={{ color: COLORS.textMuted }}>{hotel.roomType}</div>
                                                                    <div className="flex items-center space-x-2 text-sm">
                                                                        {hotel.breakfast && (
                                                                            <span className="flex items-center" style={{ color: COLORS.success }}>
                                                                                <Check className="h-3 w-3 mr-1" />
                                                                                Breakfast
                                                                            </span>
                                                                        )}
                                                                        {hotel.cancellation === 'Free' && (
                                                                            <span className="flex items-center" style={{ color: COLORS.success }}>
                                                                                <Check className="h-3 w-3 mr-1" />
                                                                                Free Cancellation
                                                                            </span>
                                                                        )}
                                                                    </div>
                                                                </div>
                                                                <div className="text-right">
                                                                    <div className="text-2xl font-bold" style={{ color: COLORS.primaryDark }}>${hotel.price}</div>
                                                                    <div className="text-sm" style={{ color: COLORS.textMuted }}>per night</div>
                                                                    <button className="mt-2 px-4 py-2 rounded-md text-sm font-medium transition-all hover:shadow-md" style={{
                                                                        backgroundColor: COLORS.accentGold,
                                                                        color: COLORS.textDark
                                                                    }}>
                                                                        Book Now
                                                                    </button>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                            
                                            {activeTab === 'holiday' && searchResults?.map(holiday => (
                                                <div key={holiday.id} className="border rounded-lg overflow-hidden hover:shadow-lg transition-shadow" style={{
                                                    borderColor: COLORS.lightAccent,
                                                    background: 'rgba(255, 255, 255, 0.7)'
                                                }}>
                                                    <div className="flex flex-col md:flex-row">
                                                        <div className="md:w-1/3">
                                                            <img src={holiday.image} alt={holiday.name} className="w-full h-48 md:h-full object-cover" />
                                                        </div>
                                                        <div className="flex-1 p-4">
                                                            <div className="flex justify-between items-start mb-2">
                                                                <div>
                                                                    <h3 className="text-xl font-bold" style={{ color: COLORS.textDark }}>{holiday.name}</h3>
                                                                    <p className="text-sm" style={{ color: COLORS.textMuted }}>{holiday.destination} • {holiday.duration}</p>
                                                                </div>
                                                                <div className="text-right">
                                                                    <div className="flex items-center space-x-1 mb-1">
                                                                        {[...Array(5)].map((_, i) => (
                                                                            <Star key={i} className={`h-4 w-4 ${i < Math.floor(holiday.rating) ? 'fill-current text-yellow-400' : 'text-gray-300'}`} />
                                                                        ))}
                                                                    </div>
                                                                    <div className="text-sm font-medium" style={{ color: COLORS.textMuted }}>
                                                                        {holiday.rating} Rating
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            
                                                            <div className="mb-3">
                                                                <p className="text-sm font-medium mb-1" style={{ color: COLORS.textDark }}>Package Includes:</p>
                                                                <div className="flex flex-wrap gap-2">
                                                                    {holiday.includes.map((item, index) => (
                                                                        <span key={index} className="px-2 py-1 rounded-full text-xs" style={{
                                                                            backgroundColor: COLORS.lightAccent,
                                                                            color: COLORS.textMuted
                                                                        }}>
                                                                            {item}
                                                                        </span>
                                                                    ))}
                                                                </div>
                                                            </div>
                                                            
                                                            <div className="flex justify-between items-center">
                                                                <div>
                                                                    <div className="text-sm" style={{ color: COLORS.textMuted }}>{holiday.dates}</div>
                                                                </div>
                                                                <div className="text-right">
                                                                    <div className="text-2xl font-bold" style={{ color: COLORS.primaryDark }}>${holiday.price}</div>
                                                                    <div className="text-sm" style={{ color: COLORS.textMuted }}>per person</div>
                                                                    <button className="mt-2 px-4 py-2 rounded-md text-sm font-medium transition-all hover:shadow-md" style={{
                                                                        backgroundColor: COLORS.accentGold,
                                                                        color: COLORS.textDark
                                                                    }}>
                                                                        Book Holiday
                                                                    </button>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Luxury Destinations */}
                    {!showResults && (
                        <div className="mt-12 w-full max-w-6xl">
                            <h2 className="text-2xl font-bold mb-6" style={{ color: COLORS.textWhite }}>Exclusive Luxury Destinations</h2>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                {holidayDestinations.slice(0, 4).map(dest => (
                                    <div key={dest.id} className="relative group cursor-pointer rounded-xl overflow-hidden shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1" style={{
                                        background: 'rgba(255, 255, 255, 0.15)',
                                        backdropFilter: 'blur(10px)',
                                        border: '1px solid rgba(255, 255, 255, 0.2)'
                                    }}>
                                        <div className="h-40">
                                            <img src={`https://picsum.photos/seed/${dest.name}/400/300.jpg`} alt={dest.name} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" />
                                            <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0) 100%)' }}></div>
                                        </div>
                                        <div className="absolute bottom-0 left-0 p-4 text-white">
                                            <h3 className="font-bold text-lg">{dest.name}</h3>
                                            <div className="flex items-center justify-between">
                                                <p className="text-sm opacity-90">{dest.country}</p>
                                                <div className="flex items-center">
                                                    {[...Array(5)].map((_, i) => (
                                                        <Star key={i} className={`h-3 w-3 ${i < Math.floor(dest.rating) ? 'fill-current' : ''}`} style={{ color: COLORS.accentGold }} />
                                                    ))}
                                                </div>
                                            </div>
                                            <p className="text-lg font-bold">From ${dest.price}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}