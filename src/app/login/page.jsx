"use client";
import { useState, useEffect, useRef } from 'react';
import Head from 'next/head';
import dynamic from 'next/dynamic';
import {
    User, Mail, Lock, Eye, EyeOff, AlertCircle, ArrowRight,
    Plane, Shield, Globe, Camera, Sparkles, ChevronLeft,
    UserPlus, CheckCircle, Zap, Gift, Star, Heart,
    Map, Compass, Users, Award, Mountain, Waves,
    Trees, Sun, Cloud, Navigation
} from 'lucide-react';
import { MapPin } from 'lucide-react';
import GoogleLoginButton from '../components/GoogleLoginButton/GoogleLoginButton';

// Dynamically import Lottie to avoid SSR issues
const Lottie = dynamic(() => import('lottie-react'), { ssr: false });

// Consistent color palette with glassmorphism
const COLORS = {
    primaryDark: '#0f172a',
    primary: '#1e293b',
    accentGold: '#fbbf24',
    accentLight: '#fde68a',
    backgroundCream: '#f8fafc',
    textWhite: '#ffffff',
    textDark: '#0f172a',
    textMuted: '#64748b',
    lightAccent: '#e2e8f0',
    gradientStart: '#1e293b',
    gradientEnd: '#0f172a',
    shadow: 'rgba(0, 0, 0, 0.1)',
    success: '#10b981',
    danger: '#ef4444',
    warning: '#f59e0b',
    info: '#3b82f6'
};

// Travel-themed Lottie animation data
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

