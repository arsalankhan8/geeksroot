import { React, useState, useEffect } from "react";
import heroImage from "/images/Hero-section-girl.png";
import cloudsVideo from "/videos/clouds.mp4";
import cloud from "/images/cloude.png";
import '../index.css';
import { FaPhone, FaComment } from "react-icons/fa6";
import { Link } from "react-router-dom";

export default function HeroSection() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        // Trigger fade-in once on mount
        const timer = setTimeout(() => setIsVisible(true), 300); // small delay for smoother entry
        return () => clearTimeout(timer);
    }, []);
    return (
        <section className="relative w-full h-screen overflow-hidden bg-white snap-start
" id="section0">

            {/* Video Background */}

            <video
                autoPlay
                loop
                muted
                playsInline
                className="absolute top-0 left-0 w-full h-full object-cover z-0"
            >
                <source src={cloudsVideo} type="video/mp4" />
                Your browser does not support HTML5 video.
            </video>

            {/* Content Layout */}

            <div className="relative z-10 max-w-screen-2xl mx-auto h-full min-h-screen flex items-center justify-between px-16 main-hero
                lg:flex-row lg:items-center
                flex-col items-center justify-center
                lg:px-16 px-4
            ">

                {/* left seciton */}

                <div className={`w-1/2 flex flex-col justify-center text-black z-10 text-right items-end -mt-64
        transition-opacity duration-500 ${isVisible ? "opacity-100" : "opacity-0"}
        lg:w-1/2 w-full lg:text-right text-center lg:items-end items-center lg:-mt-64 mt-0
        max-[1024px]:pt-[150px]
        `}>
                    <h1 className="text-[3.5rem] max-[768px]:text-[2.5rem] font-semibold leading-none tracking-[-3px] lg:mr-14 mr-0">beyond</h1>
                    <h2 className="text-[5rem] max-[768px]:text-[3.5rem] font-semibold leading-none tracking-[-3px] -mt-3">Creativity</h2>
                    <p className="mt-10 text-sm lg:text-right text-center lg:w-1/2 w-full">
                        Our unique approach combines creativity and expertise to deliver exceptional
                        solutions that showcase the best of these industries.
                    </p>
                </div>

                {/* Right Image */}

                <div className={
                  `lg:w-1/2 w-full lg:static fixed-img-bottom
                  flex justify-center items-end h-full z-10`
                } style={{ position: window.innerWidth <= 1024 ? 'absolute' : 'static' }}>
                    <div className={`h-[80%] transition-opacity duration-500 ${isVisible ? "opacity-100" : "opacity-0"} w-full flex justify-center lg:justify-end`}>
                        <img
                            src={heroImage}
                            alt="Person"
                            className="object-contain h-full z-10 relative lg:static fixed-img"
                        />
                    </div>
                </div>


            </div>

            {/* left side fixed rotated text  */}

            <div className="fixed -left-[69px] max-[1024px]:-left-[145px] bottom-[210px] rotate-[-90deg] z-10">
                <ul className="flex space-x-2 items-center">
                    <li>
                        <span className="text-[#969695] font-sans text-[14px] capitalize">
                            GeeksRoot
                        </span>
                    </li>
                    <li>
                        <span className="text-[#969695] font-sans text-[14px] capitalize">
                            United States
                        </span>
                    </li>
                    <li>
                        <small className="text-[#313131]">|</small>
                        <span className="ml-1 text-[#969695] font-sans text-[14px] capitalize">
                            United Kingdom
                        </span>
                    </li>
                    <li>
                        <small className="text-[#313131]">|</small>
                        <span className="ml-1 text-[#969695] font-sans text-[14px] capitalize">
                            UAE
                        </span>
                    </li>
                </ul>
            </div>

            {/* right side get qoutes phone icon hover fixed  */}

            <div className="fixed right-0 top-1/2 z-10 transform -translate-y-1/2 space-y-1 z-50">
                <ul className="">

                    {/* Phone Button */}
                    <li className="group relative mb-3">
                        <a
                            href="tel:+4078900019"
                            className="bg-[#d4202f] text-white text-sm px-4 py-3 pl-10 flex items-center  shadow-md 
              transform translate-x-[77%] group-hover:translate-x-0 transition-transform duration-200 ease-in-out"
                        >
                            <FaPhone className="absolute left-3 text-white" />
                            (407)-890-0019
                        </a>
                    </li>

                    {/* Get a Quote Button */}

                    <li className="group relative">
                        <Link
                            to="/contact"
                            className="bg-black text-white text-sm px-4 py-3 pl-10 flex items-center shadow-md 
              transform translate-x-[77%] group-hover:translate-x-0 transition-transform duration-200 ease-in-out"
                        >
                            <FaComment className="absolute left-3 text-white" />
                            Get a Quote
                        </Link>
                    </li>

                </ul>
            </div>



        </section>
    );
}