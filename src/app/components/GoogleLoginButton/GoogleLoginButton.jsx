// components/GoogleLoginButton.js
import { useState } from 'react';
import { useGoogleLogin } from 'react-google-login';
import { Google } from 'lucide-react';
import Lottie from 'lottie-react';

// Use the same color palette as your main component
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

// Simple loading animation for the button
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

const GoogleLoginButton = ({ onSuccess, onFailure, text = "Sign in with Google", className = "" }) => {
    const [isLoading, setIsLoading] = useState(false);

    const { signIn } = useGoogleLogin({
        clientId: 'YOUR_GOOGLE_CLIENT_ID', // Replace with your Google Client ID
        onSuccess: (response) => {
            setIsLoading(false);
            onSuccess(response);
        },
        onFailure: (error) => {
            setIsLoading(false);
            onFailure(error);
        },
        onRequest: () => {
            setIsLoading(true);
        },
    });

    return (
        <button
            onClick={signIn}
            disabled={isLoading}
            className={`w-full py-3 rounded-lg font-medium transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none backdrop-blur-md bg-white/10 border-2 border-white/40 text-gray-700 hover:bg-white/20 hover:shadow-xl flex items-center justify-center space-x-2 relative overflow-hidden group ${className}`}
        >
            <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
            {isLoading ? (
                <>
                    <div className="relative z-10">
                        <Lottie animationData={loadingAnimationData} loop={true} style={{ width: 24, height: 24 }} />
                    </div>
                    <span className="relative z-10">Connecting...</span>
                </>
            ) : (
                <>
                    <svg className="relative z-10 w-5 h-5" viewBox="0 0 24 24">
                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                    </svg>
                    <span className="relative z-10">{text}</span>
                </>
            )}
        </button>
    );
};

export default GoogleLoginButton;