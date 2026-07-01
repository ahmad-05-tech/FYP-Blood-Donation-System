"use client";

import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
import { motion, Variants } from 'framer-motion';
import { Link } from 'react-router-dom';
import { LucideIcon } from 'lucide-react';
import { useAppSelector } from '@/store/hooks';

// 1. Define the main container variants for stagger effect
const containerVariants: Variants = {
    // Initial state (hidden)
    hidden: { opacity: 0 },
    // Animated state (visible) - use 'when: "beforeChildren"' to ensure stagger works
    show: {
        opacity: 1,
        transition: {
            // Delay the start of the whole content animation slightly after the slide transition starts
            delayChildren: 0.3,
            // Stagger the children's animation by 0.1 seconds each
            staggerChildren: 0.1,
        },
    },
};

// 2. Define variants for individual content elements
const itemVariants: Variants = {
    hidden: { y: 20, opacity: 0 },
    show: {
        y: 0,
        opacity: 1,
        transition: {
            duration: 0.5,
            ease: [0.17, 0.55, 0.55, 1], // Custom ease for a smooth feel
        },
    },
};

// 3. Define variants for the background image (subtle zoom/pan effect)
const bgImageVariants: Variants = {
    // Zoom in a bit when the slide becomes active
    show: {
        scale: 1.1,
        transition: {
            duration: 5, // Match the autoplay delay for a slow, continuous effect
            ease: "linear",
        },
    },
    // Reset scale when slide is inactive/exiting
    hidden: { scale: 1 },
};

export interface Slide {
    id: number | string;
    icon?: LucideIcon;
    badge?: React.ReactNode;
    title: string;
    subtitle: string;
    bgImage: string;
    button1: string;
    button1Link?: string;
    button2: string;
    button2Link?: string;
}

interface GlobalSwiperProps {
    slides: Slide[];
    buttonStyle?: 'default' | 'gradient' | 'white';
    showIcon?: boolean;
}

