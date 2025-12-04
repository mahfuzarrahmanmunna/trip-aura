import PageTemplate from "@/template/PageTemplate";
import { Mountain } from "lucide-react";
import { Globe } from "lucide-react";

// Attractions page specific configuration
const attractionsPageConfig = {
    pageTitle: 'Premium Attractions',
    pageDescription: 'Discover world\'s most extraordinary experiences',
    heroImage: 'https://picsum.photos/seed/attractions-hero/1920/800.jpg',
    heroTitle: 'Premium Attractions',
    heroSubtitle: 'Discover world\'s most extraordinary experiences with our handpicked selection',
    searchPlaceholder: 'Search attractions, destinations, or experiences...',
    quickCategories: [
        { name: 'UNESCO Sites', icon: <Globe className="h-4 w-4" /> },
        { name: 'Adventure', icon: <Mountain className="h-4 w-4" /> },
        // more categories...
    ],
    stats: [
        { value: '156', label: 'Attractions' },
        // more stats...
    ],
    tabs: [
        { id: 'all', name: 'All Attractions' },
        { id: 'featured', name: 'Featured' },
        { id: 'trending', name: 'Trending' }
    ],
    filters: {
        initialValues: {
            priceRange: [0, 500],
            category: 'all',
            rating: 0,
            duration: 'all'
        },
        sortOptions: [
            { id: 'recommended', name: 'Recommended' },
            { id: 'price-low', name: 'Price: Low to High' },
            // more options...
        ],
        applyFilters: (data, filters) => {
            // Apply filter logic
            return data.filter(item => {
                // filter logic...
            });
        },
        renderFilterPanel: (values, setValues) => {
            // Return filter panel JSX
            return (
                <div>
                    {/* Filter UI */}
                </div>
            );
        }
    },
    data: attractions, // attractions data
    renderCard: (attraction, isFavorite, isComparing, toggleFavorite, toggleComparison, viewDetails, formatPrice, isListView) => {
        // Return individual attraction card JSX
        return (
            <div>
                {/* Card UI */}
            </div>
        );
    },
    renderDetailsModal: (attraction, isFavorite, isComparing, toggleFavorite, toggleComparison, setShowDetails, formatPrice) => {
        // Return details modal JSX
        return (
            <div>
                {/* Details modal UI */}
            </div>
        );
    },
    renderComparisonModal: (comparisonList, data, toggleComparison, setShowComparison, formatPrice) => {
        // Return comparison modal JSX
        return (
            <div>
                {/* Comparison modal UI */}
            </div>
        );
    },
    testimonials: [
        // testimonials data...
    ],
    ctaTitle: 'Ready to Explore?',
    ctaDescription: 'Join our newsletter to receive exclusive deals and travel inspiration'
};

// Use template to render attractions page
export default function AttractionsPage() {
    return <PageTemplate {...attractionsPageConfig} />;
}