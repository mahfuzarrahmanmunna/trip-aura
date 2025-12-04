"use client";
import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { FiSearch, FiUser, FiGlobe, FiMenu, FiX, FiChevronDown, FiPhone, FiMail, FiHeart, FiShoppingBag } from 'react-icons/fi';
import { useRouter, usePathname } from 'next/navigation';

// Use the same color palette as the packages page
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
};

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isDropdownOpen, setIsDropdownOpen] = useState('');
    const [isScrolled, setIsScrolled] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [currency, setCurrency] = useState('USD');
    const [language, setLanguage] = useState('EN');
    const router = useRouter();
    const pathname = usePathname();
    const dropdownRef = useRef(null);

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

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsDropdownOpen('');
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
            setSearchQuery('');
        }
    };

    const toggleDropdown = (dropdown) => {
        setIsDropdownOpen(isDropdownOpen === dropdown ? '' : dropdown);
    };

    const navItems = [
        { name: 'Flights', href: '/flights', hasDropdown: true },
        { name: 'Hotels', href: '/hotels', hasDropdown: true },
        { name: 'Packages', href: '/packages', hasDropdown: false },
        { name: 'Car Rental', href: '/car-rental', hasDropdown: false },
        { name: 'Attractions', href: '/attractions', hasDropdown: false },
    ];

    const currencies = [
        { code: 'USD', symbol: '$' },
        { code: 'EUR', symbol: '€' },
        { code: 'GBP', symbol: '£' },
        { code: 'BDT', symbol: '৳' },
    ];

    const languages = [
        { code: 'EN', name: 'English' },
        { code: 'BN', name: 'বাংলা' },
        { code: 'ES', name: 'Español' },
        { code: 'FR', name: 'Français' },
    ];

    return (
        <>
            {/* Top bar with contact info - NOT STICKY */}
            <div className="relative z-40" style={{ backgroundColor: COLORS.primaryDark }}>
                <div className="container mx-auto px-4">
                    <div className="hidden md:flex justify-between items-center py-3 text-sm text-white">
                        <div className="flex items-center space-x-6">
                            <div className="flex items-center">
                                <FiPhone className="mr-2" />
                                <span>+1 234 567 8900</span>
                            </div>
                            <div className="flex items-center">
                                <FiMail className="mr-2" />
                                <span>support@travelbook.com</span>
                            </div>
                        </div>
                        <div className="flex items-center space-x-4">
                            <div className="relative" ref={dropdownRef}>
                                <button
                                    className="flex items-center space-x-1 hover:text-yellow-400 transition-colors"
                                    onClick={() => toggleDropdown('language')}
                                >
                                    <FiGlobe className="mr-1" />
                                    <span>{language}</span>
                                    <FiChevronDown className={`transform transition-transform ${isDropdownOpen === 'language' ? 'rotate-180' : ''}`} />
                                </button>
                                {isDropdownOpen === 'language' && (
                                    <div className="absolute right-0 mt-2 w-40 rounded-md shadow-xl py-2 z-50" style={{
                                        background: 'rgba(255, 255, 255, 0.95)',
                                        backdropFilter: 'blur(10px)',
                                        border: '1px solid rgba(255, 255, 255, 0.2)'
                                    }}>
                                        {languages.map((lang) => (
                                            <button
                                                key={lang.code}
                                                className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                                                onClick={() => {
                                                    setLanguage(lang.code);
                                                    setIsDropdownOpen('');
                                                }}
                                            >
                                                {lang.name}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                            <div className="relative" ref={dropdownRef}>
                                <button
                                    className="flex items-center space-x-1 hover:text-yellow-400 transition-colors"
                                    onClick={() => toggleDropdown('currency')}
                                >
                                    <span>{currency}</span>
                                    <FiChevronDown className={`transform transition-transform ${isDropdownOpen === 'currency' ? 'rotate-180' : ''}`} />
                                </button>
                                {isDropdownOpen === 'currency' && (
                                    <div className="absolute right-0 mt-2 w-40 rounded-md shadow-xl py-2 z-50" style={{
                                        background: 'rgba(255, 255, 255, 0.95)',
                                        backdropFilter: 'blur(10px)',
                                        border: '1px solid rgba(255, 255, 255, 0.2)'
                                    }}>
                                        {currencies.map((curr) => (
                                            <button
                                                key={curr.code}
                                                className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                                                onClick={() => {
                                                    setCurrency(curr.code);
                                                    setIsDropdownOpen('');
                                                }}
                                            >
                                                {curr.code} {curr.symbol}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main navigation - STICKY */}
            <nav className={`fixed top-0 left-0 right-0 z-30 transition-all duration-300 ${isScrolled ? 'shadow-lg py-2' : 'py-4'}`} style={{
                backgroundColor: isScrolled ? 'rgba(255, 255, 255, 0.9)' : 'rgba(255, 255, 255, 0.85)',
                backdropFilter: 'blur(15px)',
                marginTop: isScrolled ? '0' : '48px',
                boxShadow: isScrolled ? '0 4px 20px rgba(0,0,0,0.1)' : 'none'
            }}>
                <div className="container mx-auto px-4">
                    <div className="flex justify-between items-center">
                        {/* Logo */}
                        <div className="flex items-center">
                            <Link href="/" className="flex items-center group">
                                <div className="ml-4 rounded-2xl shadow-[8px_8px_20px_#d9d9d9,-8px_-8px_20px_#ffffff] transition-all duration-300 group-hover:shadow-[5px_5px_14px_#d3d3d3,-5px_-5px_14px_#ffffff]">
                                    <img
                                        src="/Icon.jpeg"
                                        alt="Logo"
                                        className="h-14 w-14 object-cover rounded-xl transition-all duration-300 group-hover:scale-105"
                                    />
                                </div>
                            </Link>
                        </div>


                        {/* Desktop navigation */}
                        <div className="hidden lg:flex items-center space-x-1">
                            {navItems.map((item) => (
                                <div key={item.name} className="relative" ref={dropdownRef}>
                                    {item.hasDropdown ? (
                                        <button
                                            className={`flex items-center space-x-1 px-4 py-2 rounded-lg transition-all duration-200 ${pathname.startsWith(item.href)
                                                ? 'text-white'
                                                : 'text-gray-700 hover:text-white'
                                                }`}
                                            style={{
                                                backgroundColor: pathname.startsWith(item.href) ? COLORS.primary : 'transparent',
                                                fontWeight: pathname.startsWith(item.href) ? '600' : 'normal'
                                            }}
                                            onClick={(e) => {
                                                e.preventDefault();
                                                toggleDropdown(item.name);
                                            }}
                                        >
                                            <span>{item.name}</span>
                                            <FiChevronDown className={`transform transition-transform ${isDropdownOpen === item.name ? 'rotate-180' : ''}`} />
                                        </button>
                                    ) : (
                                        <Link
                                            href={item.href}
                                            className={`flex items-center space-x-1 px-4 py-2 rounded-lg transition-all duration-200 ${pathname.startsWith(item.href)
                                                ? 'text-white'
                                                : 'text-gray-700 hover:text-white'
                                                }`}
                                            style={{
                                                backgroundColor: pathname.startsWith(item.href) ? COLORS.primary : 'transparent',
                                                fontWeight: pathname.startsWith(item.href) ? '600' : 'normal'
                                            }}
                                        >
                                            <span>{item.name}</span>
                                        </Link>
                                    )}
                                    {item.hasDropdown && isDropdownOpen === item.name && (
                                        <div className="absolute top-full left-0 mt-1 w-56 rounded-lg py-2 z-10" style={{
                                            background: 'rgba(255, 255, 255, 0.95)',
                                            backdropFilter: 'blur(15px)',
                                            border: '1px solid rgba(255, 255, 255, 0.2)',
                                            boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
                                        }}>
                                            {item.name === 'Flights' && (
                                                <>
                                                    <Link href="/flights/one-way" className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors">
                                                        One Way
                                                    </Link>
                                                    <Link href="/flights/round-trip" className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors">
                                                        Round Trip
                                                    </Link>
                                                    <Link href="/flights/multi-city" className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors">
                                                        Multi City
                                                    </Link>
                                                    <Link href="/flights/international" className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors">
                                                        International Flights
                                                    </Link>
                                                </>
                                            )}
                                            {item.name === 'Hotels' && (
                                                <>
                                                    <Link href="/hotels/search" className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors">
                                                        Search Hotels
                                                    </Link>
                                                    <Link href="/hotels/deals" className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors">
                                                        Hotel Deals
                                                    </Link>
                                                    <Link href="/hotels/luxury" className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors">
                                                        Luxury Hotels
                                                    </Link>
                                                    <Link href="/hotels/budget" className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors">
                                                        Budget Hotels
                                                    </Link>
                                                </>
                                            )}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>

                        {/* Right side items */}
                        <div className="hidden md:flex items-center space-x-3">
                            {/* Search bar - desktop only */}
                            <div className="relative">
                                <form onSubmit={handleSearch}>
                                    <input
                                        type="text"
                                        placeholder="Search flights, hotels..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        className="w-64 px-4 py-2 pr-10 text-sm text-gray-700 rounded-full focus:outline-none transition-all duration-200"
                                        style={{
                                            background: 'rgba(255, 255, 255, 0.7)',
                                            backdropFilter: 'blur(10px)',
                                            border: '1px solid rgba(255, 255, 255, 0.3)',
                                            focusRingColor: COLORS.accentGold
                                        }}
                                    />
                                    <button type="submit" className="absolute right-0 top-0 bottom-0 flex items-center justify-center w-10 text-gray-500 hover:text-blue-600 transition-colors">
                                        <FiSearch />
                                    </button>
                                </form>
                            </div>

                            {/* Wishlist */}
                            <Link href="/wishlist" className="relative p-2 text-gray-700 hover:text-blue-600 transition-colors">
                                <FiHeart className="text-xl" />
                                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">3</span>
                            </Link>

                            {/* Cart */}
                            <Link href="/cart" className="relative p-2 text-gray-700 hover:text-blue-600 transition-colors">
                                <FiShoppingBag className="text-xl" />
                                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">2</span>
                            </Link>

                            {/* User account */}
                            <div className="relative" ref={dropdownRef}>
                                <button
                                    className="flex items-center space-x-1 text-gray-700 hover:text-blue-600 transition-colors"
                                    onClick={() => toggleDropdown('account')}
                                >
                                    <FiUser className="text-xl" />
                                    <span className="hidden lg:block ml-1">Account</span>
                                    <FiChevronDown className={`transform transition-transform ${isDropdownOpen === 'account' ? 'rotate-180' : ''}`} />
                                </button>
                                {isDropdownOpen === 'account' && (
                                    <div className="absolute right-0 mt-2 w-48 rounded-lg py-2 z-10" style={{
                                        background: 'rgba(255, 255, 255, 0.95)',
                                        backdropFilter: 'blur(15px)',
                                        border: '1px solid rgba(255, 255, 255, 0.2)',
                                        boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
                                    }}>
                                        <Link href="/account/profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors">
                                            My Profile
                                        </Link>
                                        <Link href="/account/bookings" className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors">
                                            My Bookings
                                        </Link>
                                        <Link href="/account/wishlist" className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors">
                                            Wishlist
                                        </Link>
                                        <Link href="/account/settings" className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors">
                                            Settings
                                        </Link>
                                        <hr className="my-1" style={{ borderColor: '#e5e7eb' }} />
                                        <Link href="/account/login" className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors">
                                            Sign In
                                        </Link>
                                        <Link href="/account/register" className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors">
                                            Register
                                        </Link>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Mobile menu button */}
                        <div className="md:hidden flex items-center space-x-2">
                            {/* Mobile search icon */}
                            <button className="text-gray-700 hover:text-blue-600 focus:outline-none">
                                <FiSearch className="text-xl" />
                            </button>

                            {/* Mobile menu button */}
                            <button
                                onClick={() => setIsMenuOpen(!isMenuOpen)}
                                className="text-gray-700 hover:text-blue-600 focus:outline-none"
                            >
                                {isMenuOpen ? <FiX className="text-2xl" /> : <FiMenu className="text-2xl" />}
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Mobile navigation */}
            {isMenuOpen && (
                <div className="md:hidden fixed inset-0 z-20 overflow-hidden" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                    <div className="h-full w-80 max-w-full overflow-y-auto" style={{
                        background: 'rgba(255, 255, 255, 0.95)',
                        backdropFilter: 'blur(15px)',
                        border: '1px solid rgba(255, 255, 255, 0.2)'
                    }}>
                        <div className="p-4 border-b" style={{ borderColor: COLORS.lightAccent }}>
                            <div className="flex justify-between items-center mb-4">
                                <Link href="/" className="flex items-center">
                                    <img src="https://i.ibb.co.com/q3Xbz9Pt/trip-aura.png" alt="" className='h-12' />
                                </Link>
                                <button
                                    onClick={() => setIsMenuOpen(false)}
                                    className="text-gray-700 hover:text-blue-600 focus:outline-none"
                                >
                                    <FiX className="text-xl" />
                                </button>
                            </div>

                            {/* Mobile search */}
                            <form onSubmit={handleSearch} className="relative">
                                <input
                                    type="text"
                                    placeholder="Search flights, hotels..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full px-4 py-2 pr-10 text-sm text-gray-700 rounded-full focus:outline-none transition-all duration-200"
                                    style={{
                                        background: 'rgba(255, 255, 255, 0.7)',
                                        backdropFilter: 'blur(10px)',
                                        border: '1px solid rgba(255, 255, 255, 0.3)',
                                        focusRingColor: COLORS.accentGold
                                    }}
                                />
                                <button type="submit" className="absolute right-0 top-0 bottom-0 flex items-center justify-center w-10 text-gray-500 hover:text-blue-600">
                                    <FiSearch />
                                </button>
                            </form>
                        </div>

                        <div className="p-4">
                            {/* Mobile nav items */}
                            <div className="space-y-1">
                                {navItems.map((item) => (
                                    <div key={item.name}>
                                        {item.hasDropdown ? (
                                            <button
                                                className={`flex justify-between items-center w-full px-4 py-3 text-base font-medium rounded-lg transition-all duration-200 ${pathname.startsWith(item.href)
                                                    ? 'text-white'
                                                    : 'text-gray-700 hover:text-white'
                                                    }`}
                                                style={{
                                                    backgroundColor: pathname.startsWith(item.href) ? COLORS.primary : 'transparent'
                                                }}
                                                onClick={() => toggleDropdown(item.name)}
                                            >
                                                <span>{item.name}</span>
                                                <FiChevronDown className={`transform transition-transform ${isDropdownOpen === item.name ? 'rotate-180' : ''}`} />
                                            </button>
                                        ) : (
                                            <Link
                                                href={item.href}
                                                className={`flex justify-between items-center w-full px-4 py-3 text-base font-medium rounded-lg transition-all duration-200 ${pathname.startsWith(item.href)
                                                    ? 'text-white'
                                                    : 'text-gray-700 hover:text-white'
                                                    }`}
                                                style={{
                                                    backgroundColor: pathname.startsWith(item.href) ? COLORS.primary : 'transparent'
                                                }}
                                                onClick={() => setIsMenuOpen(false)}
                                            >
                                                <span>{item.name}</span>
                                            </Link>
                                        )}
                                        {item.hasDropdown && isDropdownOpen === item.name && (
                                            <div className="rounded-lg mt-1" style={{
                                                background: 'rgba(255, 255, 255, 0.7)',
                                                backdropFilter: 'blur(10px)',
                                                border: '1px solid rgba(255, 255, 255, 0.3)'
                                            }}>
                                                {item.name === 'Flights' && (
                                                    <>
                                                        <Link href="/flights/one-way" className="block pl-6 pr-4 py-2 text-sm text-gray-600 hover:text-blue-600 transition-colors" onClick={() => setIsMenuOpen(false)}>
                                                            One Way
                                                        </Link>
                                                        <Link href="/flights/round-trip" className="block pl-6 pr-4 py-2 text-sm text-gray-600 hover:text-blue-600 transition-colors" onClick={() => setIsMenuOpen(false)}>
                                                            Round Trip
                                                        </Link>
                                                        <Link href="/flights/multi-city" className="block pl-6 pr-4 py-2 text-sm text-gray-600 hover:text-blue-600 transition-colors" onClick={() => setIsMenuOpen(false)}>
                                                            Multi City
                                                        </Link>
                                                        <Link href="/flights/international" className="block pl-6 pr-4 py-2 text-sm text-gray-600 hover:text-blue-600 transition-colors" onClick={() => setIsMenuOpen(false)}>
                                                            International Flights
                                                        </Link>
                                                    </>
                                                )}
                                                {item.name === 'Hotels' && (
                                                    <>
                                                        <Link href="/hotels/search" className="block pl-6 pr-4 py-2 text-sm text-gray-600 hover:text-blue-600 transition-colors" onClick={() => setIsMenuOpen(false)}>
                                                            Search Hotels
                                                        </Link>
                                                        <Link href="/hotels/deals" className="block pl-6 pr-4 py-2 text-sm text-gray-600 hover:text-blue-600 transition-colors" onClick={() => setIsMenuOpen(false)}>
                                                            Hotel Deals
                                                        </Link>
                                                        <Link href="/hotels/luxury" className="block pl-6 pr-4 py-2 text-sm text-gray-600 hover:text-blue-600 transition-colors" onClick={() => setIsMenuOpen(false)}>
                                                            Luxury Hotels
                                                        </Link>
                                                        <Link href="/hotels/budget" className="block pl-6 pr-4 py-2 text-sm text-gray-600 hover:text-blue-600 transition-colors" onClick={() => setIsMenuOpen(false)}>
                                                            Budget Hotels
                                                        </Link>
                                                    </>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>

                            {/* Mobile user account */}
                            <div className="border-t border-gray-200 pt-4 mt-4">
                                <Link href="/account/login" className="block px-4 py-3 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-lg transition-colors" onClick={() => setIsMenuOpen(false)}>
                                    Sign In
                                </Link>
                                <Link href="/account/register" className="block px-4 py-3 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-lg transition-colors" onClick={() => setIsMenuOpen(false)}>
                                    Register
                                </Link>
                            </div>

                            {/* Mobile language and currency */}
                            <div className="border-t border-gray-200 pt-4 mt-4 grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Language</label>
                                    <select
                                        value={language}
                                        onChange={(e) => setLanguage(e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2"
                                        style={{
                                            background: 'rgba(255, 255, 255, 0.7)',
                                            backdropFilter: 'blur(10px)',
                                            border: '1px solid rgba(255, 255, 255, 0.3)',
                                            focusRingColor: COLORS.accentGold
                                        }}
                                    >
                                        {languages.map((lang) => (
                                            <option key={lang.code} value={lang.code}>{lang.name}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Currency</label>
                                    <select
                                        value={currency}
                                        onChange={(e) => setCurrency(e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2"
                                        style={{
                                            background: 'rgba(255, 255, 255, 0.7)',
                                            backdropFilter: 'blur(10px)',
                                            border: '1px solid rgba(255, 255, 255, 0.3)',
                                            focusRingColor: COLORS.accentGold
                                        }}
                                    >
                                        {currencies.map((curr) => (
                                            <option key={curr.code} value={curr.code}>{curr.code} {curr.symbol}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Add padding to the top of the page to account for fixed navbar */}
            <div style={{ height: isScrolled ? '72px' : '96px' }}></div>
        </>
    );
};

export default Navbar;