export default function LoginPage() {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        rememberMe: false
    });

    const [errors, setErrors] = useState({});
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [isFocused, setIsFocused] = useState('');
    const [fieldProgress, setFieldProgress] = useState({});
    const [showConfetti, setShowConfetti] = useState(false);
    const [loginError, setLoginError] = useState('');

    const formRef = useRef(null);

    // Field progress animation
    useEffect(() => {
        const progress = {};
        if (formData.email) progress.email = 50;
        if (formData.password) progress.password = 50;
        setFieldProgress(progress);
    }, [formData]);

    // Form validation
    const validateForm = () => {
        const newErrors = {};

        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Email is invalid';
        }

        if (!formData.password) {
            newErrors.password = 'Password is required';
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
        setLoginError('');

        // Simulate API call
        setTimeout(() => {
            // Simulate successful login (in real app, this would be an API call)
            setIsLoading(false);
            setIsSuccess(true);
            setShowConfetti(true);

            // Redirect after successful login
            setTimeout(() => {
                // In a real app, you would redirect to dashboard or home
                // window.location.href = '/dashboard';
                setShowConfetti(false);
            }, 3000);
        }, 2000);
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

        // Clear login error when user makes changes
        if (loginError) {
            setLoginError('');
        }
    };

    return (
        <div className="min-h-screen relative overflow-hidden flex" style={{ backgroundColor: COLORS.backgroundCream }}>
            <Head>
                <title>Login - Aurora Expeditions</title>
                <meta name="description" content="Sign in to your Aurora Expeditions account" />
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

                <div className="relative z-10 flex flex-col justify-center items-center p-12 text-white">
                    {/* Animated Lottie */}
                    <div className="w-full max-w-md mb-8">
                        {typeof window !== 'undefined' && <Lottie animationData={travelAnimationData} loop={true} />}
                    </div>

                    {/* Content */}
                    <div className="text-center animate-fade-in">
                        <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{
                            fontFamily: 'Playfair Display, serif'
                        }}>
                            Welcome Back
                        </h1>
                        <p className="text-xl mb-6 text-white/90">
                            Sign in to continue your journey with Aurora Expeditions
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

            {/* Right Side - Login Form */}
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
                        className="group flex items-center space-x-2 text-white/80 hover:text-white transition-all duration-300 backdrop-blur-md bg-white/10 px-4 py-2 rounded-full border-2 border-white/40 hover:bg-white/20 hover:scale-105 hover:shadow-lg w-fit mb-6 lg:hidden"
                    >
                        <ChevronLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
                        <span>Back</span>
                    </button>

                    <div className="max-w-md mx-auto w-full">
                        {/* Logo and Title - Mobile */}
                        <div className="lg:hidden text-center mb-8">
                            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full backdrop-blur-md bg-white/20 border-2 border-white/40 mb-4">
                                <Plane className="h-10 w-10 text-white" />
                            </div>
                            <h1 className="text-3xl font-bold mb-2" style={{
                                color: COLORS.textWhite,
                                fontFamily: 'Playfair Display, serif'
                            }}>
                                Welcome Back
                            </h1>
                            <p className="text-white/80">Sign in to your Aurora Expeditions account</p>
                        </div>

                        {/* Progress Bar */}
                        <div className="mb-6 animate-slide-up" style={{ animationDelay: '0.6s' }}>
                            <div className="flex justify-between text-yellow-600/60 text-xs mb-2">
                                <span>Login Progress</span>
                                <span>{Math.round(Object.values(fieldProgress).reduce((a, b) => a + b, 0) / 2)}%</span>
                            </div>
                            <div className="w-full bg-white/20 rounded-full h-2 overflow-hidden border border-white/20">
                                <div
                                    className="h-full bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full transition-all duration-500 ease-out border border-yellow-400/30"
                                    style={{ width: `${Object.values(fieldProgress).reduce((a, b) => a + b, 0) / 2}%` }}
                                ></div>
                            </div>
                        </div>

                        {/* Login Form */}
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
                                        {/* Login Error Message */}
                                        {loginError && (
                                            <div className="backdrop-blur-md bg-red-500/20 border-2 border-red-400/30 rounded-lg p-3 mb-4 animate-shake">
                                                <p className="text-red-300 text-sm flex items-center">
                                                    <AlertCircle className="h-4 w-4 mr-2" />
                                                    {loginError}
                                                </p>
                                            </div>
                                        )}

                                        {/* Email Field */}
                                        <div className="transform transition-all duration-300 hover:scale-105">
                                            <label className="block text-sm font-medium mb-1 text-white flex items-center">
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
                                                        } text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-yellow-400/30`}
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

                                        {/* Password Field */}
                                        <div className="transform transition-all duration-300 hover:scale-105">
                                            <label className="block text-sm font-medium mb-1 text-white flex items-center">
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
                                                        } text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-yellow-400/30`}
                                                    placeholder="•••••••"
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => setShowPassword(!showPassword)}
                                                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/60 hover:text-white transition-all duration-300 hover:scale-110"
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
                                        </div>

                                        {/* Remember Me & Forgot Password */}
                                        <div className="flex items-center justify-between">
                                            <label className="flex items-center space-x-2 group hover:bg-white/5 p-2 rounded-lg transition-all duration-300 border border-transparent hover:border-white/20">
                                                <input
                                                    type="checkbox"
                                                    name="rememberMe"
                                                    checked={formData.rememberMe}
                                                    onChange={handleChange}
                                                    className="rounded border-2 border-white/40 bg-white/10 text-white focus:ring-2 focus:ring-yellow-400/30 transform transition-all duration-300 group-hover:scale-110"
                                                />
                                                <span className="text-sm text-white/80">Remember me</span>
                                            </label>
                                            <a href="#" className="text-sm text-white/80 hover:text-white hover:underline transition-colors">
                                                Forgot password?
                                            </a>
                                        </div>

                                        {/* Animated Submit Button */}
                                        <button
                                            type="submit"
                                            disabled={isLoading}
                                            className="w-full py-4 rounded-lg font-medium transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none backdrop-blur-md bg-gradient-to-r from-yellow-400 to-yellow-600 border-2 border-yellow-300/50 text-white hover:from-yellow-500 hover:to-yellow-700 hover:shadow-xl hover:border-yellow-300/70 flex items-center justify-center space-x-2 relative overflow-hidden group"
                                        >
                                            <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                                            {isLoading ? (
                                                <>
                                                    <div className="relative z-10">
                                                        {typeof window !== 'undefined' ? <Lottie animationData={loadingAnimationData} loop={true} style={{ width: 24, height: 24 }} /> : null}
                                                    </div>
                                                    <span className="relative z-10">Signing In...</span>
                                                </>
                                            ) : (
                                                <>
                                                    <UserPlus className="h-5 w-5 relative z-10 group-hover:animate-bounce" />
                                                    <span className="relative z-10">Sign In</span>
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
                                        <h2 className="text-3xl font-bold mb-3 text-white animate-slide-up">Welcome Back!</h2>
                                        <p className="text-white/80 mb-8 animate-slide-up" style={{ animationDelay: '0.2s' }}>
                                            You have successfully signed in to your Aurora Expeditions account.
                                        </p>

                                        {/* Feature Highlights */}
                                        <div className="grid grid-cols-3 gap-4 mb-8 animate-slide-up" style={{ animationDelay: '0.4s' }}>
                                            <div className="text-center">
                                                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full backdrop-blur-md bg-white/10 border-2 border-white/40 mb-2 hover:border-yellow-400/60 transition-all duration-300 hover:scale-110">
                                                    <MapPin className="h-6 w-6 text-white" />
                                                </div>
                                                <p className="text-xs text-white/60">50+ Destinations</p>
                                            </div>
                                            <div className="text-center">
                                                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full backdrop-blur-md bg-white/10 border-2 border-white/40 mb-2 hover:border-yellow-400/60 transition-all duration-300 hover:scale-110">
                                                    <Star className="h-6 w-6 text-white" />
                                                </div>
                                                <p className="text-xs text-white/60">Premium Tours</p>
                                            </div>
                                            <div className="text-center">
                                                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full backdrop-blur-md bg-white/10 border-2 border-white/40 mb-2 hover:border-yellow-400/60 transition-all duration-300 hover:scale-110">
                                                    <Users className="h-6 w-6 text-white" />
                                                </div>
                                                <p className="text-xs text-white/60">Expert Guides</p>
                                            </div>
                                        </div>

                                        <button
                                            onClick={() => window.location.href = '/dashboard'}
                                            className="px-8 py-3 rounded-lg font-medium transition-all duration-300 transform hover:scale-105 backdrop-blur-md bg-white/20 border-2 border-white/30 text-white hover:bg-white/30 animate-slide-up"
                                            style={{ animationDelay: '0.6s' }}
                                        >
                                            Go to Dashboard
                                        </button>
                                    </div>
                                )}

                                {/* Register Link */}
                                {!isSuccess && (
                                    <div className="mt-6 text-center animate-fade-in">
                                        <p className="text-white/80">
                                            Don&apos;t have an account?{' '}
                                            <a href="/register" className="text-white hover:underline font-medium transition-colors hover:text-yellow-300">
                                                Sign Up
                                            </a>
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Security Badge with Animation */}
                        <div className="mt-6 text-center animate-slide-up" style={{ animationDelay: '1s' }}>
                            <div className="inline-flex items-center space-x-2 text-gray-900/60 text-sm backdrop-blur-md bg-white/10 px-4 py-2 rounded-full border-2 border-white/40 hover:bg-white/20 transition-all duration-300">
                                <Shield className="h-4 w-4 animate-pulse" />
                                <span>Your information is secure and encrypted</span>
                                <Zap className="h-3 w-3 text-yellow-400 animate-pulse" />
                            </div>
                        </div>

                        {/* Benefits Section */}
                        <div className="mt-8 grid grid-cols-2 gap-4 animate-slide-up" style={{ animationDelay: '1.2s' }}>
                            <div className="backdrop-blur-md bg-yellow-400/10 rounded-lg p-3 border-2 border-yellow-600/40 hover:bg-white/20 transition-all duration-300 hover:scale-105">
                                <Award className="h-5 w-5 text-yellow-400 mb-1" />
                                <p className="text-xs text-gray-900/80">Member Benefits</p>
                            </div>
                            <div className="backdrop-blur-md bg-yellow-400/10 rounded-lg p-3 border-2 border-yellow-600/40 hover:bg-white/20 transition-all duration-300 hover:scale-105">
                                <Heart className="h-5 w-5 text-red-400 mb-1" />
                                <p className="text-xs text-gray-900/80">24/7 Support</p>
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