import React, { useState, useEffect } from 'react';
import { useInView } from 'react-intersection-observer';
import { motion, useAnimation } from 'framer-motion';

const InfoSection = () => {
    const [activeText, setActiveText] = useState(0);
    const [activeImage, setActiveImage] = useState(0);
    const [prevImage, setPrevImage] = useState(null);

    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.4 });
    const [refMob, inViewMob] = useInView({ triggerOnce: true, threshold: 0.4 });
    const controls = useAnimation();
    const leftControls = useAnimation();
    const rightControls = useAnimation();
    const mobimgControls = useAnimation();

    useEffect(() => {
        if (inView) {
            controls.start("visible");
        }
    }, [inView]);

    // Hook
    useEffect(() => {
        if (inViewMob) {
            setTimeout(() => {
                mobimgControls.start("visible");
            }, 500);
        }
    }, [inViewMob, mobimgControls]);


    React.useEffect(() => {
        if (inViewMob) {
            mobimgControls.start("visible");
        }
    }, [inView, controls, mobimgControls]);

    const texts = [
        "Our mission is to provide better service and design to educate people about MTR, its uses, and potential impact on industries.",
        "We provide accurate and up-to-date information to help individuals and businesses make informed decisions about MTR."
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveText((prev) => (prev + 1) % texts.length);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        const interval = setInterval(() => {
            setPrevImage(activeImage);
            setActiveImage((prev) => (prev + 1) % 4);
        }, 3000);
        return () => clearInterval(interval);
    }, [activeImage]);

    return (
        <div className="bg-[#272827] w-full h-screen relative overflow-hidden flex justify-center items-center snap-start">

            {/* Desktop Version */}

            <div className="hidden lg:block w-full mx-auto px-0">
                <div className="flex flex-wrap -mx-[15px]">

                    {/* Left Column */}
                    <motion.div
                        initial={{ opacity: 0, x: 200 }}
                        animate={leftControls}
                        className="w-full md:w-1/3 px-0 relative"
                    >
                        <div className="absolute inset-0 bg-[url('/images/leftnftbg.jpg')] bg-center bg-cover opacity-100 z-0"></div>
                        <div className="relative z-10 flex items-center justify-center h-screen border-r border-[#676867]">
                            <div className="w-1/2 h-screen flex items-center justify-center">
                                <div className="relative overflow-hidden h-[69px] w-full">
                                    {texts.map((text, index) => (
                                        <p
                                            key={index}
                                            className={`absolute text-right text-sm text-[#e3e3e2b8] font-medium leading-[26px] transition-opacity duration-500 ${index === activeText ? 'opacity-100' : 'opacity-0'}`}
                                        >
                                            {text}
                                        </p>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Center Column */}

                    <div className="w-full md:w-4/12 sm:w-4/12 xs:w-full relative p-0 h-screen">
                        <div className="absolute inset-0 h-screen w-full bg-[url('/images/nftbg.png')] bg-center bg-cover z-0 opacity-100"></div>

                        <div ref={ref} className="flex items-center justify-start w-full h-screen relative">
                            {/* Left image slides UP */}
                            <motion.div
                                initial={{ y: 400, opacity: 0 }}
                                animate={controls}
                                variants={{
                                    visible: {
                                        y: 0,
                                        opacity: 1,
                                        transition: { duration: 1 }
                                    }
                                }}
                                onAnimationComplete={() => {
                                    leftControls.start({
                                        x: 0,
                                        opacity: 1,
                                        transition: { duration: 1 }
                                    });
                                    rightControls.start({
                                        x: 0,
                                        opacity: 1,
                                        transition: { duration: 1 }
                                    });
                                }}
                                className="absolute z-10"
                            >
                                <img src="/images/3.png" alt="Left Animation" className="max-w-full h-auto" />
                            </motion.div>

                            <div className="absolute border-l border-[#676867] h-screen left-1/2"></div>

                            {/* Right image slides DOWN */}
                            <motion.div
                                initial={{ y: -400, opacity: 0 }}
                                animate={controls}
                                variants={{
                                    visible: {
                                        y: 0,
                                        opacity: 1,
                                        transition: { duration: 1 }
                                    }
                                }}
                                className="absolute left-0 right-0 flex items-center justify-center z-10"
                            >
                                <img src="/images/4.png" alt="Right Animation" className="max-w-full h-auto" />
                                <img src="/images/circlered.png" alt="Circle" className="absolute top-[55%]" />
                            </motion.div>
                        </div>
                    </div>

                    {/* Right Column */}
                    <motion.div
                        initial={{ opacity: 0, x: -200 }}
                        animate={rightControls}
                        className="w-full md:w-1/3 px-0 relative"
                    >
                        <div className="absolute inset-0 bg-[url('/images/rightnftbg.jpg')] bg-center bg-cover opacity-100 z-0"></div>
                        <div className="relative z-10 flex items-center justify-center h-screen w-full border-l border-[#676867]">
                            <div className="flex items-center justify-center w-full h-screen perspective-100 relative overflow-hidden">
                                {[1, 2, 3, 4].map((num, index) => {
                                    const isActive = index === activeImage;
                                    const isPrev = index === prevImage;

                                    return (
                                        <div
                                            key={index}
                                            className={`absolute transition-all duration-700 ease-in-out
                                                ${isActive ? 'opacity-100 translate-y-0 z-20' : ''}
                                                ${isPrev ? 'opacity-0 -translate-y-[15px] z-10' : ''}
                                                ${!isActive && !isPrev ? 'opacity-0 translate-y-0' : ''}
                                            `}
                                        >
                                            <img
                                                src={`/images/nft${num}.png`}
                                                alt={`NFT ${num}`}
                                                className="w-[162px] h-[119px] object-contain"
                                            />
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </motion.div>

                </div>
            </div>

            {/* Mobile Version */}

            {/* Mobile Version */}
            <div ref={refMob} className="lg:hidden w-full max-w-[1684px] mx-auto px-0">
                <div className="flex flex-wrap -mx-[15px]">
                    <div className="w-full px-[15px] relative">
                        <div className="relative w-full h-screen bg-[url('/images/mobileMask.png')] bg-center bg-contain bg-no-repeat">
                            <div className="flex justify-center items-center w-full h-screen relative">
                                <motion.img
                                    initial={{ y: -400, opacity: 0 }}
                                    animate={mobimgControls} // ✅ now uses mobile controller
                                    variants={{
                                        visible: {
                                            y: 0,
                                            opacity: 1,
                                            transition: { duration: 1 }
                                        }
                                    }}
                                    src="/images/mobileimginfo.png"
                                    alt="Men Down To Robe"
                                    className="max-w-full h-[80%]"
                                />
                                <img
                                    src="/images/circlered.png"
                                    alt="Circle"
                                    className="absolute w-[35px] h-[35px] top-[40%] z-10"
                                />
                            </div>
                            <div className="absolute top-[70%] left-0 right-0 w-[80%] mx-auto h-[70px] text-[#e3e3e2c2] text-center text-xs font-medium leading-[20px]">
                                <div className="relative overflow-hidden h-full flex items-center justify-center">
                                    {texts.map((text, index) => (
                                        <p
                                            key={index}
                                            className={`absolute text-center text-xs leading-[1.5em] transition-opacity duration-500 ${index === activeText ? 'opacity-100' : 'opacity-0'}`}
                                        >
                                            {text}
                                        </p>
                                    ))}
                                </div>
                            </div>
                            <div className="absolute h-screen w-[1px] bg-[#676867] left-1/2 top-0 z-0"></div>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default InfoSection;
