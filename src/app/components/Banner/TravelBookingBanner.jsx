"use client";
import { useState, useEffect, useRef } from 'react';
import {
    Calendar, MapPin, Users, Globe, Building, Sparkles, Search,
    Plane, ChevronDown, ArrowRight, Star, CreditCard, Shield,
    Clock, TrendingUp, Award, Heart, Filter, Grid, List,
    Wifi, Car, Coffee, Dumbbell, Utensils, ChevronLeft,
    ChevronRight, User, Luggage, Sun, Hotel, Map, X
} from 'lucide-react';

// Color palette matching the packages page
const COLORS = {
    primaryDark: '#1A3A36',      // Darker primary green
    primary: '#2A5A52',          // Primary green
    accentGold: '#D4AF37',       // Richer gold
    accentLight: '#E6C875',      // Lighter gold for highlights
    backgroundCream: '#F8F5EC',  // Warmer cream background
    textWhite: '#FFFFFF',        // Pure white
    textDark: '#222222',         // Darker text for better contrast
    textMuted: '#666666',        // Muted text color
    lightAccent: '#F0EAD6',      // Light accent for cards
    shadow: 'rgba(0, 0, 0, 0.1)', // Shadow color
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
    const [selectedFlightClass, setSelectedFlightClass] = useState('economy');
    const [isScrolled, setIsScrolled] = useState(false);
    const [showPromo, setShowPromo] = useState(true);
    const dropdownRef = useRef(null);

    // City data
    const cities = {
        'DAC': { name: 'Dhaka', country: 'Bangladesh', airport: 'Hazrat Shahjalal International Airport', code: 'DAC' },
        'CXB': { name: 'Cox\'s Bazar', country: 'Bangladesh', airport: 'Cox\'s Bazar Airport', code: 'CXB' },
        'CGP': { name: 'Chittagong', country: 'Bangladesh', airport: 'Shah Amanat International Airport', code: 'CGP' },
        'SYL': { name: 'Sylhet', country: 'Bangladesh', airport: 'Osmani International Airport', code: 'SYL' },
        'RJH': { name: 'Rajshahi', country: 'Bangladesh', airport: 'Shah Makhdum Airport', code: 'RJH' }
    };

    // Holiday destinations
    const holidayDestinations = [
        { id: 1, name: 'Cox\'s Bazar', country: 'Bangladesh', price: 299, rating: 4.8 },
        { id: 2, name: 'Sylhet', country: 'Bangladesh', price: 249, rating: 4.7 },
        { id: 3, name: 'Saint Martin', country: 'Bangladesh', price: 399, rating: 4.9 },
        { id: 4, name: 'Bandarban', country: 'Bangladesh', price: 349, rating: 4.6 },
        { id: 5, name: 'Kathmandu', country: 'Nepal', price: 449, rating: 4.8 },
        { id: 6, name: 'Paro', country: 'Bhutan', price: 599, rating: 4.9 },
        { id: 7, name: 'Phnom Penh', country: 'Cambodia', price: 399, rating: 4.7 },
        { id: 8, name: 'Colombo', country: 'Sri Lanka', price: 449, rating: 4.6 }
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

    const handleSearch = () => {
        // Handle search functionality
        console.log('Searching for:', {
            type: activeTab,
            from: fromCity,
            to: toCity,
            departure: departureDate,
            return: returnDate,
            guests: guests,
            rooms: rooms,
            destination: hotelDestination || holidayDestination
        });
    };

    return (
        <div className="relative min-h-screen overflow-hidden" style={{ backgroundColor: COLORS.backgroundCream }}>
            {/* Background Video/Image */}
            <div className="absolute inset-0 z-0">
                <div className="w-full h-full bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('https://picsum.photos/seed/travel-banner/1920/1080.jpg')" }}>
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
                                <span className="text-sm font-medium" style={{ color: COLORS.textDark }}>Limited Time Offer: Get up to 30% off on selected destinations!</span>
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
                        <h1 className="text-5xl md:text-7xl font-bold mb-4 leading-tight" style={{
                            color: COLORS.textWhite,
                            fontFamily: 'Georgia, serif',
                            textShadow: '0 2px 4px rgba(0,0,0,0.2)'
                        }}>
                            Discover Your Next Adventure
                        </h1>
                        <p className="text-xl md:text-2xl max-w-3xl mx-auto opacity-90" style={{ color: COLORS.textWhite }}>
                            Book flights, hotels, and holiday packages with confidence
                        </p>
                    </div>

                    {/* Search Form Container */}
                    <div className="w-full max-w-6xl">
                        {/* Tab Navigation */}
                        <div className="rounded-t-xl overflow-hidden" style={{ backgroundColor: 'rgba(255, 255, 255, 0.15)', backdropFilter: 'blur(10px)' }}>
                            <div className="flex">
                                <button
                                    className={`flex-1 flex items-center justify-center space-x-2 px-6 py-4 font-medium transition-all ${activeTab === 'flight'
                                        ? 'text-white shadow-lg'
                                        : 'text-white/80 hover:text-white hover:bg-white/10'
                                        }`}
                                    style={{
                                        backgroundColor: activeTab === 'flight' ? COLORS.primary : 'transparent',
                                        fontWeight: activeTab === 'flight' ? '600' : 'normal'
                                    }}
                                    onClick={() => setActiveTab('flight')}
                                >
                                    <Plane className="h-5 w-5" />
                                    <span>Flights</span>
                                </button>
                                <button
                                    className={`flex-1 flex items-center justify-center space-x-2 px-6 py-4 font-medium transition-all ${activeTab === 'hotel'
                                        ? 'text-white shadow-lg'
                                        : 'text-white/80 hover:text-white hover:bg-white/10'
                                        }`}
                                    style={{
                                        backgroundColor: activeTab === 'hotel' ? COLORS.primary : 'transparent',
                                        fontWeight: activeTab === 'hotel' ? '600' : 'normal'
                                    }}
                                    onClick={() => setActiveTab('hotel')}
                                >
                                    <Hotel className="h-5 w-5" />
                                    <span>Hotels</span>
                                </button>
                                <button
                                    className={`flex-1 flex items-center justify-center space-x-2 px-6 py-4 font-medium transition-all ${activeTab === 'holiday'
                                        ? 'text-white shadow-lg'
                                        : 'text-white/80 hover:text-white hover:bg-white/10'
                                        }`}
                                    style={{
                                        backgroundColor: activeTab === 'holiday' ? COLORS.primary : 'transparent',
                                        fontWeight: activeTab === 'holiday' ? '600' : 'normal'
                                    }}
                                    onClick={() => setActiveTab('holiday')}
                                >
                                    <Map className="h-5 w-5" />
                                    <span>Holidays</span>
                                </button>
                            </div>
                        </div>

                        {/* Search Form */}
                        <div className="rounded-b-xl shadow-2xl overflow-hidden" style={{ backgroundColor: COLORS.textWhite }}>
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
                                                backgroundColor: tripType === 'oneWay' ? COLORS.primary : 'transparent',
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
                                                backgroundColor: tripType === 'roundTrip' ? COLORS.primary : 'transparent',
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
                                                backgroundColor: tripType === 'multiCity' ? COLORS.primary : 'transparent',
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
                                                        focusRingColor: COLORS.accentGold
                                                    }}
                                                >
                                                    <span>{getCityDisplay(fromCity)}</span>
                                                    <ChevronDown className="h-4 w-4" style={{ color: COLORS.textMuted }} />
                                                </button>
                                                {showFromDropdown && (
                                                    <div className="absolute z-10 mt-1 w-full bg-white border rounded-md shadow-xl max-h-60 overflow-y-auto" style={{ borderColor: COLORS.lightAccent }}>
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
                                                        focusRingColor: COLORS.accentGold
                                                    }}
                                                >
                                                    <span>{getCityDisplay(toCity)}</span>
                                                    <ChevronDown className="h-4 w-4" style={{ color: COLORS.textMuted }} />
                                                </button>
                                                {showToDropdown && (
                                                    <div className="absolute z-10 mt-1 w-full bg-white border rounded-md shadow-xl max-h-60 overflow-y-auto" style={{ borderColor: COLORS.lightAccent }}>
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
                                                        focusRingColor: COLORS.accentGold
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
                                                            focusRingColor: COLORS.accentGold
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
                                            style={{ backgroundColor: COLORS.lightAccent }}
                                        >
                                            <ArrowRight className="h-5 w-5" style={{ color: COLORS.primaryDark }} />
                                        </button>
                                    </div>

                                    {/* Passengers and Class Selection */}
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                        <div className="space-y-2">
                                            <label className="block text-sm font-semibold" style={{ color: COLORS.textDark }}>Passengers</label>
                                            <div className="rounded-lg p-3" style={{ backgroundColor: COLORS.lightAccent }}>
                                                <div className="flex justify-between items-center mb-2">
                                                    <span className="text-sm font-medium" style={{ color: COLORS.textDark }}>Adults</span>
                                                    <div className="flex items-center space-x-2">
                                                        <button
                                                            onClick={() => decrementPassenger('adults')}
                                                            className="w-6 h-6 rounded-full flex items-center justify-center transition-all"
                                                            style={{ backgroundColor: COLORS.textWhite }}
                                                        >
                                                            <ChevronLeft className="h-3 w-3" style={{ color: COLORS.textMuted }} />
                                                        </button>
                                                        <span className="w-6 text-center" style={{ color: COLORS.textDark }}>{passengers.adults}</span>
                                                        <button
                                                            onClick={() => incrementPassenger('adults')}
                                                            className="w-6 h-6 rounded-full flex items-center justify-center transition-all"
                                                            style={{ backgroundColor: COLORS.textWhite }}
                                                        >
                                                            <ChevronRight className="h-3 w-3" style={{ color: COLORS.textMuted }} />
                                                        </button>
                                                    </div>
                                                </div>
                                                <div className="flex justify-between items-center mb-2">
                                                    <span className="text-sm font-medium" style={{ color: COLORS.textDark }}>Children</span>
                                                    <div className="flex items-center space-x-2">
                                                        <button
                                                            onClick={() => decrementPassenger('children')}
                                                            className="w-6 h-6 rounded-full flex items-center justify-center transition-all"
                                                            style={{ backgroundColor: COLORS.textWhite }}
                                                        >
                                                            <ChevronLeft className="h-3 w-3" style={{ color: COLORS.textMuted }} />
                                                        </button>
                                                        <span className="w-6 text-center" style={{ color: COLORS.textDark }}>{passengers.children}</span>
                                                        <button
                                                            onClick={() => incrementPassenger('children')}
                                                            className="w-6 h-6 rounded-full flex items-center justify-center transition-all"
                                                            style={{ backgroundColor: COLORS.textWhite }}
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
                                                            style={{ backgroundColor: COLORS.textWhite }}
                                                        >
                                                            <ChevronLeft className="h-3 w-3" style={{ color: COLORS.textMuted }} />
                                                        </button>
                                                        <span className="w-6 text-center" style={{ color: COLORS.textDark }}>{passengers.infants}</span>
                                                        <button
                                                            onClick={() => incrementPassenger('infants')}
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
                                            <label className="block text-sm font-semibold" style={{ color: COLORS.textDark }}>Class</label>
                                            <div className="grid grid-cols-3 gap-2">
                                                <button
                                                    className={`px-3 py-2 rounded-md text-sm transition-all ${selectedFlightClass === 'economy'
                                                        ? 'text-white shadow-md'
                                                        : 'text-gray-700 hover:bg-gray-100'
                                                        }`}
                                                    style={{
                                                        backgroundColor: selectedFlightClass === 'economy' ? COLORS.primary : 'transparent',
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
                                                        backgroundColor: selectedFlightClass === 'business' ? COLORS.primary : 'transparent',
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
                                                        backgroundColor: selectedFlightClass === 'first' ? COLORS.primary : 'transparent',
                                                        fontWeight: selectedFlightClass === 'first' ? '600' : 'normal'
                                                    }}
                                                    onClick={() => setSelectedFlightClass('first')}
                                                >
                                                    First
                                                </button>
                                            </div>
                                        </div>

                                        <div className="flex items-end">
                                            <button
                                                onClick={handleSearch}
                                                className="w-full font-bold py-3 px-6 rounded-md transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 shadow-lg"
                                                style={{
                                                    backgroundColor: COLORS.accentGold,
                                                    color: COLORS.textDark
                                                }}
                                            >
                                                <span>Search Flights</span>
                                                <Search className="h-5 w-5" />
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
                                                        focusRingColor: COLORS.accentGold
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
                                                        focusRingColor: COLORS.accentGold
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
                                                        focusRingColor: COLORS.accentGold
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
                                            <div className="rounded-lg p-3" style={{ backgroundColor: COLORS.lightAccent }}>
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
                                            <label className="block text-sm font-semibold" style={{ color: COLORS.textDark }}>Property Type</label>
                                            <select className="w-full px-3 py-3 border rounded-md focus:outline-none focus:ring-2 text-gray-700"
                                                style={{
                                                    borderColor: COLORS.lightAccent,
                                                    focusRingColor: COLORS.accentGold
                                                }}
                                            >
                                                <option>All Properties</option>
                                                <option>Hotels</option>
                                                <option>Resorts</option>
                                                <option>Apartments</option>
                                                <option>Villas</option>
                                            </select>
                                        </div>

                                        <div className="flex items-end">
                                            <button
                                                onClick={handleSearch}
                                                className="w-full font-bold py-3 px-6 rounded-md transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 shadow-lg"
                                                style={{
                                                    backgroundColor: COLORS.accentGold,
                                                    color: COLORS.textDark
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
                                                        focusRingColor: COLORS.accentGold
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
                                                        focusRingColor: COLORS.accentGold
                                                    }}
                                                >
                                                    <span>{holidayDestination}</span>
                                                    <ChevronDown className="h-4 w-4" style={{ color: COLORS.textMuted }} />
                                                </button>
                                                {showHolidayDropdown && (
                                                    <div className="absolute z-10 mt-1 w-full bg-white border rounded-md shadow-xl max-h-60 overflow-y-auto" style={{ borderColor: COLORS.lightAccent }}>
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
                                                                    <span className="text-sm font-medium" style={{ color: COLORS.primary }}>${dest.price}</span>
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
                                                        focusRingColor: COLORS.accentGold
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
                                            <label className="block text-sm font-semibold" style={{ color: COLORS.textDark }}>Duration</label>
                                            <div className="relative">
                                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                    <Clock className="h-5 w-5" style={{ color: COLORS.textMuted }} />
                                                </div>
                                                <select
                                                    className="w-full pl-10 pr-3 py-3 border rounded-md focus:outline-none focus:ring-2 text-gray-700 appearance-none bg-white"
                                                    style={{
                                                        borderColor: COLORS.lightAccent,
                                                        focusRingColor: COLORS.accentGold
                                                    }}
                                                >
                                                    <option>3 Days / 2 Nights</option>
                                                    <option>4 Days / 3 Nights</option>
                                                    <option>5 Days / 4 Nights</option>
                                                    <option>7 Days / 6 Nights</option>
                                                    <option>10 Days / 9 Nights</option>
                                                </select>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex justify-end mt-6">
                                        <button
                                            onClick={handleSearch}
                                            className="font-bold py-3 px-8 rounded-md transition-all duration-300 transform hover:scale-105 flex items-center space-x-2 shadow-lg"
                                            style={{
                                                backgroundColor: COLORS.accentGold,
                                                color: COLORS.textDark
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

                    {/* Popular Destinations */}
                    <div className="mt-12 w-full max-w-6xl">
                        <h2 className="text-2xl font-bold mb-6" style={{ color: COLORS.textWhite }}>Popular Destinations</h2>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {holidayDestinations.slice(0, 4).map(dest => (
                                <div key={dest.id} className="relative group cursor-pointer rounded-xl overflow-hidden shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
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