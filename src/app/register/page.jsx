"use client";
import { useState, useEffect, useRef } from 'react';
import Head from 'next/head';
import dynamic from 'next/dynamic';
import {
    User, Mail, Lock, Eye, EyeOff, Phone, MapPin, Calendar,
    Check, AlertCircle, ArrowRight, Plane, Shield, CreditCard,
    Globe, Camera, Sparkles, ChevronLeft, UserPlus, CheckCircle,
    Zap, Gift, Star, Heart, Map, Compass, Users, Award, Mountain,
    Waves, Trees, Sun, Cloud, Navigation, Briefcase, Building
} from 'lucide-react';
import GoogleLoginButton from '../components/GoogleLoginButton/GoogleLoginButton';

// Dynamically import Lottie to avoid SSR issues
const Lottie = dynamic(() => import('lottie-react'), { ssr: false });

// Professional color palette with refined glassmorphism
const COLORS = {
    primaryDark: '#0a192f',
    primary: '#112240',
    secondary: '#172a45',
    accentGold: '#f6d55c',
    accentLight: '#ffe8a1',
    backgroundCream: '#f8fafc',
    textWhite: '#ffffff',
    textDark: '#0a192f',
    textMuted: '#64748b',
    lightAccent: '#e2e8f0',
    gradientStart: '#112240',
    gradientEnd: '#0a192f',
    shadow: 'rgba(10, 25, 47, 0.2)',
    success: '#10b981',
    danger: '#ef4444',
    warning: '#f59e0b',
    info: '#3b82f6',
    glass: 'rgba(255, 255, 255, 0.08)',
    glassBorder: 'rgba(255, 255, 255, 0.12)'
};

// Simple Lottie animation data (properly formatted)
const travelAnimationData = {
    "v": "5.5.2",
    "fr": 30,
    "ip": 0,
    "op": 180,
    "w": 600,
    "h": 600,
    "nm": "Travel Animation",
    "ddd": 0,
    "assets": [],
    "layers": [
        {
            "ddd": 0,
            "ind": 1,
            "ty": 4,
            "nm": "Plane",
            "sr": 1,
            "ks": {
                "o": { "a": 0, "k": 100 },
                "r": { "a": 0, "k": 0 },
                "p": {
                    "a": 1,
                    "k": [
                        { "t": 0, "s": [100, 300, 0] },
                        { "t": 90, "s": [500, 100, 0] },
                        { "t": 180, "s": [100, 300, 0] }
                    ]
                },
                "a": { "a": 0, "k": [0, 0] },
                "s": {
                    "a": 1,
                    "k": [
                        { "t": 0, "s": [80, 80, 100] },
                        { "t": 45, "s": [100, 100, 100] },
                        { "t": 90, "s": [80, 80, 100] },
                        { "t": 135, "s": [100, 100, 100] },
                        { "t": 180, "s": [80, 80, 100] }
                    ]
                }
            },
            "ao": 0,
            "shapes": [
                {
                    "ty": "gr",
                    "it": [
                        {
                            "ty": "sh",
                            "d": 1,
                            "ks": {
                                "a": 0,
                                "k": {
                                    "i": [[0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0]],
                                    "o": [[0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0]],
                                    "v": [[-20, -5], [-20, 5], [-10, 10], [10, 10], [20, 5], [20, -5], [10, -10], [-10, -10]],
                                    "c": true
                                }
                            },
                            "fill": { "a": 0, "k": [0.2, 0.6, 1, 1] },
                            "s": { "a": 0, "k": [3] }
                        },
                        {
                            "ty": "sh",
                            "d": 1,
                            "ks": {
                                "a": 0,
                                "k": {
                                    "i": [[0, 0], [0, 0], [0, 0]],
                                    "o": [[0, 0], [0, 0], [0, 0]],
                                    "v": [[-10, 0], [0, -20], [10, 0]],
                                    "c": true
                                }
                            },
                            "fill": { "a": 0, "k": [0.9, 0.6, 0.2, 1] },
                            "s": { "a": 0, "k": [3] }
                        }
                    ]
                }
            ]
        },
        {
            "ddd": 0,
            "ind": 2,
            "ty": 4,
            "nm": "Mountain 1",
            "sr": 1,
            "ks": {
                "o": { "a": 0, "k": 100 },
                "r": { "a": 0, "k": 0 },
                "p": { "a": 0, "k": [150, 450, 0] },
                "a": { "a": 0, "k": [0, 0] },
                "s": { "a": 0, "k": [100, 100, 100] }
            },
            "ao": 0,
            "shapes": [
                {
                    "ty": "gr",
                    "it": [
                        {
                            "ty": "sh",
                            "d": 1,
                            "ks": {
                                "a": 0,
                                "k": {
                                    "i": [[0, 0], [0, 0], [0, 0]],
                                    "o": [[0, 0], [0, 0], [0, 0]],
                                    "v": [[0, -100], [-150, 150], [150, 150]],
                                    "c": true
                                }
                            },
                            "fill": { "a": 0, "k": [0.4, 0.5, 0.7, 1] },
                            "s": { "a": 0, "k": [3] }
                        }
                    ]
                }
            ]
        },
        {
            "ddd": 0,
            "ind": 3,
            "ty": 4,
            "nm": "Mountain 2",
            "sr": 1,
            "ks": {
                "o": { "a": 0, "k": 100 },
                "r": { "a": 0, "k": 0 },
                "p": { "a": 0, "k": [450, 450, 0] },
                "a": { "a": 0, "k": [0, 0] },
                "s": { "a": 0, "k": [100, 100, 100] }
            },
            "ao": 0,
            "shapes": [
                {
                    "ty": "gr",
                    "it": [
                        {
                            "ty": "sh",
                            "d": 1,
                            "ks": {
                                "a": 0,
                                "k": {
                                    "i": [[0, 0], [0, 0], [0, 0]],
                                    "o": [[0, 0], [0, 0], [0, 0]],
                                    "v": [[0, -80], [-120, 150], [120, 150]],
                                    "c": true
                                }
                            },
                            "fill": { "a": 0, "k": [0.5, 0.6, 0.8, 1] },
                            "s": { "a": 0, "k": [3] }
                        }
                    ]
                }
            ]
        },
        {
            "ddd": 0,
            "ind": 4,
            "ty": 4,
            "nm": "Sun",
            "sr": 1,
            "ks": {
                "o": { "a": 0, "k": 100 },
                "r": {
                    "a": 1,
                    "k": [
                        { "t": 0, "s": [0] },
                        { "t": 180, "s": [360] }
                    ]
                },
                "p": { "a": 0, "k": [500, 100, 0] },
                "a": { "a": 0, "k": [0, 0] },
                "s": { "a": 0, "k": [100, 100, 100] }
            },
            "ao": 0,
            "shapes": [
                {
                    "ty": "gr",
                    "it": [
                        {
                            "ty": "sr",
                            "sy": 1,
                            "d": 1,
                            "pt": { "a": 0, "k": 40 },
                            "p": { "a": 0, "k": [0, 0] },
                            "r": { "a": 0, "k": 0 },
                            "ir": { "a": 0, "k": 0 },
                            "is": { "a": 0, "k": 0 },
                            "or": { "a": 0, "k": 0 },
                            "os": { "a": 0, "k": 0 }
                        },
                        {
                            "ty": "tr",
                            "p": { "a": 0, "k": [0, 0] },
                            "a": { "a": 0, "k": [0, 0] },
                            "s": { "a": 0, "k": [100, 100] },
                            "r": { "a": 0, "k": 0 },
                            "o": { "a": 0, "k": 100 }
                        }
                    ]
                }
            ]
        },
        {
            "ddd": 0,
            "ind": 5,
            "ty": 4,
            "nm": "Cloud 1",
            "sr": 1,
            "ks": {
                "o": { "a": 0, "k": 100 },
                "r": { "a": 0, "k": 0 },
                "p": {
                    "a": 1,
                    "k": [
                        { "t": 0, "s": [100, 150, 0] },
                        { "t": 180, "s": [500, 150, 0] }
                    ]
                },
                "a": { "a": 0, "k": [0, 0] },
                "s": { "a": 0, "k": [100, 100, 100] }
            },
            "ao": 0,
            "shapes": [
                {
                    "ty": "gr",
                    "it": [
                        {
                            "ty": "el",
                            "s": { "a": 0, "k": [60, 30] },
                            "p": { "a": 0, "k": [0, 0] },
                            "fill": { "a": 0, "k": [1, 1, 1, 0.8] },
                            "s": { "a": 0, "k": [3] }
                        }
                    ]
                }
            ]
        },
        {
            "ddd": 0,
            "ind": 6,
            "ty": 4,
            "nm": "Cloud 2",
            "sr": 1,
            "ks": {
                "o": { "a": 0, "k": 100 },
                "r": { "a": 0, "k": 0 },
                "p": {
                    "a": 1,
                    "k": [
                        { "t": 0, "s": [500, 200, 0] },
                        { "t": 180, "s": [100, 200, 0] }
                    ]
                },
                "a": { "a": 0, "k": [0, 0] },
                "s": { "a": 0, "k": [100, 100, 100] }
            },
            "ao": 0,
            "shapes": [
                {
                    "ty": "gr",
                    "it": [
                        {
                            "ty": "el",
                            "s": { "a": 0, "k": [50, 25] },
                            "p": { "a": 0, "k": [0, 0] },
                            "fill": { "a": 0, "k": [1, 1, 1, 0.7] },
                            "s": { "a": 0, "k": [3] }
                        }
                    ]
                }
            ]
        }
    ]
};

