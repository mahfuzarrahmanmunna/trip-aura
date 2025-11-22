import { COLORS } from "@/app/packages/page";
import { motion } from "framer-motion";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";


export const PackageCard = ({ pkg }) => {
    return (
        <div className="rounded-2xl overflow-hidden bg-white/70 backdrop-blur-md shadow-md hover:shadow-lg transition-all duration-300">


            <div className="relative">
                <img
                    src={pkg.image}
                    alt={pkg.name}
                    className="h-56 w-full object-cover"
                />


                <span className="absolute top-4 left-4 bg-black/70 text-white text-xs px-3 py-1 rounded-full">
                    {pkg.discount}% OFF
                </span>
            </div>


            <div className="p-5 space-y-3">
                <h3 className="text-lg font-semibold text-slate-800">
                    {pkg.name}
                </h3>


                <p className="text-sm text-slate-500">{pkg.location}</p>


                <div className="flex justify-between items-center">
                    <div>
                        <span className="text-xl font-bold text-emerald-600">${pkg.price}</span>
                        <span className="ml-2 text-sm line-through text-slate-400">${pkg.original_price}</span>
                    </div>
                    <span className="text-sm text-slate-500">★ {pkg.rating}</span>
                </div>


                <div className="flex justify-between items-center">
                    <span className="text-xs bg-slate-100 px-3 py-1 rounded-full text-slate-600">
                        {pkg.duration}
                    </span>
                    <button style={{ backgroundColor: COLORS.gradientStart, color: COLORS.textWhite }} className="text-sm font-medium px-4 py-2 rounded-lg transition">
                        View
                    </button>
                </div>


            </div>
        </div>
    );
};
export default PackageCard;