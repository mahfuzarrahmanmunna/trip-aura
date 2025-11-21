// components/BookingTabs.jsx
import { Plane, Building, Sparkles } from 'lucide-react';

export default function BookingTabs({ activeTab, setActiveTab }) {
    return (
        <div className="flex border-b mb-6">
            <button
                className={`flex items-center space-x-2 px-6 py-4 font-medium transition ${activeTab === 'flight' ? 'text-blue-600 border-b-3 border-blue-600' : 'text-gray-600 hover:text-blue-500'
                    }`}
                onClick={() => setActiveTab('flight')}
            >
                <Plane className="h-5 w-5" />
                <span>Flight</span>
            </button>
            <button
                className={`flex items-center space-x-2 px-6 py-4 font-medium transition ${activeTab === 'hotel' ? 'text-blue-600 border-b-3 border-blue-600' : 'text-gray-600 hover:text-blue-500'
                    }`}
                onClick={() => setActiveTab('hotel')}
            >
                <Building className="h-5 w-5" />
                <span>Hotel</span>
            </button>
            <button
                className={`flex items-center space-x-2 px-6 py-4 font-medium transition ${activeTab === 'holiday' ? 'text-blue-600 border-b-3 border-blue-600' : 'text-gray-600 hover:text-blue-500'
                    }`}
                onClick={() => setActiveTab('holiday')}
            >
                <Sparkles className="h-5 w-5" />
                <span>Holiday</span>
            </button>
        </div>
    );
}