// Success animation
const successAnimationData = {
    "v": "5.5.2",
    "fr": 30,
    "ip": 0,
    "op": 60,
    "w": 200,
    "h": 200,
    "layers": [{
        "ddd": 0,
        "ind": 1,
        "ty": 4,
        "nm": "Success",
        "ks": {
            "o": { "a": 1, "k": [{ "t": 0, "s": [0] }, { "t": 10, "s": [100] }, { "t": 50, "s": [100] }, { "t": 60, "s": [0] }] },
            "r": { "a": 0, "k": 0 },
            "p": { "a": 0, "k": [100, 100] },
            "a": { "a": 0, "k": [0, 0] },
            "s": { "a": 1, "k": [{ "t": 0, "s": [0, 0, 100] }, { "t": 20, "s": [120, 120, 100] }, { "t": 40, "s": [100, 100, 100] }] }
        },
        "shapes": [{
            "ty": "gr",
            "it": [
                {
                    "ty": "sh",
                    "d": 1,
                    "ks": {
                        "a": 0,
                        "k": {
                            "i": [[0, 0], [0, 0], [0, 0]],
                            "o": [[0, 0], [0, 0], [0, 0]],
                            "v": [[-20, 0], [0, 20], [30, -10]],
                            "c": false
                        }
                    },
                    "fill": { "a": 0, "k": [0, 1, 0] },
                    "s": { "a": 0, "k": [3] }
                }
            ]
        }]
    }]
};

// Loading animation
const loadingAnimationData = {
    "v": "5.5.2",
    "fr": 30,
    "ip": 0,
    "op": 60,
    "w": 100,
    "h": 100,
    "layers": [{
        "ddd": 0,
        "ind": 1,
        "ty": 4,
        "nm": "Loading",
        "ks": {
            "o": { "a": 0, "k": 100 },
            "r": { "a": 1, "k": [{ "t": 0, "s": [0] }, { "t": 60, "s": [360] }] },
            "p": { "a": 0, "k": [50, 50] },
            "a": { "a": 0, "k": [0, 0] },
            "s": { "a": 0, "k": [100, 100, 100] }
        },
        "shapes": [{
            "ty": "gr",
            "it": [
                {
                    "ty": "sr",
                    "sy": 1,
                    "d": 1,
                    "pt": { "a": 0, "k": 4 },
                    "p": { "a": 0, "k": [0, 0] },
                    "r": { "a": 0, "k": 20 },
                    "ir": { "a": 0, "k": 0 },
                    "is": { "a": 0, "k": 0 },
                    "or": { "a": 0, "k": 0 },
                    "os": { "a": 0, "k": 0 }
                }
            ]
        }]
    }]
};

