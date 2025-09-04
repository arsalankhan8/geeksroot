import React, { useState, useEffect } from 'react';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Testimonials Data
const testimonials = [
    {
        name: "Alex Martins",
        role: "Co-Founder of The Equity Index",
        image: "images/alexmartins.webp",
        text: "Excellent and efficient service – it was an absolute pleasure to work with Geeks Root, and with Khalid in particular. They understood the brief right away and were very efficient and responsive via email and text. We were very satisfied with our final web design and have received many compliments about the way it looks. Overall, I would highly recommend hiring them for your web design needs.",
    },
    {
        name: "Nelson Goncalves",
        role: "Owner Professional Scopists",
        image: "images/nelson.jpeg",
        text: "Good performance by Basim! I had a great experience working with him. He quickly addressed my issues and provided clear answers with helpful screenshots, making everything easy to understand. Geeks Root has a highly professional and efficient team, and I’m genuinely impressed with their service quality.",
    },
    {
        name: "Clint Anderson",
        role: "Master Barber at Grand Master Fades",
        image: "https://geeksroot.com/images/clintAnderson.webp",
        text: "I love these guys!!! Super supportive! I hope to continue to do business with them for years to come.",
    },
    {
        name: "Tiffany Johnson",
        role: "Owner of Tifftop Shape Gym",
        image: "https://geeksroot.com/images/TiffanyJohnson.png",
        text: "Absolutely love my design! This team did an amazing job bringing my logo to life — exactly what I wanted and more! Great work, great and quick with communication. I will absolutely recommend and use them again. Thank you so much — I absolutely love my logo design!!!",
    },
    {
        name: "Joanna Maroussis",
        role: "Real Estate Agent",
        image: "https://geeksroot.com/images/JoannaMaroussis.png",
        text: "What an awesome experience! Working with Geeks Root was an awesome and simple experience...",
    }
];

// Video Testimonials Data
const videoTestimonials = [
    {
        name: "Mari Carmen",
        role: "Founder of the Fitmama",
        videoId: "tvsxVCG50ZQ",
    },
    {
        name: "John Doe",
        role: "App User",
        videoId: "tT9aa-bzgEQ",
    },
    {
        name: "Sara Smith",
        role: "Freelancer",
        videoId: "H4Oe1GhlnLI",
    },
    {
        name: "James Allan",
        role: "Small Business Owner",
        videoId: "1WlvfJQT_dA",
    },
    {
        name: "Emma Jones",
        role: "Marketing Consultant",
        videoId: "5kO7I4OlAPY",
    },
];

// Single Testimonial Card Component
const TestimonialCard = ({ testimonial }) => (
    <div className="px-3">
        <div className="h-full">
            <div className="flex items-start space-x-4 mb-6">
                <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-10 h-10 rounded-full border-2 border-white object-cover"
                />
                <div>
                    <span className="block font-semibold text-[#e3e3e2] text-[16px]">{testimonial.name}</span>
                    <small className="block text-[#e3e3e2b8] text-[14px]">{testimonial.role}</small>
                </div>
            </div>
            <p className="text-[#878786] text-[13px] leading-snug">{testimonial.text}</p>
        </div>
    </div>
);

