// SectionOne.jsx
import React, { useRef } from "react";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import menRobe from "/images/menrobe.png";
import img1 from "/images/1.png";
import img2 from "/images/2.png";
import circle from "/images/circlered.png";

export default function SectionOne() {
    const controls = useAnimation();
    const textControls = useAnimation();

    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.4 });

    React.useEffect(() => {
        if (inView) {
            controls.start("visible");
            setTimeout(() => {
                textControls.start("visible");
            }, 1000); // delay text animation after images
        }
    }, [inView, controls, textControls]);

    return (
        <section
            id="section1"
            ref={ref}
            className="bg-[#272827] w-full h-screen overflow-hidden flex justify-center items-center snap-start relative"
        >
            {/* Desktop/Tablet layout (hidden on <=1024px) */}
            <div className="w-full max-w-[1684px] flex px-0 max-[1024px]:hidden">
                {/* Left Column */}
                <div className="w-1/3 h-screen border-r border-[#676867] flex items-start justify-center">
                    <div className="w-full flex items-center justify-center">
                        <motion.div
                            className="MenVectorJS"
                            initial={{ opacity: 0, y: '-15%' }}
                            animate={textControls}
                            variants={{
                                visible: {
                                    opacity: 1,
                                    y: '0%',
                                    transition: { duration: 1, delay: 0.1 }, // slight delay after text appears
                                },
                            }}
                        >

                            <img src={menRobe} className="w-[80%]" alt="Men Vector" />
                        </motion.div>

                    </div>
                </div>

                {/* Middle Column */}
                <div className="w-1/3 h-screen relative flex items-center justify-start border-r border-[#676867]">
                    {/* Left Text Image */}
                    <motion.div
                        initial={{ y: -400, opacity: 0 }}
                        animate={controls}
                        variants={{
                            visible: { y: 0, opacity: 1, transition: { duration: 1 } },
                        }}
                        className="relative z-10"
                    >
                        <img src={img1} alt="Text Graphic Left" className="w-auto" />
                        <img src={circle} alt="Center Red Dot" className="absolute left-[-38px] top-1/2 -translate-y-1/2" />
                    </motion.div>

                    {/* Vertical Line */}
                    <div className="border-l border-[#676867] h-full absolute left-1/2 transform -translate-x-1/2" />

                    {/* Right Text Image */}
                    <motion.div
                        initial={{ y: 400, opacity: 0 }}
                        animate={controls}
                        variants={{
                            visible: { y: 0, opacity: 1, transition: { duration: 1 } },
                        }}
                        className="absolute left-0 right-0 flex justify-center z-10"
                    >
                        <img src={img2} alt="Text Graphic Right" />
                    </motion.div>
                </div>

                {/* Right Column */}
                <div className="w-1/3 h-screen flex flex-col justify-center items-end pr-[5%] text-right border-l border-[#676867] max-[1024px]:items-center max-[1500px]:items-center max-[1500px]:pr-0">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={textControls}
                        variants={{
                            visible: { opacity: 1, y: 0, transition: { duration: 1 } },
                        }}
                        className="w-[52%] max-[1140px]:w-[85%]"
                    >
                        <small className="font-[Athene] text-[#e3e3e2] text-[35px] font-normal leading-[30px] relative right-[31px] block max-[1140px]:text-[25px]">
                            Focusing on
                        </small>
                        <span className="font-[Athene] text-[#e3e3e2] text-[45px] font-normal mb-5 block max-[1140px]:text-[35px]">
                            Imagination
                        </span>
                        <p className="text-[#e3e3e2c2] text-[13px] font-medium leading-[20px]">
                            Our vision is to encourage and cultivate imagination by providing
                            opportunities and resources for people to explore their creative
                            potential and bring their ideas to life. By focusing on
                            imagination, we strive to inspire innovation, discovery, and
                            progress in all aspects of life.
                        </p>
                    </motion.div>
                </div>
            </div>

            {/* Mobile/Tablet layout (only on <=1024px) */}
            <div className="hidden max-[1024px]:flex flex-col items-center w-full h-full">
                <div className="w-full flex flex-col  items-center">
                    {/* <img src={menRobe} className="w-[60%] max-[768px]:w-[65%] max-w-xs mb-6" alt="Men Vector" /> */}
                    <motion.div
                        className="MenVectorJS justify-center flex"
                        initial={{ opacity: 0, y: '-15%' }}
                        animate={textControls}
                        variants={{
                            visible: {
                                opacity: 1,
                                y: '0%',
                                transition: { duration: .5 }, // slight delay after text appears
                            },
                        }}
                    >

                        <img src={menRobe} className="w-[60%]  max-[768px]:w-[65%] max-w-xs mb-6" alt="Men Vector" />
                    </motion.div>
                    <div className="w-full flex flex-col items-center justify-center px-6">
                        <small className="font-[Athene] text-[#e3e3e2] text-2xl font-normal leading-[30px] block mb-2 text-center">
                            Focusing on
                        </small>
                        <span className="font-[Athene] text-[#e3e3e2] text-3xl font-normal mb-3 block text-center">
                            Imagination
                        </span>
                        <p className="text-[#e3e3e2c2] text-sm font-medium leading-5 text-center">
                            Our vision is to encourage and cultivate imagination by providing
                            opportunities and resources for people to explore their creative
                            potential and bring their ideas to life. By focusing on
                            imagination, we strive to inspire innovation, discovery, and
                            progress in all aspects of life.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
