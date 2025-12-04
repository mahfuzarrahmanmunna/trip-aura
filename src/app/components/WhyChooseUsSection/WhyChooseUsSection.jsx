"use client";

import { motion } from "framer-motion";
import { COLORS } from "@/app/packages/page";
import { Award, Clock, Diamond, Shield } from "lucide-react";


//  Floating particles for premium effect
const FloatingParticle = ({ delay, size, left }) => (
    <motion.div
        initial={{ opacity: 0, y: 0 }}
        animate={{ opacity: 0.6, y: -30 }}
        transition={{
            repeat: Infinity,
            repeatType: "reverse",
            duration: 6,
            delay,
            ease: "easeInOut",
        }}
        className="absolute rounded-full blur-xl"
        style={{
            width: size,
            height: size,
            background: "rgba(255,255,255,0.35)",
            left,
            top: "30%",
        }}
    />
);


//  Premium Motion Card
const MotionCard = ({ icon: Icon, title, description, index }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{
                duration: 0.4,
                delay: index * 0.15,
                ease: "easeOut",
            }}
            whileHover={{
                scale: 1.08,
                rotateX: 10,
                rotateY: -10,
                boxShadow: "0 25px 55px rgba(0,0,0,0.32)",
            }}
            className="
        p-6 rounded-4xl text-center cursor-pointer relative overflow-hidden
        group transition-all duration-700 shadow-xl
      "
            style={{
                background: "rgba(255,255,255,0.22)",
                backdropFilter: "blur(18px)",
                border: "1px solid rgba(255,255,255,0.3)",
                boxShadow:
                    "0 12px 32px rgba(0,0,0,0.20), inset 0 0 25px rgba(255,255,255,0.18)",
            }}
        >
            {/* Gold Shine On Hover */}
            <div
                className="absolute inset-0 opacity-0 group-hover:opacity-30 transition-all duration-700"
                style={{
                    background:
                        "linear-gradient(120deg, transparent 20%, rgba(212,175,55,0.25), transparent 80%)",
                    filter: "blur(28px)",
                }}
            />

            {/* Premium Icon Glow */}
            <div
                className="h-14 w-14 mx-auto mb-7 rounded-3xl flex items-center justify-center relative"
                style={{
                    background:
                        "radial-gradient(circle, rgba(212,175,55,0.55), rgba(212,175,55,0.18))",
                    boxShadow:
                        "0 12px 30px rgba(212,175,55,0.35), inset 0 0 25px rgba(255,255,255,0.38)",
                }}
            >
                <Icon
                    className="h-6 w-6"
                    style={{ color: COLORS.warning }}
                />
            </div>

            {/* Title */}
            <h3
                className="text-lg font-extrabold mb-3 leading-tight tracking-wide"
                style={{ color: COLORS.primaryDark }}
            >
                {title}
            </h3>

            {/* Description */}
            <p
                className="text-sm leading-relaxed"
                style={{ color: COLORS.textWhite }}
            >
                {description}
            </p>
        </motion.div>
    );
};



// ⭐ MAIN SECTION
export default function WhyChooseUsSection() {
    const features = [
        { icon: Diamond, title: "Best Price Guarantee", description: "Find unbeatable deals on flights and hotels." },
        { icon: Shield, title: "Secure Payments", description: "Protected transactions using encrypted systems." },
        { icon: Clock, title: "24/7 Support", description: "Dedicated customer service available anytime." },
        { icon: Award, title: "Award Winning Service", description: "Recognized excellence in the travel industry." },
    ];

    return (
        <section
            id="why-choose"
            className="relative p-28 overflow-hidden"
            style={{
                background: `linear-gradient(145deg, ${COLORS.gradientStart}, ${COLORS.gradientEnd})`,
            }}
        >
            {/* Premium Aurora Background */}
            <div
                className="absolute inset-0 opacity-40 blur-3xl pointer-events-none"
                style={{
                    background:
                        "radial-gradient(circle at 30% 20%, rgba(255,255,255,0.3), transparent 60%), radial-gradient(circle at 70% 80%, rgba(212,175,55,0.25), transparent 70%)",
                }}
            />

            {/* Floating particles */}
            <FloatingParticle delay={0} size={60} left="20%" />
            <FloatingParticle delay={1.5} size={40} left="60%" />
            <FloatingParticle delay={3} size={70} left="80%" />

            {/* Header */}
            <div className="text-center mb-20 relative z-10">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="text-3xl md:text-5xl font-extrabold mb-6 tracking-tight"
                    style={{
                        color: COLORS.textWhite,
                        textShadow: "0 6px 25px rgba(0,0,0,0.35)",
                    }}
                >
                    Why Choose Tripora?
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3, duration: 0.7 }}
                    className="text-xl max-w-2xl mx-auto"
                    style={{ color: COLORS.accentLight }}
                >
                    Your trusted partner in travel planning and unforgettable journeys.
                </motion.p>
            </div>

            {/* Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
                {features.map((feature, index) => (
                    <MotionCard key={index} index={index} {...feature} />
                ))}
            </div>
        </section>
    );
}