const TestimonialsSlider = () => {
    const [mounted, setMounted] = useState(false);
    const [playingVideoIndex, setPlayingVideoIndex] = useState(null);

    useEffect(() => {
        setMounted(true);
    }, []);

    // Desktop Slider Settings (≥ md)
    const desktopSettings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 3,
        slidesToScroll: 1,
        arrows: false,
        autoplay: true,
        autoplaySpeed: 5000,
        appendDots: dots => (
            <div className="absolute z-10">
                <ul className="flex justify-end space-x-2">{dots}</ul>
            </div>
        ),
        customPaging: i => (
            <div className="w-[16px] h-[16px] rounded-full bg-white opacity-40 hover:opacity-80 transition-all"></div>
        ),
    };

    // Mobile Slider Settings (< md)
    const mobileSettings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: false,
        autoplay: true,
        autoplaySpeed: 5000,
        appendDots: dots => (
            <div className="absolute z-10">
                <ul className="flex justify-end space-x-2">{dots}</ul>
            </div>
        ),
        customPaging: i => (
            <div className="w-[16px] h-[16px] rounded-full bg-white opacity-40 hover:opacity-80 transition-all"></div>
        ),
    };

    // Video Slider Settings (same for desktop/mobile, adjust slidesToShow if needed)

    const videoSettingsDes = {
        dots: true,
        infinite: true,
        speed: 800,
        slidesToShow: 3,
        slidesToScroll: 1,
        arrows: false,
        autoplay: false,
        afterChange: () => setPlayingVideoIndex(null),
        appendDots: dots => (
            <div className="absolute top-0 z-10">
                <ul className="flex justify-end space-x-2 absolute top-[-35px] right-0">{dots}</ul>
            </div>
        ),
        customPaging: i => (
            <div className="w-[16px] h-[16px] rounded-full bg-white opacity-40 hover:opacity-80 transition-all"></div>
        )
    }

    const videoSettingsMob = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: false,
        autoplay: false,
        afterChange: () => setPlayingVideoIndex(null),
        appendDots: dots => (
            <div className="absolute top-0 z-10">
                <ul className="flex justify-end space-x-2 absolute top-[-35px] right-0">{dots}</ul>
            </div>
        ),
        customPaging: i => (
            <div className="w-[16px] h-[16px] rounded-full bg-white opacity-40 hover:opacity-80 transition-all"></div>
        )
    }

    return (
        <div className="relative bg-[#272827] text-white w-full snap-start py-10">
            <div className="max-w-[1684px] bg-[#272827] mx-auto px-4">

                {/* Text Testimonials */}
                <h2 className="text-center text-3xl font-serif mb-12 text-[#e3e3e2]">Testimonials</h2>

                {mounted && (
                    <>
                        {/* Desktop Slider */}
                        <div className="hidden md:block">
                            <Slider {...desktopSettings}>
                                {testimonials.map((t, i) => (
                                    <TestimonialCard key={i} testimonial={t} />
                                ))}
                            </Slider>
                        </div>

                        {/* Mobile Slider */}

                        <div className="block md:hidden">
                            <Slider {...mobileSettings}>
                                {testimonials.map((t, i) => (
                                    <TestimonialCard key={i} testimonial={t} />
                                ))}
                            </Slider>
                        </div>

                    </>
                )}

                <div className="Seprator flex justify-center w-full py-4">
                    <img src="http://geeksroot.com/images/seperator.png" alt="separator" className="w-full" />
                </div>

                {/* Video Testimonials */}
                <h2 className="text-center text-3xl font-serif mb-6 text-[#e3e3e2]">Video Testimonials</h2>

                {mounted && (
                    <>

                        <div className="hidden md:block">
                            <Slider {...videoSettingsDes}>
                                {videoTestimonials.map((video, index) => (
                                    <div key={index} className="px-3">
                                        <div className="rounded-lg overflow-hidden hover:shadow-xl transition">
                                            <div className="aspect-video w-full h-[250px] bg-black relative">
                                                {playingVideoIndex === index ? (
                                                    <iframe
                                                        key={index}
                                                        className="w-full h-full"
                                                        src={`https://www.youtube.com/embed/${video.videoId}?autoplay=1&mute=1`}
                                                        title={video.name}
                                                        allow="autoplay; encrypted-media"
                                                        allowFullScreen
                                                    />
                                                ) : (
                                                    <div
                                                        className="w-full h-full cursor-pointer relative"
                                                        onClick={() => setPlayingVideoIndex(index)}
                                                    >
                                                        <img
                                                            src={`https://img.youtube.com/vi/${video.videoId}/hqdefault.jpg`}
                                                            alt={video.name}
                                                            className="w-full h-full object-cover"
                                                        />
                                                        <div className="absolute inset-0 flex items-center justify-center">
                                                            <div className="bg-white bg-opacity-80 rounded-full p-3">
                                                                <svg className="w-6 h-6 text-black" fill="currentColor" viewBox="0 0 24 24">
                                                                    <path d="M8 5v14l11-7z" />
                                                                </svg>
                                                            </div>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                            <div className="p-4">
                                                <p className="text-lg font-semibold">{video.name}</p>
                                                <p className="text-sm text-[#878786]">{video.role}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </Slider>
                        </div>

                        <div className="block md:hidden">
                            <Slider {...videoSettingsMob}>
                                {videoTestimonials.map((video, index) => (
                                    <div key={index} className="px-3">
                                        <div className="rounded-lg overflow-hidden hover:shadow-xl transition">
                                            <div className="aspect-video w-full h-[250px] bg-black relative">
                                                {playingVideoIndex === index ? (
                                                    <iframe
                                                        key={index}
                                                        className="w-full h-full"
                                                        src={`https://www.youtube.com/embed/${video.videoId}?autoplay=1&mute=1`}
                                                        title={video.name}
                                                        allow="autoplay; encrypted-media"
                                                        allowFullScreen
                                                    />
                                                ) : (
                                                    <div
                                                        className="w-full h-full cursor-pointer relative"
                                                        onClick={() => setPlayingVideoIndex(index)}
                                                    >
                                                        <img
                                                            src={`https://img.youtube.com/vi/${video.videoId}/hqdefault.jpg`}
                                                            alt={video.name}
                                                            className="w-full h-full object-cover"
                                                        />
                                                        <div className="absolute inset-0 flex items-center justify-center">
                                                            <div className="bg-white bg-opacity-80 rounded-full p-3">
                                                                <svg className="w-6 h-6 text-black" fill="currentColor" viewBox="0 0 24 24">
                                                                    <path d="M8 5v14l11-7z" />
                                                                </svg>
                                                            </div>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                            <div className="p-4">
                                                <p className="text-lg font-semibold">{video.name}</p>
                                                <p className="text-sm text-[#878786]">{video.role}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </Slider>
                        </div>
                    </>
                )}

                <div className="Seprator flex justify-center w-full py-4">
                    <img src="http://geeksroot.com/images/seperator.png" alt="separator" className="w-full" />
                </div>

                <div className="flex gap-3 items-center">
                    <img className="w-12" src="images/circlered.png" alt="" />
                    <p className="text-[#878786]">Over 1200+ Satisfied Clients and Growing</p>
                </div>
            </div>
        </div>
    );
};

export default TestimonialsSlider;
