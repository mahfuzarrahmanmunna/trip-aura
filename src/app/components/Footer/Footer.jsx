"use client";
import { useState, useEffect } from 'react';
import {
    Facebook, Twitter, Instagram, Linkedin, Youtube, Mail,
    Phone, MapPin, Globe, Send, Heart, Shield,
    Award, Clock, Users, ChevronUp, ArrowRight,
    Plane, Hotel, Car, Map, CreditCard, Menu, X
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

export default function Footer() {
    const [email, setEmail] = useState('');
    const [showScrollTop, setShowScrollTop] = useState(false);
    const [activeSection, setActiveSection] = useState(null);
    const [newsletterStatus, setNewsletterStatus] = useState('');
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleNewsletterSubmit = (e) => {
        e.preventDefault();
        if (email) {
            // Handle newsletter subscription
            console.log('Newsletter subscription:', email);
            setEmail('');
            setNewsletterStatus('success');
            setTimeout(() => setNewsletterStatus(''), 3000);
        }
    };

    const toggleMobileMenu = (section) => {
        if (activeSection === section) {
            setActiveSection(null);
        } else {
            setActiveSection(section);
        }
    };

    const footerLinks = {
        company: [
            { name: 'About Us', href: '/about' },
            { name: 'Our Story', href: '/our-story' },
            { name: 'Careers', href: '/careers' },
            { name: 'Press', href: '/press' },
            { name: 'Blog', href: '/blog' }
        ],
        services: [
            { name: 'Flights', href: '/flights', icon: <Plane className="h-4 w-4" /> },
            { name: 'Hotels', href: '/hotels', icon: <Hotel className="h-4 w-4" /> },
            { name: 'Car Rental', href: '/car-rental', icon: <Car className="h-4 w-4" /> },
            { name: 'Holiday Packages', href: '/packages', icon: <Map className="h-4 w-4" /> },
            { name: 'Travel Insurance', href: '/insurance', icon: <Shield className="h-4 w-4" /> },
            { name: 'Visa Services', href: '/visa', icon: <CreditCard className="h-4 w-4" /> }
        ],
        support: [
            { name: 'Help Center', href: '/help' },
            { name: 'Contact Us', href: '/contact' },
            { name: 'FAQs', href: '/faqs' },
            { name: 'Booking Guide', href: '/booking-guide' },
            { name: 'Payment Options', href: '/payment' },
            { name: 'Refund Policy', href: '/refund' }
        ],
        legal: [
            { name: 'Privacy Policy', href: '/privacy' },
            { name: 'Terms of Service', href: '/terms' },
            { name: 'Cookie Policy', href: '/cookies' },
            { name: 'GDPR Compliance', href: '/gdpr' }
        ]
    };

    const socialLinks = [
        { name: 'Facebook', href: 'https://facebook.com', icon: <Facebook className="h-5 w-5" /> },
        { name: 'Twitter', href: 'https://twitter.com', icon: <Twitter className="h-5 w-5" /> },
        { name: 'Instagram', href: 'https://instagram.com', icon: <Instagram className="h-5 w-5" /> },
        { name: 'LinkedIn', href: 'https://linkedin.com', icon: <Linkedin className="h-5 w-5" /> },
        { name: 'YouTube', href: 'https://youtube.com', icon: <Youtube className="h-5 w-5" /> }
    ];

    const contactInfo = [
        { icon: <Phone className="h-5 w-5" />, text: '+1 234 567 8900', href: 'tel:+12345678900' },
        { icon: <Mail className="h-5 w-5" />, text: 'support@travelbook.com', href: 'mailto:support@travelbook.com' },
        { icon: <MapPin className="h-5 w-5" />, text: '123 Travel Street, NY 10001', href: '#' }
    ];

    return (
        <>
            {/* Main Footer */}
            <footer style={{ backgroundColor: COLORS.primaryDark }}>
                {/* Newsletter Section */}
                <div>
                    <div className="border-b" style={{ borderColor: 'rgba(255, 255, 255, 0.1)' }}>
                        <div className="container mx-auto px-4 py-12">
                            <div className="max-w-4xl mx-auto">
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                                    <div className="text-center lg:text-left">
                                        <h3 className="text-2xl md:text-3xl font-bold mb-4" style={{ color: COLORS.textWhite }}>
                                            Stay Updated with Our Latest Deals
                                        </h3>
                                        <p className="mb-6 opacity-90 text-base md:text-lg" style={{ color: COLORS.textWhite }}>
                                            Subscribe to our newsletter and be the first to know about new destinations and special offers.
                                        </p>
                                        <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto lg:mx-0">
                                            <input
                                                type="email"
                                                placeholder="Enter your email address"
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                required
                                                className="flex-1 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 text-gray-900"
                                                style={{
                                                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                                                    borderColor: 'rgba(255, 255, 255, 0.2)',
                                                    focusRingColor: COLORS.accentGold
                                                }}
                                            />
                                            <button
                                                type="submit"
                                                className="px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:shadow-lg transform hover:-translate-y-1 flex items-center justify-center space-x-2"
                                                style={{
                                                    backgroundColor: COLORS.accentGold,
                                                    color: COLORS.textDark
                                                }}
                                            >
                                                <span>Subscribe</span>
                                                <Send className="h-4 w-4" />
                                            </button>
                                        </form>
                                        {newsletterStatus === 'success' && (
                                            <div className="mt-3 text-sm" style={{ color: COLORS.success }}>
                                                Thank you for subscribing to our newsletter!
                                            </div>
                                        )}
                                    </div>
                                    <div className="hidden lg:flex justify-center">
                                        <div className="relative">
                                            <img
                                                src="https://i.ibb.co.com/q3Xbz9Pt/trip-aura.png"
                                                alt="TravelBook Logo"
                                                className="h-16 brightness-0 invert"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Main Footer Content */}
                    <div className="container mx-auto px-4 py-12">
                        <div className="max-w-6xl mx-auto">
                            {/* Desktop Layout */}
                            <div className="hidden lg:grid grid-cols-5 gap-8">
                                {/* Company Info */}
                                <div className="lg:col-span-1">
                                    <div className="mb-6">
                                        <div className="flex items-center mb-4">
                                            <img
                                                src="https://i.ibb.co.com/q3Xbz9Pt/trip-aura.png"
                                                alt="TravelBook Logo"
                                                className="h-12 brightness-0 invert"
                                            />
                                        </div>
                                    </div>
                                    <p className="mb-4 text-sm opacity-90" style={{ color: COLORS.textWhite }}>
                                        Your trusted travel partner since 2010. We make travel simple, affordable, and memorable.
                                    </p>
                                    <div className="flex space-x-4">
                                        {socialLinks.map((social, index) => (
                                            <a
                                                key={index}
                                                href={social.href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="p-2 rounded-full transition-all duration-300 hover:bg-white/20 hover:scale-110"
                                                style={{ color: COLORS.textWhite }}
                                                title={social.name}
                                            >
                                                {social.icon}
                                            </a>
                                        ))}
                                    </div>
                                </div>

                                {/* Quick Links */}
                                <div className="lg:col-span-1">
                                    <h4 className="text-lg font-semibold mb-4 flex items-center" style={{ color: COLORS.textWhite }}>
                                        Company
                                    </h4>
                                    <ul className="space-y-2">
                                        {footerLinks.company.map((link, index) => (
                                            <li key={index}>
                                                <a
                                                    href={link.href}
                                                    className="text-sm opacity-90 hover:opacity-100 transition-opacity duration-200 flex items-center group"
                                                    style={{ color: COLORS.textWhite }}
                                                >
                                                    <span>{link.name}</span>
                                                    <ArrowRight className="h-3 w-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                                                </a>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Services */}
                                <div className="lg:col-span-1">
                                    <h4 className="text-lg font-semibold mb-4 flex items-center" style={{ color: COLORS.textWhite }}>
                                        Services
                                    </h4>
                                    <ul className="space-y-3">
                                        {footerLinks.services.map((link, index) => (
                                            <li key={index}>
                                                <a
                                                    href={link.href}
                                                    className="text-sm opacity-90 hover:opacity-100 transition-opacity duration-200 flex items-center group"
                                                    style={{ color: COLORS.textWhite }}
                                                >
                                                    {link.icon && <span className="mr-2" style={{ color: COLORS.accentGold }}>{link.icon}</span>}
                                                    <span>{link.name}</span>
                                                    <ArrowRight className="h-3 w-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                                                </a>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Support */}
                                <div className="lg:col-span-1">
                                    <h4 className="text-lg font-semibold mb-4 flex items-center" style={{ color: COLORS.textWhite }}>
                                        Support
                                    </h4>
                                    <ul className="space-y-2">
                                        {footerLinks.support.map((link, index) => (
                                            <li key={index}>
                                                <a
                                                    href={link.href}
                                                    className="text-sm opacity-90 hover:opacity-100 transition-opacity duration-200 flex items-center group"
                                                    style={{ color: COLORS.textWhite }}
                                                >
                                                    <span>{link.name}</span>
                                                    <ArrowRight className="h-3 w-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                                                </a>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Contact Info */}
                                <div className="lg:col-span-1">
                                    <h4 className="text-lg font-semibold mb-4 flex items-center" style={{ color: COLORS.textWhite }}>
                                        Contact Info
                                    </h4>
                                    <div className="space-y-3">
                                        {contactInfo.map((contact, index) => (
                                            <a
                                                key={index}
                                                href={contact.href}
                                                className="text-sm opacity-90 hover:opacity-100 transition-opacity duration-200 flex items-center"
                                                style={{ color: COLORS.textWhite }}
                                            >
                                                <span className="mr-2" style={{ color: COLORS.accentGold }}>{contact.icon}</span>
                                                <span>{contact.text}</span>
                                            </a>
                                        ))}
                                    </div>

                                    {/* Payment Methods */}
                                    <div className="mt-6">
                                        <h5 className="text-sm font-semibold mb-3" style={{ color: COLORS.textWhite }}>
                                            We Accept
                                        </h5>
                                        <div className="flex flex-wrap gap-2">
                                            {['Visa', 'Mastercard', 'Amex', 'PayPal'].map((method, index) => (
                                                <div
                                                    key={index}
                                                    className="px-3 py-1 rounded text-xs font-medium"
                                                    style={{
                                                        backgroundColor: 'rgba(255, 255, 255, 0.1)',
                                                        color: COLORS.textWhite,
                                                        border: '1px solid rgba(255, 255, 255, 0.2)'
                                                    }}
                                                >
                                                    {method}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Mobile Layout */}
                            <div className="lg:hidden">
                                {/* Company Info */}
                                <div className="mb-8">
                                    <div className="flex items-center mb-4">
                                        <img
                                            src="https://i.ibb.co.com/q3Xbz9Pt/trip-aura.png"
                                            alt="TravelBook Logo"
                                            className="h-12 brightness-0 invert"
                                        />
                                    </div>
                                    <p className="mb-4 text-sm opacity-90" style={{ color: COLORS.textWhite }}>
                                        Your trusted travel partner since 2010. We make travel simple, affordable, and memorable.
                                    </p>
                                    <div className="flex space-x-4">
                                        {socialLinks.map((social, index) => (
                                            <a
                                                key={index}
                                                href={social.href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="p-2 rounded-full transition-all duration-300 hover:bg-white/20 hover:scale-110"
                                                style={{ color: COLORS.textWhite }}
                                                title={social.name}
                                            >
                                                {social.icon}
                                            </a>
                                        ))}
                                    </div>
                                </div>

                                {/* Accordion Menus */}
                                <div className="space-y-4">
                                    {/* Company Accordion */}
                                    <div className="border-b" style={{ borderColor: 'rgba(255, 255, 255, 0.1)' }}>
                                        <button
                                            onClick={() => toggleMobileMenu('company')}
                                            className="flex justify-between items-center w-full py-3 text-left"
                                        >
                                            <h4 className="text-lg font-semibold" style={{ color: COLORS.textWhite }}>
                                                Company
                                            </h4>
                                            {activeSection === 'company' ? <X className="h-5 w-5" /> : <ChevronUp className="h-5 w-5 transform rotate-180" />}
                                        </button>
                                        {activeSection === 'company' && (
                                            <ul className="pb-4 space-y-2">
                                                {footerLinks.company.map((link, index) => (
                                                    <li key={index}>
                                                        <a
                                                            href={link.href}
                                                            className="text-sm opacity-90 hover:opacity-100 transition-opacity duration-200 flex items-center group"
                                                            style={{ color: COLORS.textWhite }}
                                                        >
                                                            <span>{link.name}</span>
                                                            <ArrowRight className="h-3 w-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                                                        </a>
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                    </div>

                                    {/* Services Accordion */}
                                    <div className="border-b" style={{ borderColor: 'rgba(255, 255, 255, 0.1)' }}>
                                        <button
                                            onClick={() => toggleMobileMenu('services')}
                                            className="flex justify-between items-center w-full py-3 text-left"
                                        >
                                            <h4 className="text-lg font-semibold" style={{ color: COLORS.textWhite }}>
                                                Services
                                            </h4>
                                            {activeSection === 'services' ? <X className="h-5 w-5" /> : <ChevronUp className="h-5 w-5 transform rotate-180" />}
                                        </button>
                                        {activeSection === 'services' && (
                                            <ul className="pb-4 space-y-3">
                                                {footerLinks.services.map((link, index) => (
                                                    <li key={index}>
                                                        <a
                                                            href={link.href}
                                                            className="text-sm opacity-90 hover:opacity-100 transition-opacity duration-200 flex items-center group"
                                                            style={{ color: COLORS.textWhite }}
                                                        >
                                                            {link.icon && <span className="mr-2" style={{ color: COLORS.accentGold }}>{link.icon}</span>}
                                                            <span>{link.name}</span>
                                                            <ArrowRight className="h-3 w-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                                                        </a>
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                    </div>

                                    {/* Support Accordion */}
                                    <div className="border-b" style={{ borderColor: 'rgba(255, 255, 255, 0.1)' }}>
                                        <button
                                            onClick={() => toggleMobileMenu('support')}
                                            className="flex justify-between items-center w-full py-3 text-left"
                                        >
                                            <h4 className="text-lg font-semibold" style={{ color: COLORS.textWhite }}>
                                                Support
                                            </h4>
                                            {activeSection === 'support' ? <X className="h-5 w-5" /> : <ChevronUp className="h-5 w-5 transform rotate-180" />}
                                        </button>
                                        {activeSection === 'support' && (
                                            <ul className="pb-4 space-y-2">
                                                {footerLinks.support.map((link, index) => (
                                                    <li key={index}>
                                                        <a
                                                            href={link.href}
                                                            className="text-sm opacity-90 hover:opacity-100 transition-opacity duration-200 flex items-center group"
                                                            style={{ color: COLORS.textWhite }}
                                                        >
                                                            <span>{link.name}</span>
                                                            <ArrowRight className="h-3 w-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                                                        </a>
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                    </div>

                                    {/* Contact Info Accordion */}
                                    <div className="border-b" style={{ borderColor: 'rgba(255, 255, 255, 0.1)' }}>
                                        <button
                                            onClick={() => toggleMobileMenu('contact')}
                                            className="flex justify-between items-center w-full py-3 text-left"
                                        >
                                            <h4 className="text-lg font-semibold" style={{ color: COLORS.textWhite }}>
                                                Contact Info
                                            </h4>
                                            {activeSection === 'contact' ? <X className="h-5 w-5" /> : <ChevronUp className="h-5 w-5 transform rotate-180" />}
                                        </button>
                                        {activeSection === 'contact' && (
                                            <div className="pb-4">
                                                <div className="space-y-3 mb-4">
                                                    {contactInfo.map((contact, index) => (
                                                        <a
                                                            key={index}
                                                            href={contact.href}
                                                            className="text-sm opacity-90 hover:opacity-100 transition-opacity duration-200 flex items-center"
                                                            style={{ color: COLORS.textWhite }}
                                                        >
                                                            <span className="mr-2" style={{ color: COLORS.accentGold }}>{contact.icon}</span>
                                                            <span>{contact.text}</span>
                                                        </a>
                                                    ))}
                                                </div>

                                                {/* Payment Methods */}
                                                <div>
                                                    <h5 className="text-sm font-semibold mb-3" style={{ color: COLORS.textWhite }}>
                                                        We Accept
                                                    </h5>
                                                    <div className="flex flex-wrap gap-2">
                                                        {['Visa', 'Mastercard', 'Amex', 'PayPal'].map((method, index) => (
                                                            <div
                                                                key={index}
                                                                className="px-3 py-1 rounded text-xs font-medium"
                                                                style={{
                                                                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                                                                    color: COLORS.textWhite,
                                                                    border: '1px solid rgba(255, 255, 255, 0.2)'
                                                                }}
                                                            >
                                                                {method}
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Trust Badges */}
                            <div className="border-t mt-8 pt-8" style={{ borderColor: 'rgba(255, 255, 255, 0.1)' }}>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    <div className="flex items-center justify-center md:justify-start">
                                        <Shield className="h-6 w-6 mr-2" style={{ color: COLORS.accentGold }} />
                                        <div>
                                            <p className="text-sm font-semibold" style={{ color: COLORS.textWhite }}>Secure Booking</p>
                                            <p className="text-xs opacity-80" style={{ color: COLORS.textWhite }}>SSL Encrypted</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-center md:justify-start">
                                        <Award className="h-6 w-6 mr-2" style={{ color: COLORS.accentGold }} />
                                        <div>
                                            <p className="text-sm font-semibold" style={{ color: COLORS.textWhite }}>Best Price Guarantee</p>
                                            <p className="text-xs opacity-80" style={{ color: COLORS.textWhite }}>Match any lower price</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-center md:justify-start">
                                        <Users className="h-6 w-6 mr-2" style={{ color: COLORS.accentGold }} />
                                        <div>
                                            <p className="text-sm font-semibold" style={{ color: COLORS.textWhite }}>24/7 Support</p>
                                            <p className="text-xs opacity-80" style={{ color: COLORS.textWhite }}>Always here to help</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Footer */}
                <div className="border-t" style={{ borderColor: 'rgba(255, 255, 255, 0.1)' }}>
                    <div className="container mx-auto px-4 py-6">
                        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                            <div className="flex flex-col md:flex-row items-center gap-4 text-sm">
                                <span style={{ color: COLORS.textWhite }}>
                                    © {new Date().getFullYear()} TravelBook. All rights reserved.
                                </span>
                                <div className="flex flex-wrap gap-4">
                                    {footerLinks.legal.map((link, index) => (
                                        <a
                                            key={index}
                                            href={link.href}
                                            className="opacity-80 hover:opacity-100 transition-opacity duration-200"
                                            style={{ color: COLORS.textWhite }}
                                        >
                                            {link.name}
                                        </a>
                                    ))}
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <span className="text-sm" style={{ color: COLORS.textWhite }}>
                                    Made with
                                </span>
                                <Heart className="h-4 w-4" style={{ color: COLORS.danger }} />
                                <span className="text-sm" style={{ color: COLORS.textWhite }}>
                                    by TravelBook Team
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>

            {/* Scroll to Top Button */}
            {showScrollTop && (
                <button
                    onClick={scrollToTop}
                    className="fixed bottom-6 right-6 p-3 rounded-full shadow-lg transition-all duration-300 hover:shadow-xl z-50"
                    style={{
                        backgroundColor: COLORS.accentGold,
                        color: COLORS.textDark
                    }}
                >
                    <ChevronUp className="h-5 w-5" />
                </button>
            )}
        </>
    );
}