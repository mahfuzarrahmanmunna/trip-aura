"use client";
import { useState, useEffect, useRef } from 'react';
import {
    Calendar, MapPin, Users, Globe, Building, Sparkles, Search,
    Plane, ChevronDown, ArrowRight, Star, CreditCard, Shield,
    Clock, TrendingUp, Award, Heart, Filter, Grid, List,
    Wifi, Car, Coffee, Dumbbell, Utensils, ChevronLeft,
    ChevronRight, User, Luggage, Sun, Hotel, Map, X, Info,
    Baby, Settings, RefreshCw, Check, Diamond, Crown
} from 'lucide-react';

// Color palette from the provided document
const COLORS = {
    primaryDark: '#1C413E',      // Primary Dark Green
    primary: '#1E433C',          // Alternative Dark Green
    accentGold: '#CDB07B',       // Accent Gold/Bronze
    accentLight: '#D4AF37',      // Lighter accent gold
    backgroundCream: '#FAF8F1',  // Background Cream
    textWhite: '#FFFFFF',        // Headline/Body Text
    textDark: '#333333',         // Dark text for contrast
    textMuted: '#666666',        // Muted text color
    lightAccent: '#F5F5F5',      // Light accent for cards
    shadow: 'rgba(0, 0, 0, 0.15)', // Shadow color
    success: '#28a745',          // Success color
    danger: '#dc3545',           // Danger color
    warning: '#ffc107',          // Warning color
    info: '#17a2b8'              // Info color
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

    const handleSearch = () => {
        // Handle search functionality
        console.log('Searching for:', {
            type: activeTab,
            from: fromCity,
            to: toCity,
            departure: departureDate,
            return: returnDate,
            passengers: passengers,
            flightClass: selectedFlightClass,
            directFlightsOnly,
            flexibleDates,
            priceRange,
            selectedAirlines,
            timePreference,
            baggage,
            seatPreference,
            guests: guests,
            rooms: rooms,
            destination: hotelDestination || holidayDestination
        });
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
                                                className="w-full font-bold py-3 px-6 rounded-md transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 shadow-lg"
                                                style={{
                                                    backgroundColor: COLORS.accentGold,
                                                    color: COLORS.textDark,
                                                    background: 'rgba(205, 176, 123, 0.9)',
                                                    backdropFilter: 'blur(5px)'
                                                }}
                                            >
                                                <span>Search Flights</span>
                                                <Search className="h-5 w-5" />
                                            </button>
                                        </div>
                                    </div>

                                    {/* Advanced Options Toggle */}
                                    <div className="mt-4 flex justify-center">
                                        <button
                                            onClick={() => setShowAdvancedOptions(!showAdvancedOptions)}
                                            className="flex items-center text-sm font-medium"
                                            style={{ color: COLORS.primaryDark }}
                                        >
                                            <Settings className="h-4 w-4 mr-1" />
                                            {showAdvancedOptions ? 'Hide' : 'Show'} Premium Options
                                            <ChevronDown className={`h-4 w-4 ml-1 transform transition-transform ${showAdvancedOptions ? 'rotate-180' : ''}`} />
                                        </button>
                                    </div>

                                    {/* Advanced Options */}
                                    {showAdvancedOptions && (
                                        <div className="mt-4 p-4 rounded-lg" style={{
                                            background: 'rgba(255, 255, 255, 0.5)',
                                            backdropFilter: 'blur(5px)',
                                            border: '1px solid rgba(255, 255, 255, 0.3)'
                                        }}>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                <div className="space-y-3">
                                                    <h3 className="font-medium" style={{ color: COLORS.textDark }}>Flight Preferences</h3>

                                                    <div className="flex items-center space-x-2">
                                                        <input
                                                            type="checkbox"
                                                            id="direct-flights"
                                                            checked={directFlightsOnly}
                                                            onChange={() => setDirectFlightsOnly(!directFlightsOnly)}
                                                            className="rounded"
                                                        />
                                                        <label htmlFor="direct-flights" className="text-sm" style={{ color: COLORS.textDark }}>
                                                            Direct flights only
                                                        </label>
                                                    </div>

                                                    <div className="flex items-center space-x-2">
                                                        <input
                                                            type="checkbox"
                                                            id="flexible-dates"
                                                            checked={flexibleDates}
                                                            onChange={() => setFlexibleDates(!flexibleDates)}
                                                            className="rounded"
                                                        />
                                                        <label htmlFor="flexible-dates" className="text-sm" style={{ color: COLORS.textDark }}>
                                                            Flexible dates (±3 days)
                                                        </label>
                                                    </div>

                                                    <div className="space-y-2">
                                                        <label className="text-sm font-medium" style={{ color: COLORS.textDark }}>Preferred Time</label>
                                                        <div className="grid grid-cols-2 gap-2">
                                                            {['any', 'morning', 'afternoon', 'evening'].map(time => (
                                                                <button
                                                                    key={time}
                                                                    className={`px-3 py-2 rounded-md text-sm transition-all ${timePreference === time
                                                                        ? 'text-white shadow-md'
                                                                        : 'text-gray-700 hover:bg-gray-100'
                                                                        }`}
                                                                    style={{
                                                                        backgroundColor: timePreference === time ? COLORS.primaryDark : 'transparent',
                                                                        fontWeight: timePreference === time ? '600' : 'normal'
                                                                    }}
                                                                    onClick={() => setTimePreference(time)}
                                                                >
                                                                    {time.charAt(0).toUpperCase() + time.slice(1)}
                                                                </button>
                                                            ))}
                                                        </div>
                                                    </div>

                                                    <div className="space-y-2">
                                                        <label className="text-sm font-medium" style={{ color: COLORS.textDark }}>Seat Preference</label>
                                                        <div className="grid grid-cols-2 gap-2">
                                                            {['any', 'window', 'aisle'].map(seat => (
                                                                <button
                                                                    key={seat}
                                                                    className={`px-3 py-2 rounded-md text-sm transition-all ${seatPreference === seat
                                                                        ? 'text-white shadow-md'
                                                                        : 'text-gray-700 hover:bg-gray-100'
                                                                        }`}
                                                                    style={{
                                                                        backgroundColor: seatPreference === seat ? COLORS.primaryDark : 'transparent',
                                                                        fontWeight: seatPreference === seat ? '600' : 'normal'
                                                                    }}
                                                                    onClick={() => setSeatPreference(seat)}
                                                                >
                                                                    {seat.charAt(0).toUpperCase() + seat.slice(1)}
                                                                </button>
                                                            ))}
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="space-y-3">
                                                    <h3 className="font-medium" style={{ color: COLORS.textDark }}>Price Range</h3>

                                                    <div className="space-y-2">
                                                        <div className="flex justify-between text-sm">
                                                            <span style={{ color: COLORS.textMuted }}>$500</span>
                                                            <span style={{ color: COLORS.textMuted }}>$5000+</span>
                                                        </div>
                                                        <input
                                                            type="range"
                                                            min="500"
                                                            max="5000"
                                                            value={priceRange[1]}
                                                            onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                                                            className="w-full h-2 rounded-lg appearance-none cursor-pointer"
                                                            style={{
                                                                background: `linear-gradient(to right, ${COLORS.accentGold} 0%, ${COLORS.accentGold} ${(priceRange[1] - 500) / 4500 * 100}%, #e2e8f0 ${(priceRange[1] - 500) / 4500 * 100}%, #e2e8f0 100%)`,
                                                            }}
                                                        />
                                                        <div className="text-center font-medium" style={{ color: COLORS.primaryDark }}>
                                                            Up to ${priceRange[1]}
                                                        </div>
                                                    </div>

                                                    <div className="space-y-2">
                                                        <label className="text-sm font-medium" style={{ color: COLORS.textDark }}>Preferred Airlines</label>
                                                        <div className="grid grid-cols-2 gap-2 max-h-32 overflow-y-auto">
                                                            {airlines.filter(airline => airline.luxury).map(airline => (
                                                                <div key={airline.id} className="flex items-center space-x-2">
                                                                    <input
                                                                        type="checkbox"
                                                                        id={`airline-${airline.id}`}
                                                                        checked={selectedAirlines.includes(airline.id)}
                                                                        onChange={() => toggleAirline(airline.id)}
                                                                        className="rounded"
                                                                    />
                                                                    <label htmlFor={`airline-${airline.id}`} className="text-sm" style={{ color: COLORS.textDark }}>
                                                                        {airline.name}
                                                                    </label>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    )}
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
                                                className="w-full font-bold py-3 px-6 rounded-md transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 shadow-lg"
                                                style={{
                                                    backgroundColor: COLORS.accentGold,
                                                    color: COLORS.textDark,
                                                    background: 'rgba(205, 176, 123, 0.9)',
                                                    backdropFilter: 'blur(5px)'
                                                }}
                                            >
                                                <span>Search Hotels</span>
                                                <Search className="h-5 w-5" />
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
                                            className="font-bold py-3 px-8 rounded-md transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 shadow-lg"
                                            style={{
                                                backgroundColor: COLORS.accentGold,
                                                color: COLORS.textDark,
                                                background: 'rgba(205, 176, 123, 0.9)',
                                                backdropFilter: 'blur(5px)'
                                            }}
                                        >
                                            <span>Search Holidays</span>
                                            <Search className="h-5 w-5" />
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Luxury Destinations */}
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
                </div>
            </div>
        </div>
    );
}