const GlobalSwiper: React.FC<GlobalSwiperProps> = ({ slides, buttonStyle = 'default', showIcon = false }) => {
    const { accessToken, user, isHydrated } = useAppSelector((state) => state.auth);
    const hasSession = isHydrated && Boolean(accessToken);
    const dashboardHref = user?.role === 'admin' ? '/admin/overview' : '/donor-dashboard/profile';

    const resolveLink = (link?: string) => {
        if (!link) {
            return undefined;
        }

        if (hasSession && (link === '/login' || link === '/signup')) {
            return dashboardHref;
        }

        return link;
    };
    
    const getButtonStyle = (isPrimary: boolean) => {
        if (isPrimary) {
            return `
                ${buttonStyle === 'gradient'
                    ? 'bg-linear-to-r from-red-600 to-red-800 hover:from-red-700 hover:to-red-900 text-white'
                    : 'bg-white hover:bg-gray-100 text-red-600'
                }
                text-sm md:text-base font-medium px-6 py-2 rounded-md shadow hover:shadow-md transition-all duration-300 inline-block text-center
            `;
        } else {
            return `bg-transparent hover:bg-white/20 text-white text-sm md:text-base font-medium px-6 py-2 rounded-md border border-white transition-all duration-300 inline-block text-center`;
        }
    };

    return (
        <div className="relative">
            <Swiper
                modules={[Navigation, Pagination, Autoplay, EffectFade]}
                spaceBetween={0}
                slidesPerView={1}
                navigation
                pagination={{ clickable: true }}
                autoplay={{
                    delay: 2000,
                    disableOnInteraction: false,
                }}
                effect="fade"
                fadeEffect={{ crossFade: true }}
                speed={1000} // Swiper transition speed (already set to 1s)
                loop={true}
                className="h-[calc(100vh-4rem)] w-full"
            >
                {slides.map((slide, index) => {
                    const IconComponent = slide.icon;

                    return (
                        <SwiperSlide key={slide.id}>
                            {({ isActive }) => ( // Use the isActive property from SwiperSlide render prop
                                <div className="relative h-full w-full overflow-hidden">
                                    {/* Background Image - Apply subtle animation here */}
                                    <motion.div
                                        className="absolute inset-0"
                                        // Apply variants only when slide is active/inactive
                                        variants={bgImageVariants}
                                        initial="hidden"
                                        animate={isActive ? "show" : "hidden"}
                                        transition={{ duration: 5000, ease: "linear" }}
                                    >
                                        <img
                                            src={slide.bgImage}
                                            alt={slide.title}
                                            className="h-full w-full object-cover"
                                        />
                                    </motion.div>

                                    {/* Dark Overlay - ALWAYS SHOW for better text readability */}
                                    <div className="absolute inset-0 bg-black/70" />

                                    {/* Content - Apply Staggered Animation to the main content wrapper */}
                                    <motion.div
                                        className="relative h-full w-full flex items-center justify-center px-4"
                                        // Only animate content on active slide
                                        variants={containerVariants}
                                        initial="hidden"
                                        animate={isActive ? "show" : "hidden"}
                                    >
                                        <div className="max-w-4xl mx-auto text-center space-y-6">

                                            {/* Badge or Icon (Animated Item 1) */}
                                            {(showIcon && IconComponent) ? (
                                                <motion.div
                                                    className="flex justify-center mb-2"
                                                    variants={itemVariants}
                                                >
                                                    <div className="bg-white/20 backdrop-blur-sm p-3 rounded-full border border-white/30">
                                                        <IconComponent className="w-10 h-10 md:w-12 md:h-12 text-white" />
                                                    </div>
                                                </motion.div>
                                            ) : slide.badge ? (
                                                <motion.span
                                                    className="inline-block bg-white/20 backdrop-blur-sm text-white text-xs md:text-sm uppercase tracking-wider px-4 py-1.5 rounded-full border border-white/30"
                                                    variants={itemVariants}
                                                >
                                                    {slide.badge}
                                                </motion.span>
                                            ) : <motion.div variants={itemVariants} />} {/* Empty motion div to maintain stagger delay */}

                                            {/* Main Heading (Animated Item 2) */}
                                            <motion.h1
                                                className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-snug"
                                                variants={itemVariants}
                                            >
                                                {slide.title}
                                            </motion.h1>

                                            {/* Subtitle (Animated Item 3) */}
                                            <motion.p
                                                className="text-base md:text-lg text-white/90 leading-relaxed max-w-2xl mx-auto"
                                                variants={itemVariants}
                                            >
                                                {slide.subtitle}
                                            </motion.p>

                                            {/* Buttons (Animated Item 4 - Grouped) */}
                                            <motion.div
                                                className="flex flex-col sm:flex-row gap-3 justify-center items-center pt-2"
                                                variants={itemVariants}
                                            >
                                                {slide.button1Link ? (
                                                    <Link to={resolveLink(slide.button1Link) ?? slide.button1Link} className={getButtonStyle(true)}>
                                                        {slide.button1}
                                                    </Link>
                                                ) : (
                                                    <button className={getButtonStyle(true)}>
                                                        {slide.button1}
                                                    </button>
                                                )}

                                                {slide.button2Link ? (
                                                    <Link to={resolveLink(slide.button2Link) ?? slide.button2Link} className={getButtonStyle(false)}>
                                                        {slide.button2}
                                                    </Link>
                                                ) : (
                                                    <button className={getButtonStyle(false)}>
                                                        {slide.button2}
                                                    </button>
                                                )}
                                            </motion.div>
                                        </div>
                                    </motion.div>
                                </div>
                            )}
                        </SwiperSlide>
                    );
                })}
            </Swiper>

            {/* Custom Swiper styles based on theme */}
                <style>{`
                @media (max-width: 768px) {
                    .swiper-button-next,
                    .swiper-button-prev {
                        display: none !important;
                    }
                }

                .swiper-button-next,
                .swiper-button-prev {
                    ${buttonStyle === 'gradient'
                        ? 'color: #dc2626;'
                        : buttonStyle === 'white'
                            ? 'color: #ffffff;'
                            : 'color: #dc2626;'
                    }
                    background: none !important;
                    width: auto;
                    height: auto;
                    border-radius: 0;
                    box-shadow: none;
                    transition: all 0.3s ease;
                }

                .swiper-button-next:hover,
                .swiper-button-prev:hover {
                    transform: scale(1.2);
                    opacity: 0.9;
                }

                .swiper-button-next:after,
                .swiper-button-prev:after {
                    font-size: 20px;
                    font-weight: bold;
                    text-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
                }

                .swiper-button-next {
                    right: 20px !important;
                }

                .swiper-button-prev {
                    left: 20px !important;
                }

                .swiper-pagination-bullet {
                    width: 21px;
                    height: 3px;
                    background: rgba(255, 255, 255, 0.5);
                    opacity: 1;
                    border-radius: 2px;
                    transition: all 0.3s ease;
                }

                .swiper-pagination-bullet-active {
                    ${buttonStyle === 'gradient'
                        ? 'background: linear-gradient(to right, #dc2626, #991b1b);'
                        : buttonStyle === 'white'
                            ? 'background: #ffffff;'
                            : 'background: #dc2626;'
                    }
                    width: 42px;
                    height: 3px;
                    border-radius: 2px;
                    transform: scale(1);
                    box-shadow: 0 0 12px ${buttonStyle === 'gradient'
                        ? 'rgba(220, 38, 38, 0.7)'
                        : buttonStyle === 'white'
                            ? 'rgba(255, 255, 255, 0.7)'
                            : 'rgba(220, 38, 38, 0.7)'
                    };
                }

                .swiper-pagination {
                    bottom: 30px !important;
                }
            `}</style>
        </div>
    );
};

export default GlobalSwiper;