export default function RegisterPage() {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: '',
        dateOfBirth: '',
        country: '',
        agreeTerms: false,
        newsletter: false
    });

    const [errors, setErrors] = useState({});
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [passwordStrength, setPasswordStrength] = useState(0);
    const [isFocused, setIsFocused] = useState('');
    const [fieldProgress, setFieldProgress] = useState({});
    const [showConfetti, setShowConfetti] = useState(false);

    const formRef = useRef(null);

    // Password strength checker
    useEffect(() => {
        if (formData.password) {
            let strength = 0;
            if (formData.password.length >= 8) strength++;
            if (formData.password.match(/[a-z]/) && formData.password.match(/[A-Z]/)) strength++;
            if (formData.password.match(/[0-9]/)) strength++;
            if (formData.password.match(/[^a-zA-Z0-9]/)) strength++;
            setPasswordStrength(strength);
        } else {
            setPasswordStrength(0);
        }
    }, [formData.password]);

    // Field progress animation
    useEffect(() => {
        const progress = {};
        if (formData.firstName) progress.firstName = 33;
        if (formData.lastName) progress.lastName = 33;
        if (formData.email) progress.email = 33;
        if (formData.phone) progress.phone = 33;
        if (formData.password) progress.password = 33;
        if (formData.confirmPassword) progress.confirmPassword = 33;
        if (formData.dateOfBirth) progress.dateOfBirth = 33;
        if (formData.country) progress.country = 33;
        setFieldProgress(progress);
    }, [formData]);

    // Form validation
    const validateForm = () => {
        const newErrors = {};

        if (!formData.firstName.trim()) {
            newErrors.firstName = 'First name is required';
        }

        if (!formData.lastName.trim()) {
            newErrors.lastName = 'Last name is required';
        }

        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Email is invalid';
        }

        if (!formData.phone.trim()) {
            newErrors.phone = 'Phone number is required';
        }

        if (!formData.password) {
            newErrors.password = 'Password is required';
        } else if (formData.password.length < 8) {
            newErrors.password = 'Password must be at least 8 characters';
        }

        if (!formData.confirmPassword) {
            newErrors.confirmPassword = 'Please confirm your password';
        } else if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match';
        }

        if (!formData.dateOfBirth) {
            newErrors.dateOfBirth = 'Date of birth is required';
        }

        if (!formData.country) {
            newErrors.country = 'Please select your country';
        }

        if (!formData.agreeTerms) {
            newErrors.agreeTerms = 'You must agree to terms and conditions';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    // Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        setIsLoading(true);

        // Simulate API call
        setTimeout(() => {
            setIsLoading(false);
            setIsSuccess(true);
            setShowConfetti(true);
            // Reset form after successful registration
            setTimeout(() => {
                setFormData({
                    firstName: '',
                    lastName: '',
                    email: '',
                    phone: '',
                    password: '',
                    confirmPassword: '',
                    dateOfBirth: '',
                    country: '',
                    agreeTerms: false,
                    newsletter: false
                });
                setShowConfetti(false);
            }, 5000);
        }, 3000);
    };

    // Handle input changes
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));

        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    // Get password strength color
    const getPasswordStrengthColor = () => {
        if (passwordStrength === 0) return 'bg-gray-400';
        if (passwordStrength === 1) return 'bg-red-500';
        if (passwordStrength === 2) return 'bg-yellow-500';
        if (passwordStrength === 3) return 'bg-blue-500';
        return 'bg-green-500';
    };

    // Get password strength text
    const getPasswordStrengthText = () => {
        if (passwordStrength === 0) return '';
        if (passwordStrength === 1) return 'Weak';
        if (passwordStrength === 2) return 'Fair';
        if (passwordStrength === 3) return 'Good';
        return 'Strong';
    };

    return (
        <div className="min-h-screen relative overflow-hidden flex" style={{ backgroundColor: COLORS.backgroundCream }}>
            <Head>
                <title>Register - Aurora Expeditions</title>
                <meta name="description" content="Create your Aurora Expeditions account and start your journey" />
                <link rel="icon" href="/favicon.ico" />
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
                <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
            </Head>

            {/* Animated Background Pattern */}
            <div className="fixed inset-0 opacity-5 pointer-events-none">
                <div className="absolute inset-0" style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                }}></div>
            </div>

            {/* Left Side - Lottie Animation */}
            <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-900/90 via-purple-900/80 to-indigo-900/90"></div>
                    <img src="https://picsum.photos/seed/travel-bg/1920/1080.jpg" alt="Travel background" className="w-full h-full object-cover" />
                </div>

                <div className="relative z-10 flex flex-col justify-center items-center p-12 text-gray-700">
                    {/* Animated Lottie */}
                    <div className="w-full max-w-md mb-8">
                        {typeof window !== 'undefined' && <Lottie animationData={travelAnimationData} loop={true} />}
                    </div>

                    {/* Content */}
                    <div className="text-center animate-fade-in">
                        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-[#FFD700]/50" style={{
                            fontFamily: 'Playfair Display, serif'
                        }}>
                            Aurora Expeditions
                        </h1>
                        <p className="text-xl mb-6 text-gray-700/90">
                            Discover world&apos;s most extraordinary destinations
                        </p>

                        {/* Features */}
                        <div className="grid grid-cols-3 gap-4 mt-8">
                            <div className="text-center animate-slide-up" style={{ animationDelay: '0.2s' }}>
                                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full backdrop-blur-md bg-white/10 border-2 border-white/40 mb-2 hover:border-yellow-400/60 transition-all duration-300 hover:scale-110">
                                    <MapPin className="h-8 w-8" />
                                </div>
                                <p className="text-sm">50+ Destinations</p>
                            </div>
                            <div className="text-center animate-slide-up" style={{ animationDelay: '0.4s' }}>
                                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full backdrop-blur-md bg-white/10 border-2 border-white/40 mb-2 hover:border-yellow-400/60 transition-all duration-300 hover:scale-110">
                                    <Star className="h-8 w-8" />
                                </div>
                                <p className="text-sm">Premium Tours</p>
                            </div>
                            <div className="text-center animate-slide-up" style={{ animationDelay: '0.6s' }}>
                                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full backdrop-blur-md bg-white/10 border-2 border-white/40 mb-2 hover:border-yellow-400/60 transition-all duration-300 hover:scale-110">
                                    <Users className="h-8 w-8" />
                                </div>
                                <p className="text-sm">Expert Guides</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Side - Registration Form */}
            <div className="w-full lg:w-1/2 relative">
                {/* Mobile Background */}
                <div className="lg:hidden absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-900/90 via-purple-900/80 to-indigo-900/90"></div>
                    <img src="https://picsum.photos/seed/travel-bg/1920/1080.jpg" alt="Travel background" className="w-full h-full object-cover" />
                </div>

                {/* Form Container */}
                <div className="relative z-10 min-h-screen flex flex-col justify-center p-6 lg:p-12">
                    {/* Back Button */}
                    <button
                        onClick={() => window.history.back()}
                        className="group flex items-center space-x-2 text-gray-700/80 hover:text-gray-700 transition-all duration-300 backdrop-blur-md bg-white/10 px-4 py-2 rounded-full border-2 border-white/40 hover:bg-white/20 hover:scale-105 hover:shadow-lg w-fit mb-6 lg:hidden"
                    >
                        <ChevronLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
                        <span>Back</span>
                    </button>

                    <div className="max-w-md mx-auto w-full">
                        {/* Logo and Title - Mobile */}
                        <div className="lg:hidden text-center mb-8">
                            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full backdrop-blur-md bg-white/20 border-2 border-white/40 mb-4">
                                <Plane className="h-10 w-10 text-gray-700" />
                            </div>
                            <h1 className="text-3xl font-bold mb-2" style={{
                                color: COLORS.textWhite,
                                fontFamily: 'Playfair Display, serif'
                            }}>
                                Join Aurora Expeditions
                            </h1>
                            <p className="text-gray-700/80">Create your account and start your journey</p>
                        </div>

                        {/* Progress Bar */}
                        <div className="mb-6 animate-slide-up" style={{ animationDelay: '0.6s' }}>
                            <div className="flex justify-between text-gray-700/60 text-xs mb-2">
                                <span>Profile Completion</span>
                                <span>{Math.round(Object.values(fieldProgress).reduce((a, b) => a + b, 0) / 8)}%</span>
                            </div>
                            <div className="w-full bg-white/20 rounded-full h-2 overflow-hidden border border-white/20">
                                <div
                                    className="h-full bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full transition-all duration-500 ease-out border border-yellow-400/30"
                                    style={{ width: `${Object.values(fieldProgress).reduce((a, b) => a + b, 0) / 8}%` }}
                                ></div>
                            </div>
                        </div>

                        {/* Register Form */}
                        <div className="relative animate-slide-up hover:shadow-3xl transition-shadow duration-300" style={{ animationDelay: '0.8s' }}>
                            {/* Decorative gradient border */}
                            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-yellow-400/20 via-blue-400/20 to-purple-400/20 blur-md"></div>

                            {/* Main form container */}
                            <div className="relative backdrop-blur-md bg-white/10 rounded-2xl shadow-2xl border-2 border-white/40 p-6 md:p-8">
                                {/* Decorative corners */}
                                <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-yellow-400/60 rounded-tl-lg"></div>
                                <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-yellow-400/60 rounded-tr-lg"></div>
                                <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-yellow-400/60 rounded-bl-lg"></div>
                                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-yellow-400/60 rounded-br-lg"></div>

                                {!isSuccess ? (
                                    <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
                                        {/* Name Fields */}
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="transform transition-all duration-300 hover:scale-105">
                                                <label className="block text-sm font-medium mb-1 text-gray-700 flex items-center">
                                                    <User className="h-4 w-4 mr-1" />
                                                    First Name
                                                </label>
                                                <div className="relative">
                                                    <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-yellow-400/5 to-blue-400/5 blur-sm"></div>
                                                    <input
                                                        type="text"
                                                        name="firstName"
                                                        value={formData.firstName}
                                                        onChange={handleChange}
                                                        onFocus={() => setIsFocused('firstName')}
                                                        onBlur={() => setIsFocused('')}
                                                        className={`relative w-full px-4 py-3 rounded-lg backdrop-blur-md transition-all duration-300 ${isFocused === 'firstName'
                                                            ? 'bg-white/25 border-2 border-yellow-400/60 shadow-lg shadow-yellow-400/20 scale-[1.02]'
                                                            : 'bg-white/10 border-2 border-white/40 hover:border-white/60'
                                                            } text-gray-700 placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-yellow-400/30`}
                                                        placeholder="John"
                                                    />
                                                    {fieldProgress.firstName > 0 && (
                                                        <div className="absolute right-2 top-1/2 transform -translate-y-1/2">
                                                            <CheckCircle className="h-4 w-4 text-green-400 animate-scale-in" />
                                                        </div>
                                                    )}
                                                </div>
                                                {errors.firstName && (
                                                    <p className="text-red-300 text-xs mt-1 flex items-center animate-shake">
                                                        <AlertCircle className="h-3 w-3 mr-1" />
                                                        {errors.firstName}
                                                    </p>
                                                )}
                                            </div>

                                            <div className="transform transition-all duration-300 hover:scale-105">
                                                <label className="block text-sm font-medium mb-1 text-gray-700 flex items-center">
                                                    <User className="h-4 w-4 mr-1" />
                                                    Last Name
                                                </label>
                                                <div className="relative">
                                                    <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-yellow-400/5 to-blue-400/5 blur-sm"></div>
                                                    <input
                                                        type="text"
                                                        name="lastName"
                                                        value={formData.lastName}
                                                        onChange={handleChange}
                                                        onFocus={() => setIsFocused('lastName')}
                                                        onBlur={() => setIsFocused('')}
                                                        className={`relative w-full px-4 py-3 rounded-lg backdrop-blur-md transition-all duration-300 ${isFocused === 'lastName'
                                                            ? 'bg-white/25 border-2 border-yellow-400/60 shadow-lg shadow-yellow-400/20 scale-[1.02]'
                                                            : 'bg-white/10 border-2 border-white/40 hover:border-white/60'
                                                            } text-gray-700 placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-yellow-400/30`}
                                                        placeholder="Doe"
                                                    />
                                                    {fieldProgress.lastName > 0 && (
                                                        <div className="absolute right-2 top-1/2 transform -translate-y-1/2">
                                                            <CheckCircle className="h-4 w-4 text-green-400 animate-scale-in" />
                                                        </div>
                                                    )}
                                                </div>
                                                {errors.lastName && (
                                                    <p className="text-red-300 text-xs mt-1 flex items-center animate-shake">
                                                        <AlertCircle className="h-3 w-3 mr-1" />
                                                        {errors.lastName}
                                                    </p>
                                                )}
                                            </div>
                                        </div>

                                        {/* Email Field */}
                                        <div className="transform transition-all duration-300 hover:scale-105">
                                            <label className="block text-sm font-medium mb-1 text-gray-700 flex items-center">
                                                <Mail className="h-4 w-4 mr-1" />
                                                Email Address
                                            </label>
                                            <div className="relative">
                                                <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-yellow-400/5 to-blue-400/5 blur-sm"></div>
                                                <input
                                                    type="email"
                                                    name="email"
                                                    value={formData.email}
                                                    onChange={handleChange}
                                                    onFocus={() => setIsFocused('email')}
                                                    onBlur={() => setIsFocused('')}
                                                    className={`relative w-full px-4 py-3 rounded-lg backdrop-blur-md transition-all duration-300 ${isFocused === 'email'
                                                        ? 'bg-white/25 border-2 border-yellow-400/60 shadow-lg shadow-yellow-400/20 scale-[1.02]'
                                                        : 'bg-white/10 border-2 border-white/40 hover:border-white/60'
                                                        } text-gray-700 placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-yellow-400/30`}
                                                    placeholder="john@example.com"
                                                />
                                                {fieldProgress.email > 0 && (
                                                    <div className="absolute right-2 top-1/2 transform -translate-y-1/2">
                                                        <CheckCircle className="h-4 w-4 text-green-400 animate-scale-in" />
                                                    </div>
                                                )}
                                            </div>
                                            {errors.email && (
                                                <p className="text-red-300 text-xs mt-1 flex items-center animate-shake">
                                                    <AlertCircle className="h-3 w-3 mr-1" />
                                                    {errors.email}
                                                </p>
                                            )}
                                        </div>

                                        {/* Phone Field */}
                                        <div className="transform transition-all duration-300 hover:scale-105">
                                            <label className="block text-sm font-medium mb-1 text-gray-700 flex items-center">
                                                <Phone className="h-4 w-4 mr-1" />
                                                Phone Number
                                            </label>
                                            <div className="relative">
                                                <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-yellow-400/5 to-blue-400/5 blur-sm"></div>
                                                <input
                                                    type="tel"
                                                    name="phone"
                                                    value={formData.phone}
                                                    onChange={handleChange}
                                                    onFocus={() => setIsFocused('phone')}
                                                    onBlur={() => setIsFocused('')}
                                                    className={`relative w-full px-4 py-3 rounded-lg backdrop-blur-md transition-all duration-300 ${isFocused === 'phone'
                                                        ? 'bg-white/25 border-2 border-yellow-400/60 shadow-lg shadow-yellow-400/20 scale-[1.02]'
                                                        : 'bg-white/10 border-2 border-white/40 hover:border-white/60'
                                                        } text-gray-700 placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-yellow-400/30`}
                                                    placeholder="+1 (555) 123-4567"
                                                />
                                                {fieldProgress.phone > 0 && (
                                                    <div className="absolute right-2 top-1/2 transform -translate-y-1/2">
                                                        <CheckCircle className="h-4 w-4 text-green-400 animate-scale-in" />
                                                    </div>
                                                )}
                                            </div>
                                            {errors.phone && (
                                                <p className="text-red-300 text-xs mt-1 flex items-center animate-shake">
                                                    <AlertCircle className="h-3 w-3 mr-1" />
                                                    {errors.phone}
                                                </p>
                                            )}
                                        </div>

                                        {/* Password Field */}
                                        <div className="transform transition-all duration-300 hover:scale-105">
                                            <label className="block text-sm font-medium mb-1 text-gray-700 flex items-center">
                                                <Lock className="h-4 w-4 mr-1" />
                                                Password
                                            </label>
                                            <div className="relative">
                                                <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-yellow-400/5 to-blue-400/5 blur-sm"></div>
                                                <input
                                                    type={showPassword ? 'text' : 'password'}
                                                    name="password"
                                                    value={formData.password}
                                                    onChange={handleChange}
                                                    onFocus={() => setIsFocused('password')}
                                                    onBlur={() => setIsFocused('')}
                                                    className={`relative w-full px-4 py-3 pr-12 rounded-lg backdrop-blur-md transition-all duration-300 ${isFocused === 'password'
                                                        ? 'bg-white/25 border-2 border-yellow-400/60 shadow-lg shadow-yellow-400/20 scale-[1.02]'
                                                        : 'bg-white/10 border-2 border-white/40 hover:border-white/60'
                                                        } text-gray-700 placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-yellow-400/30`}
                                                    placeholder="••••••••"
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => setShowPassword(!showPassword)}
                                                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-700/60 hover:text-gray-700 transition-all duration-300 hover:scale-110"
                                                >
                                                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                                </button>
                                            </div>
                                            {errors.password && (
                                                <p className="text-red-300 text-xs mt-1 flex items-center animate-shake">
                                                    <AlertCircle className="h-3 w-3 mr-1" />
                                                    {errors.password}
                                                </p>
                                            )}
                                            {/* Animated Password Strength Indicator */}
                                            {formData.password && (
                                                <div className="mt-2 animate-fade-in">
                                                    <div className="flex items-center justify-between mb-1">
                                                        <span className="text-xs text-gray-700/60">Password Strength</span>
                                                        <span className="text-xs text-gray-700/60 flex items-center">
                                                            {getPasswordStrengthText()}
                                                            {passwordStrength >= 3 && <Shield className="h-3 w-3 ml-1 text-green-400" />}
                                                        </span>
                                                    </div>
                                                    <div className="w-full bg-white/20 rounded-full h-2 overflow-hidden border border-white/20">
                                                        <div
                                                            className={`h-full rounded-full transition-all duration-500 ${getPasswordStrengthColor()}`}
                                                            style={{ width: `${(passwordStrength / 4) * 100}%` }}
                                                        ></div>
                                                    </div>
                                                </div>
                                            )}
                                        </div>

                                        {/* Confirm Password Field */}
                                        <div className="transform transition-all duration-300 hover:scale-105">
                                            <label className="block text-sm font-medium mb-1 text-gray-700 flex items-center">
                                                <Lock className="h-4 w-4 mr-1" />
                                                Confirm Password
                                            </label>
                                            <div className="relative">
                                                <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-yellow-400/5 to-blue-400/5 blur-sm"></div>
                                                <input
                                                    type={showConfirmPassword ? 'text' : 'password'}
                                                    name="confirmPassword"
                                                    value={formData.confirmPassword}
                                                    onChange={handleChange}
                                                    onFocus={() => setIsFocused('confirmPassword')}
                                                    onBlur={() => setIsFocused('')}
                                                    className={`relative w-full px-4 py-3 pr-12 rounded-lg backdrop-blur-md transition-all duration-300 ${isFocused === 'confirmPassword'
                                                        ? 'bg-white/25 border-2 border-yellow-400/60 shadow-lg shadow-yellow-400/20 scale-[1.02]'
                                                        : 'bg-white/10 border-2 border-white/40 hover:border-white/60'
                                                        } text-gray-700 placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-yellow-400/30`}
                                                    placeholder="••••••••"
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-700/60 hover:text-gray-700 transition-all duration-300 hover:scale-110"
                                                >
                                                    {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                                </button>
                                            </div>
                                            {errors.confirmPassword && (
                                                <p className="text-red-300 text-xs mt-1 flex items-center animate-shake">
                                                    <AlertCircle className="h-3 w-3 mr-1" />
                                                    {errors.confirmPassword}
                                                </p>
                                            )}
                                        </div>

                                        {/* Date of Birth */}
                                        <div className="transform transition-all duration-300 hover:scale-105">
                                            <label className="block text-sm font-medium mb-1 text-gray-700 flex items-center">
                                                <Calendar className="h-4 w-4 mr-1" />
                                                Date of Birth
                                            </label>
                                            <div className="relative">
                                                <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-yellow-400/5 to-blue-400/5 blur-sm"></div>
                                                <input
                                                    type="date"
                                                    name="dateOfBirth"
                                                    value={formData.dateOfBirth}
                                                    onChange={handleChange}
                                                    onFocus={() => setIsFocused('dateOfBirth')}
                                                    onBlur={() => setIsFocused('')}
                                                    className={`relative w-full px-4 py-3 rounded-lg backdrop-blur-md transition-all duration-300 ${isFocused === 'dateOfBirth'
                                                        ? 'bg-white/25 border-2 border-yellow-400/60 shadow-lg shadow-yellow-400/20 scale-[1.02]'
                                                        : 'bg-white/10 border-2 border-white/40 hover:border-white/60'
                                                        } text-gray-700 focus:outline-none focus:ring-2 focus:ring-yellow-400/30`}
                                                />
                                                {fieldProgress.dateOfBirth > 0 && (
                                                    <div className="absolute right-2 top-1/2 transform -translate-y-1/2">
                                                        <CheckCircle className="h-4 w-4 text-green-400 animate-scale-in" />
                                                    </div>
                                                )}
                                            </div>
                                            {errors.dateOfBirth && (
                                                <p className="text-red-300 text-xs mt-1 flex items-center animate-shake">
                                                    <AlertCircle className="h-3 w-3 mr-1" />
                                                    {errors.dateOfBirth}
                                                </p>
                                            )}
                                        </div>

                                        {/* Country */}
                                        <div className="transform transition-all duration-300 hover:scale-105">
                                            <label className="block text-sm font-medium mb-1 text-gray-700 flex items-center">
                                                <Globe className="h-4 w-4 mr-1" />
                                                Country
                                            </label>
                                            <div className="relative">
                                                <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-yellow-400/5 to-blue-400/5 blur-sm"></div>
                                                <select
                                                    name="country"
                                                    value={formData.country}
                                                    onChange={handleChange}
                                                    onFocus={() => setIsFocused('country')}
                                                    onBlur={() => setIsFocused('')}
                                                    className={`relative w-full px-4 py-3 rounded-lg backdrop-blur-md transition-all duration-300 appearance-none ${isFocused === 'country'
                                                        ? 'bg-white/25 border-2 border-yellow-400/60 shadow-lg shadow-yellow-400/20 scale-[1.02]'
                                                        : 'bg-white/10 border-2 border-white/40 hover:border-white/60'
                                                        } text-gray-700 focus:outline-none focus:ring-2 focus:ring-yellow-400/30`}
                                                >
                                                    <option value="" className="text-gray-900">Select your country</option>
                                                    <option value="US" className="text-gray-900">United States</option>
                                                    <option value="CA" className="text-gray-900">Canada</option>
                                                    <option value="UK" className="text-gray-900">United Kingdom</option>
                                                    <option value="AU" className="text-gray-900">Australia</option>
                                                    <option value="DE" className="text-gray-900">Germany</option>
                                                    <option value="FR" className="text-gray-900">France</option>
                                                    <option value="JP" className="text-gray-900">Japan</option>
                                                    <option value="OTHER" className="text-gray-900">Other</option>
                                                </select>
                                                {fieldProgress.country > 0 && (
                                                    <div className="absolute right-8 top-1/2 transform -translate-y-1/2">
                                                        <CheckCircle className="h-4 w-4 text-green-400 animate-scale-in" />
                                                    </div>
                                                )}
                                            </div>
                                            {errors.country && (
                                                <p className="text-red-300 text-xs mt-1 flex items-center animate-shake">
                                                    <AlertCircle className="h-3 w-3 mr-1" />
                                                    {errors.country}
                                                </p>
                                            )}
                                        </div>

                                        {/* Terms and Newsletter */}
                                        <div className="space-y-3">
                                            <label className="flex items-start space-x-2 group hover:bg-white/5 p-2 rounded-lg transition-all duration-300 border border-transparent hover:border-white/20">
                                                <input
                                                    type="checkbox"
                                                    name="agreeTerms"
                                                    checked={formData.agreeTerms}
                                                    onChange={handleChange}
                                                    className="mt-1 rounded border-2 border-white/40 bg-white/10 text-gray-700 focus:ring-2 focus:ring-yellow-400/30 transform transition-all duration-300 group-hover:scale-110"
                                                />
                                                <span className="text-sm text-gray-700/80">
                                                    I agree to <a href="#" className="text-gray-700 hover:underline transition-colors">Terms and Conditions</a> and <a href="#" className="text-gray-700 hover:underline transition-colors">Privacy Policy</a>
                                                </span>
                                            </label>
                                            {errors.agreeTerms && (
                                                <p className="text-red-300 text-xs flex items-center animate-shake">
                                                    <AlertCircle className="h-3 w-3 mr-1" />
                                                    {errors.agreeTerms}
                                                </p>
                                            )}

                                            <label className="flex items-start space-x-2 group hover:bg-white/5 p-2 rounded-lg transition-all duration-300 border border-transparent hover:border-white/20">
                                                <input
                                                    type="checkbox"
                                                    name="newsletter"
                                                    checked={formData.newsletter}
                                                    onChange={handleChange}
                                                    className="mt-1 rounded border-2 border-white/40 bg-white/10 text-gray-700 focus:ring-2 focus:ring-yellow-400/30 transform transition-all duration-300 group-hover:scale-110"
                                                />
                                                <span className="text-sm text-gray-700/80 flex items-center">
                                                    Send me exclusive deals and travel inspiration
                                                    <Gift className="h-3 w-3 ml-1 text-yellow-400" />
                                                </span>
                                            </label>
                                        </div>

                                        {/* Animated Submit Button */}
                                        <button
                                            type="submit"
                                            disabled={isLoading}
                                            className="w-full py-4 rounded-lg font-medium transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none backdrop-blur-md bg-gradient-to-r from-yellow-400 to-yellow-600 border-2 border-yellow-300/50 text-gray-700 hover:from-yellow-500 hover:to-yellow-700 hover:shadow-xl hover:border-yellow-300/70 flex items-center justify-center space-x-2 relative overflow-hidden group"
                                        >
                                            <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                                            {isLoading ? (
                                                <>
                                                    <div className="relative z-10">
                                                        {typeof window !== 'undefined' ? <Lottie animationData={loadingAnimationData} loop={true} style={{ width: 24, height: 24 }} /> : null}
                                                    </div>
                                                    <span className="relative z-10">Creating Account...</span>
                                                </>
                                            ) : (
                                                <>
                                                    <UserPlus className="h-5 w-5 relative z-10 group-hover:animate-bounce" />
                                                    <span className="relative z-10">Create Account</span>
                                                    <ArrowRight className="h-4 w-4 relative z-10 group-hover:translate-x-1 transition-transform" />
                                                </>
                                            )}
                                        </button>

                                        {/* Divider */}
                                        <div className="relative my-6">
                                            <div className="absolute inset-0 flex items-center">
                                                <div className="w-full border-t border-white/20"></div>
                                            </div>
                                            <div className="relative flex justify-center text-sm">
                                                <span className="px-4 backdrop-blur-md bg-white/10 text-gray-700/60 rounded-full border-2 border-white/40">OR</span>
                                            </div>
                                        </div>

                                        <GoogleLoginButton />
                                    </form>
                                ) : (
                                    /* Success Message with Lottie */
                                    <div className="text-center py-8">
                                        <div className="inline-flex items-center justify-center w-32 h-32 rounded-full backdrop-blur-md bg-green-500/20 border-2 border-green-400/30 mb-6 animate-scale-in">
                                            {typeof window !== 'undefined' ? <Lottie animationData={successAnimationData} loop={false} style={{ width: 80, height: 80 }} /> : null}
                                        </div>
                                        <h2 className="text-3xl font-bold mb-3 text-gray-700 animate-slide-up">Welcome to Aurora Expeditions!</h2>
                                        <p className="text-gray-700/80 mb-8 animate-slide-up" style={{ animationDelay: '0.2s' }}>
                                            Your account has been created successfully. Get ready for amazing adventures!
                                        </p>

                                        {/* Feature Highlights */}
                                        <div className="grid grid-cols-3 gap-4 mb-8 animate-slide-up" style={{ animationDelay: '0.4s' }}>
                                            <div className="text-center">
                                                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full backdrop-blur-md bg-white/10 border-2 border-white/40 mb-2 hover:border-yellow-400/60 transition-all duration-300 hover:scale-110">
                                                    <MapPin className="h-6 w-6 text-gray-700" />
                                                </div>
                                                <p className="text-xs text-gray-700/60">50+ Destinations</p>
                                            </div>
                                            <div className="text-center">
                                                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full backdrop-blur-md bg-white/10 border-2 border-white/40 mb-2 hover:border-yellow-400/60 transition-all duration-300 hover:scale-110">
                                                    <Star className="h-6 w-6 text-gray-700" />
                                                </div>
                                                <p className="text-xs text-gray-700/60">Premium Tours</p>
                                            </div>
                                            <div className="text-center">
                                                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full backdrop-blur-md bg-white/10 border-2 border-white/40 mb-2 hover:border-yellow-400/60 transition-all duration-300 hover:scale-110">
                                                    <Users className="h-6 w-6 text-gray-700" />
                                                </div>
                                                <p className="text-xs text-gray-700/60">Expert Guides</p>
                                            </div>
                                        </div>

                                        <button
                                            onClick={() => window.location.href = '/login'}
                                            className="px-8 py-3 rounded-lg font-medium transition-all duration-300 transform hover:scale-105 backdrop-blur-md bg-white/20 border-2 border-white/30 text-gray-700 hover:bg-white/30 animate-slide-up"
                                            style={{ animationDelay: '0.6s' }}
                                        >
                                            Continue to Login
                                        </button>
                                    </div>
                                )}

                                {/* Login Link */}
                                {!isSuccess && (
                                    <div className="mt-6 text-center animate-fade-in">
                                        <p className="text-gray-700/80">
                                            Already have an account?{' '}
                                            <a href="/login" className="text-gray-700 hover:underline font-medium transition-colors hover:text-yellow-300">
                                                Sign In
                                            </a>
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Security Badge with Animation */}
                        <div className="mt-6 text-center animate-slide-up" style={{ animationDelay: '1s' }}>
                            <div className="inline-flex items-center space-x-2 text-yellow-700/60 text-sm backdrop-blur-md bg-white/10 px-4 py-2 rounded-full border-2 border-white/40 hover:bg-white/20 transition-all duration-300">
                                <Shield className="h-4 w-4 animate-pulse" />
                                <span>Your information is secure and encrypted</span>
                                <Zap className="h-3 w-3 text-yellow-400 animate-pulse" />
                            </div>
                        </div>

                        {/* Benefits Section */}
                        <div className="mt-8 grid grid-cols-2 gap-4 animate-slide-up" style={{ animationDelay: '1.2s' }}>
                            <div className="backdrop-blur-md bg-white/10 rounded-lg p-3 border-2 border-white/40 hover:bg-white/20 transition-all duration-300 hover:scale-105">
                                <Award className="h-5 w-5 text-yellow-400 mb-1" />
                                <p className="text-xs text-gray-700/80">Member Benefits</p>
                            </div>
                            <div className="backdrop-blur-md bg-white/10 rounded-lg p-3 border-2 border-white/40 hover:bg-white/20 transition-all duration-300 hover:scale-105">
                                <Heart className="h-5 w-5 text-red-400 mb-1" />
                                <p className="text-xs text-gray-700/80">24/7 Support</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Confetti Animation */}
            {showConfetti && (
                <div className="fixed inset-0 pointer-events-none z-50">
                    {[...Array(50)].map((_, i) => (
                        <div
                            key={i}
                            className="absolute animate-float"
                            style={{
                                left: `${Math.random() * 100}%`,
                                top: `${Math.random() * 100}%`,
                                animationDelay: `${Math.random() * 2}s`,
                                animationDuration: `${3 + Math.random() * 2}s`
                            }}
                        >
                            <div className={`w-2 h-2 rounded-full ${['bg-yellow-400', 'bg-red-400', 'bg-blue-400', 'bg-green-400'][Math.floor(Math.random() * 4)]}`}></div>
                        </div>
                    ))}
                </div>
            )}

            <style jsx>{`
                @keyframes fade-in {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                
                @keyframes slide-up {
                    from { 
                        opacity: 0; 
                        transform: translateY(20px); 
                    }
                    to { 
                        opacity: 1; 
                        transform: translateY(0); 
                    }
                }
                
                @keyframes scale-in {
                    from { 
                        opacity: 0; 
                        transform: scale(0); 
                    }
                    to { 
                        opacity: 1; 
                        transform: scale(1); 
                    }
                }
                
                @keyframes shake {
                    0%, 100% { transform: translateX(0); }
                    25% { transform: translateX(-5px); }
                    75% { transform: translateX(5px); }
                }
                
                @keyframes float {
                    0% { 
                        transform: translateY(0px) rotate(0deg); 
                        opacity: 1; 
                    }
                    100% { 
                        transform: translateY(-100vh) rotate(360deg); 
                        opacity: 0; 
                    }
                }
                
                .animate-fade-in {
                    animation: fade-in 0.5s ease-out;
                }
                
                .animate-slide-up {
                    animation: slide-up 0.5s ease-out;
                    animation-fill-mode: both;
                }
                
                .animate-scale-in {
                    animation: scale-in 0.3s ease-out;
                }
                
                .animate-shake {
                    animation: shake 0.5s ease-in-out;
                }
                
                .animate-float {
                    animation: float linear infinite;
                }
            `}</style>
        </div>
    );
}