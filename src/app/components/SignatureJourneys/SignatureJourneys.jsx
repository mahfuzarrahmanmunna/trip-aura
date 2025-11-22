'use client';

import { COLORS } from "@/app/packages/page";
import { useEffect, useState } from "react";
import PackageCard from "./PackageCard";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Autoplay, Pagination } from "swiper/modules";
import { motion } from "framer-motion";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";

const SignatureJourneys = () => {
    const [packages, setFeaturedPackages] = useState([]);

    useEffect(() => {
        const packagesData = [
            { id: 1, name: 'Bhutan Serenity Trek', location: 'Paro, Bhutan', price: 2999, original_price: 3999, discount: 25, duration: '12 days', rating: 4.9, image: 'https://picsum.photos/seed/bhutan/400/300.jpg', featured: true },
            { id: 2, name: 'Coastal Discovery', location: 'Maldives', price: 3499, original_price: 4299, discount: 19, duration: '7 days', rating: 4.8, image: 'https://picsum.photos/seed/maldives/400/300.jpg', featured: true },
            { id: 3, name: 'Santorini Sunset Experience', location: 'Santorini, Greece', price: 3199, original_price: 3899, discount: 18, duration: '6 days', rating: 4.9, image: 'https://picsum.photos/seed/santorini/400/300.jpg', featured: true },
            { id: 4, name: 'Northern Lights Adventure', location: 'Tromsø, Norway', price: 4299, original_price: 5299, discount: 19, duration: '5 days', rating: 4.8, image: 'https://picsum.photos/seed/norway/400/300.jpg', featured: true },
            { id: 5, name: 'Bhutan Serenity Trek', location: 'Paro, Bhutan', price: 2999, original_price: 3999, discount: 25, duration: '12 days', rating: 4.9, image: 'https://picsum.photos/seed/bhutan/400/300.jpg', featured: true },
            { id: 6, name: 'Coastal Discovery', location: 'Maldives', price: 3499, original_price: 4299, discount: 19, duration: '7 days', rating: 4.8, image: 'https://picsum.photos/seed/maldives/400/300.jpg', featured: true },
            { id: 7, name: 'Santorini Sunset Experience', location: 'Santorini, Greece', price: 3199, original_price: 3899, discount: 18, duration: '6 days', rating: 4.9, image: 'https://picsum.photos/seed/santorini/400/300.jpg', featured: true },
            { id: 8, name: 'Northern Lights Adventure', location: 'Tromsø, Norway', price: 4299, original_price: 5299, discount: 19, duration: '5 days', rating: 4.8, image: 'https://picsum.photos/seed/norway/400/300.jpg', featured: true },
        ];
        setFeaturedPackages(packagesData);
    }, []);

    return (

        <section className="py-20 bg-teal-50 relative min-h-screen overflow-hidden">
            <div className="absolute inset-0 -z-10 bg-gradient-to-br from-indigo-200/30 via-white/10 to-purple-300/30 blur-3xl" />

            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-6xl font-extrabold mb-4 tracking-tight" style={{ color: COLORS.primaryDark }}>
                        Signature Journeys
                    </h2>
                    <p className="max-w-2xl mx-auto text-lg" style={{ color: COLORS.primaryDark }}>
                        Curated premium adventures blended with elegance, comfort and immersive experiences.
                    </p>
                </motion.div>

                {packages.length > 0 && (
                    <Swiper
                        effect="coverflow"
                        grabCursor
                        centeredSlides
                        slidesPerView="auto"
                        loop
                        autoplay={{ delay: 3500 }}
                        coverflowEffect={{ rotate: 15, stretch: 0, depth: 120, modifier: 2 }}
                        pagination={{ clickable: true }}
                        modules={[EffectCoverflow, Autoplay, Pagination]}
                        className="pb-10"
                    >
                        {packages.map(pkg => (
                            <SwiperSlide key={pkg.id} className="max-w-sm">
                                <PackageCard pkg={pkg} />
                            </SwiperSlide>
                        ))}
                    </Swiper>
                )}
            </div>
        </section>
    );
};

export default SignatureJourneys;