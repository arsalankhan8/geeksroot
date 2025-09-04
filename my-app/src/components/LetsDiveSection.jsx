import React, { useEffect, useState, useRef } from 'react';

const LetsDiveSection = () => {
    const section3Ref = useRef(null);
    const section5Ref = useRef(null);
    const section6Ref = useRef(null);
    const section7Ref = useRef(null);
    const section8Ref = useRef(null);
    const [atSection5, setAtSection5] = useState(false);
    const [atSection3, setAtSection3] = useState(false);
    const [atSection6, setAtSection6] = useState(false);
    const [atSection7, setAtSection7] = useState(false);
    const [atSection8, setAtSection8] = useState(false);
    const [isMounted, setIsMounted] = useState(false);
    const [currentSection, setCurrentSection] = useState('section5');
    const [showRobotInSection6, setShowRobotInSection6] = useState(false);
    const [applySec6AnimationClass, setApplySec6AnimationClass] = useState(false);
    const [showRobot, setShowRobot] = useState(false);
    const [startAnimation, setStartAnimation] = useState(false); // for section3 → 5
    const [startSec6Animation, setStartSec6Animation] = useState(false); // for section5 → 6
    const [startSec7Animation, setStartSec7Animation] = useState(false); // for section6 → 7
    const [hasAnimated, setHasAnimated] = useState(false);       // for section3
    const [hasAnimatedSec6, setHasAnimatedSec6] = useState(false); // for section6
    const [hasAnimatedSec7, setHasAnimatedSec7] = useState(false); // for section7
    const [shouldShrinkRobot, setShouldShrinkRobot] = useState(false);
    const [isBelowLg, setIsBelowLg] = useState(false);

    // New state variables for letsDIVE animation
    const [showLetsDiveSpan, setShowLetsDiveSpan] = useState(false);
    const [showLetsDiveParagraph, setShowLetsDiveParagraph] = useState(false);
    const [hasAnimatedLetsDive, setHasAnimatedLetsDive] = useState(false);

    // New state variables for section 5 graphics designing animation
    const [showGraphicsSpan, setShowGraphicsSpan] = useState(false);
    const [showDesigningSpan, setShowDesigningSpan] = useState(false);
    const [showGraphicsParagraph, setShowGraphicsParagraph] = useState(false);
    const [hasAnimatedGraphics, setHasAnimatedGraphics] = useState(false);

    // New state variables for section 6 web development animation
    const [showWebSpan, setShowWebSpan] = useState(false);
    const [showDevelopmentSpan, setShowDevelopmentSpan] = useState(false);
    const [showWebParagraph, setShowWebParagraph] = useState(false);
    const [hasAnimatedWeb, setHasAnimatedWeb] = useState(false);

    // New state variables for section 7 app development animation
    const [showAppSpan, setShowAppSpan] = useState(false);
    const [showAppDevelopmentSpan, setShowAppDevelopmentSpan] = useState(false);
    const [showAppParagraph, setShowAppParagraph] = useState(false);
    const [hasAnimatedApp, setHasAnimatedApp] = useState(false);

    // New state variables for section 8 2D/3D animation
    const [show2DSpan, setShow2DSpan] = useState(false);
    const [show3DSpan, setShow3DSpan] = useState(false);
    const [show2D3DParagraph, setShow2D3DParagraph] = useState(false);
    const [hasAnimated2D3D, setHasAnimated2D3D] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    // Track viewport width to apply < 1024px behavior
    useEffect(() => {
        const handleResize = () => {
            if (typeof window !== 'undefined') {
                setIsBelowLg(window.innerWidth < 1024);
            }
        };
        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    useEffect(() => {
        if (atSection5 || atSection6 || atSection7) {
            setShouldShrinkRobot(true);
        } else {
            setShouldShrinkRobot(false);
        }
    }, [atSection5, atSection6, atSection7]);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setCurrentSection(entry.target.id);

                        if (entry.target.id === 'section3') {
                            setAtSection3(true);
                        }
                        if (entry.target.id === 'section5') {
                            setAtSection5(true);
                        }
                        if (entry.target.id === 'section6') {
                            setAtSection6(true);
                        }
                        if (entry.target.id === 'section7') {
                            setAtSection7(true);
                        }
                        if (entry.target.id === 'section8') {
                            setAtSection8(true);
                        }
                    } else {
                        if (entry.target.id === 'section3') {
                            setAtSection3(false);
                        }
                        if (entry.target.id === 'section5') {
                            setAtSection5(false);
                        }
                        if (entry.target.id === 'section6') {
                            setAtSection6(false);
                        }
                        if (entry.target.id === 'section7') {
                            setAtSection7(false);
                        }
                        if (entry.target.id === 'section8') {
                            setAtSection8(false);
                        }
                    }
                });
            },
            { threshold: 0.5 }
        );

        if (section3Ref.current) observer.observe(section3Ref.current);
        if (section5Ref.current) observer.observe(section5Ref.current);
        if (section6Ref.current) observer.observe(section6Ref.current);
        if (section7Ref.current) observer.observe(section7Ref.current);
        if (section8Ref.current) observer.observe(section8Ref.current);
        return () => {
            if (section3Ref.current) observer.unobserve(section3Ref.current);
            if (section5Ref.current) observer.unobserve(section5Ref.current);
            if (section6Ref.current) observer.unobserve(section6Ref.current);
            if (section7Ref.current) observer.unobserve(section7Ref.current);
            if (section8Ref.current) observer.unobserve(section8Ref.current);
        };
    }, []);

    // Update robot visibility

    useEffect(() => {
        setShowRobot(
            atSection3 ||
            atSection5 ||
            atSection6 ||
            atSection7
        );
    }, [atSection3, atSection5, atSection6, atSection7]);

    useEffect(() => {
        if (atSection3 && !hasAnimated) {
            const timeout = setTimeout(() => {
                setHasAnimated(true);
                setStartAnimation(true);
            }, 500);

            return () => clearTimeout(timeout);
        }
    }, [atSection3, hasAnimated]);

    useEffect(() => {
        if (atSection6 && !hasAnimatedSec6) {
            const timeout = setTimeout(() => {
                setHasAnimatedSec6(true);
                setStartSec6Animation(true);
            }, 500);

            return () => clearTimeout(timeout);
        }
    }, [atSection6, hasAnimatedSec6]);

    useEffect(() => {
        if (atSection7 && !hasAnimatedSec7) {
            const timeout = setTimeout(() => {
                setHasAnimatedSec7(true);
                setStartSec7Animation(true);
            }, 500);

            return () => clearTimeout(timeout);
        }
    }, [atSection7, hasAnimatedSec7]);

    // New useEffect for letsDIVE animation

    useEffect(() => {
        if (atSection3 && !hasAnimatedLetsDive) {
            // First animation: letsDIVE span slides up after 0.5s delay
            const spanTimeout = setTimeout(() => {
                setShowLetsDiveSpan(true);
            }, 500);

            // Second animation: paragraph slides up after 1s delay (0.5s + 0.5s)
            const paragraphTimeout = setTimeout(() => {
                setShowLetsDiveParagraph(true);
            }, 1000);

            // Mark as animated to prevent re-triggering
            const animationCompleteTimeout = setTimeout(() => {
                setHasAnimatedLetsDive(true);
            }, 1500);

            return () => {
                clearTimeout(spanTimeout);
                clearTimeout(paragraphTimeout);
                clearTimeout(animationCompleteTimeout);
            };
        }
    }, [atSection3, hasAnimatedLetsDive]);

    // New useEffect for section 5 graphics designing animation

    useEffect(() => {
        if (atSection5 && !hasAnimatedGraphics) {
            // First animation: "graphics" span slides up after 0.5s delay
            const graphicsSpanTimeout = setTimeout(() => {
                setShowGraphicsSpan(true);
            }, 500);

            // Second animation: "Designing" span slides up after 1s delay (0.5s + 0.5s)
            const designingSpanTimeout = setTimeout(() => {
                setShowDesigningSpan(true);
            }, 1000);

            // Third animation: paragraph slides up after 1.5s delay (1s + 0.5s)
            const paragraphTimeout = setTimeout(() => {
                setShowGraphicsParagraph(true);
            }, 1500);

            // Mark as animated to prevent re-triggering
            const animationCompleteTimeout = setTimeout(() => {
                setHasAnimatedGraphics(true);
            }, 2000);

            return () => {
                clearTimeout(graphicsSpanTimeout);
                clearTimeout(designingSpanTimeout);
                clearTimeout(paragraphTimeout);
                clearTimeout(animationCompleteTimeout);
            };
        }
    }, [atSection5, hasAnimatedGraphics]);

    // New useEffect for section 6 web development animation

    useEffect(() => {
        if (atSection6 && !hasAnimatedWeb) {
            // First animation: "web" span slides up after 0.5s delay
            const webSpanTimeout = setTimeout(() => {
                setShowWebSpan(true);
            }, 500);

            // Second animation: "Development" span slides up after 1s delay (0.5s + 0.5s)
            const developmentSpanTimeout = setTimeout(() => {
                setShowDevelopmentSpan(true);
            }, 1000);

            // Third animation: paragraph slides up after 1.5s delay (1s + 0.5s)
            const paragraphTimeout = setTimeout(() => {
                setShowWebParagraph(true);
            }, 1500);

            // Mark as animated to prevent re-triggering
            const animationCompleteTimeout = setTimeout(() => {
                setHasAnimatedWeb(true);
            }, 2000);

            return () => {
                clearTimeout(webSpanTimeout);
                clearTimeout(developmentSpanTimeout);
                clearTimeout(paragraphTimeout);
                clearTimeout(animationCompleteTimeout);
            };
        }
    }, [atSection6, hasAnimatedWeb]);

    // New useEffect for section 7 app development animation

    useEffect(() => {
        if (atSection7 && !hasAnimatedApp) {
            // First animation: "app" span slides up after 0.5s delay
            const appSpanTimeout = setTimeout(() => {
                setShowAppSpan(true);
            }, 500);

            // Second animation: "Development" span slides up after 1s delay (0.5s + 0.5s)
            const appDevelopmentSpanTimeout = setTimeout(() => {
                setShowAppDevelopmentSpan(true);
            }, 1000);

            // Third animation: paragraph slides up after 1.5s delay (1s + 0.5s)
            const paragraphTimeout = setTimeout(() => {
                setShowAppParagraph(true);
            }, 1500);

            // Mark as animated to prevent re-triggering
            const animationCompleteTimeout = setTimeout(() => {
                setHasAnimatedApp(true);
            }, 2000);

            return () => {
                clearTimeout(appSpanTimeout);
                clearTimeout(appDevelopmentSpanTimeout);
                clearTimeout(paragraphTimeout);
                clearTimeout(animationCompleteTimeout);
            };
        }
    }, [atSection7, hasAnimatedApp]);

    // New useEffect for section 8 2D/3D animation

    useEffect(() => {
        if (atSection8 && !hasAnimated2D3D) {
            // First animation: "2D /" span slides up after 0.5s delay
            const twoDSpanTimeout = setTimeout(() => {
                setShow2DSpan(true);
            }, 500);

            // Second animation: "3D" span slides up after 1s delay (0.5s + 0.5s)
            const threeDSpanTimeout = setTimeout(() => {
                setShow3DSpan(true);
            }, 1000);

            // Third animation: paragraph slides up after 1.5s delay (1s + 0.5s)
            const paragraphTimeout = setTimeout(() => {
                setShow2D3DParagraph(true);
            }, 1500);

            // Mark as animated to prevent re-triggering
            const animationCompleteTimeout = setTimeout(() => {
                setHasAnimated2D3D(true);
            }, 2000);

            return () => {
                clearTimeout(twoDSpanTimeout);
                clearTimeout(threeDSpanTimeout);
                clearTimeout(paragraphTimeout);
                clearTimeout(animationCompleteTimeout);
            };
        }
    }, [atSection8, hasAnimated2D3D]);

    const CenterLinks = ({ currentSection }) => {
        const section5Links = [
            { href: 'branding.php', text: 'branding' },
            { href: 'logo_design.php', text: 'logo design' },
            { href: 'illustration.php', text: 'illustration' },
            { href: 'billboard.php', text: 'billboard' },
            { href: 'printing_stuff.php', text: 'printing stuff' },
            { href: 'brochure.php', text: 'brochure' }
        ];

        const section6Links = [
            { href: '#cms', text: 'CMS development' },
            { href: '#ecommerce', text: 'e-commerce development' },
            { href: '#custom-web', text: 'custom web application' }
        ];

        const section7Links = [
            { href: '#ecommerce', text: 'Progressive Web Apps (PWA)' },
            { href: '#custom-web', text: 'Mobile App' }
        ];

        const section8Links = [
            { href: '#2d-3d', text: '2D - 3D art' },
            { href: '#motion-gfx', text: 'motion gfx' },
            { href: '#concept-art', text: 'concept art' },
            { href: '#digital-art', text: 'digital art' },
            { href: '#game', text: 'game' },
            { href: '#explainer-video', text: 'explainer video' }
        ];

        let links = [];
        if (currentSection === 'section5') {
            links = section5Links;
        } else if (currentSection === 'section6') {
            links = section6Links;
        } else if (currentSection === 'section7') {
            links = section7Links;
        } else if (currentSection === 'section8') {
            links = section8Links;
        }

        const linkColor =
            currentSection === 'section6' || currentSection === 'section7'
                ? 'text-[#e3e3e2c2]'
                : currentSection === 'section8'
                    ? 'text-black'
                    : 'text-[#272827]';

        return (
            <div className={`w-auto px-[15px] ${currentSection !== 'section8' ? 'ml-[200px] mr-[-100px]' : ''}`}>
                <div className="flex w-full h-screen items-center justify-center">
                    <ul className="text-left">
                        {links.map((item, index) => (
                            <li key={index}>
                                <a
                                    href={item.href}
                                    className={`block ${linkColor} leading-[29px] relative pl-5 tracking-[4px] text-sm capitalize hover-dot-effect`}
                                >
                                    {item.text}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        );
    }

    return (

        <>

            {isMounted && (showRobot || showRobotInSection6) && (
                <>
                    {/* Desktop/LG and up: keep existing animated behavior */}

                    <div
                        className={`hidden lg:block absolute z-50 right-[5%] moveimgdown1
                 ${atSection5 ? 'robot-float-left' : ''}
    ${atSection7 ? 'robot-float-right-sec-7' : ''}
                            ${atSection3 && !atSection5 && !atSection7 ? 'robot-reset' : ''}
                            ${startAnimation || startSec6Animation || startSec7Animation ? 'top-[28%] transition-all duration-700' : 'top-[0%]'}
                            ${(startAnimation || startSec6Animation || startSec7Animation) ? 'opacity-100' : 'opacity-0 transition-opacity duration-500'}
                        `}
                    >
                        <img
                            src="/images/robotmen.png"
                            alt="Robot Men"
                            className={`
                                ${(atSection6 || atSection7) ? 'robot-shrink-sec-6' : ''}
                                ${startSec6Animation ? 'robot-float-right-sec-6' : ''}
                                ${startSec7Animation ? 'robot-float-right-sec-7' : ''}
                                ${(atSection5 && !atSection6 && !atSection7) ? 'robot-shrink' : ''}
                            `}
                        />
                    </div>

                    {/* Mobile/Tablet < 1024px: fixed, centered, no animation */}

                    <div className={`lg:hidden absolute z-[90] left-1/2 ${atSection8 || atSection7 || atSection6 ? 'hidden' : 'top-[15%]'} -translate-x-1/2 w-full pointer-events-none`}>
                        <img
                            src="/images/robotmen.png"
                            alt="Robot Men"
                            className="
    w-[20%] h-auto mx-auto pointer-events-auto 
    md:w-[30%] 
    max-[768px]:w-[50%] 
    max-[556px]:w-[40%]
    robimg
  "
                        />

                    </div>
                </>
            )}

            {/* Section 3 */}

            <div
                id="section3"
                ref={section3Ref}
                className="w-full h-screen bg-[url('/images/letsdrivebg.jpg')] bg-cover bg-bottom bg-no-repeat relative flex items-center justify-center snap-start"
            >

                <div className="relative ">
                    <div
                        className="absolute w-full h-[728px] bg-contain bg-no-repeat bg-center 
                        top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-0"
                        style={{ backgroundImage: "url(/images/assissination.png)" }}
                        aria-hidden="true"
                    ></div>

                    <div className="hidden lg:block w-full max-w-[1684px] mx-auto px-0 relative z-10">
                        <div className="flex flex-wrap mr-[100px]">
                            <div className="w-full md:w-5/12 px-[15px]">
                                <div className="w-full h-screen flex items-center justify-center">
                                    <div className="w-full">
                                        <span className={`block font-['Athene'] text-[90px] tracking-[-7px] leading-[120px] athene-gradient-text transition-all duration-700 ease-out transform ${showLetsDiveSpan ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
                                            letsDIVE
                                        </span>
                                        <span className="block font-['Athene'] text-[90px] tracking-[-7px] leading-[120px] athene-gradient-text !-ml-[62px] -mt-[34px]">
                                            {/* subtitle is empty */}
                                        </span>
                                        <p className={`text-left text-[#272827] text-sm font-medium mt-5 pl-0 leading-5 transition-all duration-700 ease-out transform ${showLetsDiveParagraph ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
                                            As a consultancy and creative agency specialized in design and cultural projects with a focus on crafts, heritage, and innovation.
                                        </p>
                                        <div className="clear-both"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Mobile version */}

                <div className="lg:hidden w-full max-w-[1684px] mx-auto px-0 relative z-10">
                    <div className="flex flex-wrap -mx-[15px]">
                        <div className="w-full px-[15px] relative h-screen">

                            <img
                                src="/images/assissination.png"
                                alt="Web Development"
                                className="absolute !top-[250px] w-[35%] left-1/2 transform -translate-x-1/2 -translate-y-[20%] z-0  max-w-[728px] h-auto object-contain"
                            />


                            <div className="hidden">
                                <img src="/images/movemen.png" alt="Glide Men" className="w-full h-auto" />
                            </div>

                            <div className={`absolute bottom-[100px] left-1/2 -translate-x-1/2 w-[85%] text-center z-[60] ${showLetsDiveParagraph ? 'opacity-100' : 'opacity-100'}`}>
                                <span className={`block font-['Athene'] text-[35px] leading-[68px] tracking-[-2px] bg-gradient-to-br from-[#757575] via-[#0e0e0e] to-[#232323] bg-clip-text text-transparent transition-all duration-700 ease-out transform ${showLetsDiveSpan ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
                                    letsDIVE
                                </span>
                                <p className={`mt-2  text-[#272827] text-sm font-medium leading-5 mx-[20px] transition-all duration-700 ease-out transform ${showLetsDiveParagraph ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
                                    As a consultancy and creative agency specialized in design and cultural projects with a focus on crafts, heritage, and innovation.
                                </p>
                            </div>

                        </div>
                    </div>
                </div>

            </div>

            {/* Section 5 */}

            <div>

                <div
                    id="section5"
                    ref={section5Ref}
                    className="w-full h-screen relative flex items-center justify-center snap-start overflow-hidden"
                >

                    <video
                        className="hidden lg:block absolute right-0 bottom-0 top-0 w-full h-full object-cover z-0"
                        loop
                        muted
                        autoPlay
                        playsInline
                    >
                        <source src="/videos/thunder.mp4" type="video/mp4" />
                        Your browser does not support HTML5 video.
                    </video>

                    <div className="relative">

                        <div
                            className="absolute w-full h-[728px] bg-contain bg-no-repeat bg-center 
                            top-1/2 left-[70%] transform -translate-x-1/2 -translate-y-1/2 z-0"
                            style={{ backgroundImage: "url(/images/mainafter.png)" }}
                            aria-hidden="true"
                        ></div>

                        <div className="hidden lg:block w-full max-w-[1684px] mx-auto px-0 relative z-10">
                            <div className="flex flex-wrap ">
                                <div className="w-full md:w-7/12 !-ml-[62px]  px-[15px]">
                                    <div className="w-full h-screen flex items-center justify-center">
                                        <div className="w-full">
                                            <span
                                                className={`
    relative 
    block 
    [font-family:'Athene'] 
    text-[70px] 
    leading-[110px] 
    top-[20px] 
    tracking-[-5px] 
    bg-[linear-gradient(135deg,_rgb(117,117,117)_18%,_rgb(14,14,14)_20%,_rgb(83,83,83)_30%,_rgb(159,159,159)_40%,_rgb(35,35,35)_42%)] 
    bg-clip-text 
    text-transparent
    left-[18%]
    transition-all duration-700 ease-out transform ${showGraphicsSpan ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}
  `}
                                            >
                                                graphics
                                            </span>

                                            <span className={`block font-['Athene'] text-[90px] athene-gradient-text -mt-[34px] transition-all duration-700 ease-out transform ${showDesigningSpan ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
                                                Designing
                                            </span>
                                            <p className={`text-left text-[#272827] text-sm font-medium mt-5 pl-0 leading-5 w-[90%] transition-all duration-700 ease-out transform ${showGraphicsParagraph ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
                                                Our graphic design services provide creative and impactful visual solutions to meet our clients branding and communication needs.
                                            </p>

                                            <div className="clear-both"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>

                    <div className="hidden lg:block">
                        <CenterLinks currentSection={currentSection} />
                    </div>


                    {/* Mobile version */}

                    <div className="lg:hidden w-full max-w-[1684px] mx-auto px-0 relative z-10">
                        <div className="flex flex-wrap -mx-[15px]">
                            <div className="w-full px-[15px] relative h-screen">

                                <img
                                    src="/images/assissination.png"
                                    alt="Web Development"
                                    className="absolute !top-[250px] w-[35%] left-1/2 transform -translate-x-1/2 -translate-y-[20%] z-0  max-w-[728px] h-auto object-contain"
                                />

                                <div className="hidden"><img src="/images/movemen.png" alt="Glide Men" className="w-full h-auto" /></div>

                                <div className="absolute bottom-[100px] left-1/2 -translate-x-1/2 w-[85%] text-center flex items-center justify-center flex-col">
                                    <span className={`block [font-family:'Athene'] text-[35px] leading-[35px] tracking-[-2px] text-[#272827]  transition-all duration-700 ease-out transform  ${showGraphicsSpan ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>graphics</span>
                                    <span className={`block [font-family:'Athene'] text-[40px] leading-[64px] tracking-[-3px]  transition-all duration-700 ease-out transform athene-gradient-text -mt-2  ${showDesigningSpan ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>Designing</span>
                                    <p className={`mt-2 w-[85%]  mx-[20px] text-[#272827] transition-all duration-700 ease-out text-sm font-medium leading-5 ${showGraphicsParagraph ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>Our graphic design services provide creative and impactful visual solutions to meet our clients branding and communication needs.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>


            </div>

            {/* section 6  */}

            <div>

                <div
                    id="section6"
                    ref={section6Ref}
                    className="w-full h-screen relative flex items-center justify-center snap-start overflow-hidden bg-[#272827]"
                >
                    <div
                        className="absolute inset-0 flex items-center justify-center z-0 pointer-events-none"
                    >
                        <span
                            className="text-[#242424] !text-[500px] tracking-[10px] max-[768px]:!text-[120px] 
    max-[768px]:top-[20%] 
    max-[768px]:absolute"
                            style={{
                                fontFamily: 'Athene',
                                letterSpacing: '10px',
                            }}
                        >
                            Web
                        </span>
                    </div>
                    <div className="relative">

                        <div
                            className="absolute w-full h-[728px]  bg-no-repeat bg-center 
                            top-1/2 left-[70%] transform -translate-x-1/2 -translate-y-1/2 z-0"
                            style={{ backgroundImage: "url(/images/web-dev.png)" }}
                            aria-hidden="true"
                        ></div>

                        <div className="hidden lg:block w-full max-w-[1684px] mx-auto px-0 relative z-10">
                            <div className="flex flex-wrap ">
                                <div className="w-full md:w-7/12 !-ml-[62px] mr-[150px] mt-[-100px] px-[15px]">
                                    <div className="w-full h-screen flex items-center justify-center">
                                        <div className="w-full flex flex-col items-end">
                                            <span
                                                className={`
    relative 
    block 
    [font-family:'Athene'] 
    text-[70px] 
    leading-[110px] 
    top-[35px] 
    tracking-[-6px] 
    left-[-68%]
    text-[#e3e3e2]
    transition-all duration-700 ease-out transform ${showWebSpan ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}
  `}
                                            >
                                                web
                                            </span>

                                            <span className={`block !font-['Athene'] tracking-[-6px] text-[95px] text-[#e3e3e2] -mt-[34px] transition-all duration-700 ease-out transform ${showDevelopmentSpan ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
                                                Development
                                            </span>
                                            <p className={`text-right text-[#e3e3e2c2]  items-end text-sm font-medium mt-5 pl-0 leading-5 w-[70%] transition-all duration-700 ease-out transform ${showWebParagraph ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
                                                Our web development services provide innovative and user-friendly website solutions to help our clients achieve their digital goals.
                                            </p>

                                            <div className="clear-both"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>

                    <div className="hidden lg:block">
                        <CenterLinks currentSection={currentSection} />
                    </div>

                </div>

                {/* Mobile version */}

                <div className="lg:hidden w-full max-w-[1684px] mx-auto px-0 relative z-10">
                    <div className="flex flex-wrap -mx-[15px]">
                        <div className="w-full px-[15px] relative">
                            <div className="hidden"><img src="/images/movemen.png" alt="Glide Men" className="w-full h-auto" /></div>
                            <div className="absolute bottom-[100px] left-1/2 -translate-x-1/2 w-[85%] text-center">
                                <img
                                    src="/images/web-dev.png"
                                    alt="Web Development"
                                    className="absolute !top-[-250px] w-[45%] left-1/2 transform -translate-x-1/2 -translate-y-[20%] z-0  max-w-[728px] h-auto object-contain"
                                />

                                <span className={`block [font-family:'Athene'] text-[35px] leading-[56px] tracking-[-2px] text-[#e3e3e2] transition-all duration-700 ease-out transform  ${showWebSpan ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>web</span>
                                <span className={`block [font-family:'Athene'] text-[40px] leading-[64px] tracking-[-3px] text-[#e3e3e2] -mt-2 transition-all duration-700 ease-out transform  ${showDevelopmentSpan ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>Development</span>
                                <p className={`mt-2 text-[#e3e3e2c2] mx-[20px] text-sm font-medium leading-5 transition-all duration-700 ease-out transform  ${showWebParagraph ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>Our web development services provide innovative and user-friendly website solutions to help our clients achieve their digital goals.</p>
                            </div>
                        </div>
                    </div>
                </div>

            </div>

            {/* section 7 */}

            <div>

                <div
                    id="section7"
                    ref={section7Ref}
                    className="w-full h-screen relative flex items-center justify-center snap-start overflow-hidden bg-[#272827]"
                >
                    <div
                        className="absolute inset-0 flex items-center justify-center z-0 pointer-events-none"
                    >
                        <span
                            className="text-[#242424] !text-[500px] tracking-[10px] max-[768px]:!text-[120px] 
    max-[768px]:top-[20%] 
    max-[768px]:absolute"
                            style={{
                                fontFamily: 'Athene',
                                letterSpacing: '10px',
                            }}
                        >
                            ios
                        </span>
                    </div>

                    <div className="relative">

                        <div
                            className="absolute w-full h-[728px]  bg-no-repeat bg-center 
                            top-1/2 left-[70%] bg-contain transform -translate-x-1/2 -translate-y-1/2 z-0"
                            style={{ backgroundImage: "url(/images/app-deve.png)" }}
                            aria-hidden="true"
                        ></div>

                        <div className="hidden lg:block w-full max-w-[1684px] mx-auto px-0 relative z-10">
                            <div className="flex flex-wrap ">
                                <div className="w-full md:w-7/12  mt-[-100px] px-[15px]">
                                    <div className="w-full h-screen flex items-center justify-center">
                                        <div className="w-full flex flex-col items-end">
                                            <span
                                                className={`
    relative 
    block 
    [font-family:'Athene'] 
    text-[70px] 
    leading-[110px] 
    top-[33px] 
    tracking-[-2px] 
    left-[-60%]
    text-[#e3e3e2]
    transition-all duration-700 ease-out transform ${showAppSpan ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}
  `}
                                            >
                                                app
                                            </span>

                                            <span className={`block !font-['Athene'] tracking-[-6px] text-[95px] text-[#e3e3e2] -mt-[34px] transition-all duration-700 ease-out transform ${showAppDevelopmentSpan ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
                                                Development
                                            </span>
                                            <p className={`text-right text-[#e3e3e2c2] items-end text-sm font-medium mt-5 pl-0 leading-5 w-[60%] transition-all duration-700 ease-out transform ${showAppParagraph ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
                                                Provide innovative and user-friendly app solutions for iOS and Android platforms, helping our clients reach their target audience and achieve their digital goals.
                                            </p>

                                            <div className="clear-both"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>

                    <div className="hidden lg:block">
                        <CenterLinks currentSection={currentSection} />
                    </div>

                </div>

                {/* Mobile version */}

                <div className="lg:hidden w-full max-w-[1684px] mx-auto px-0 relative z-10">
                    <div className="flex flex-wrap -mx-[15px]">
                        <div className="w-full px-[15px] relative">
                            <div className="hidden"><img src="/images/movemen.png" alt="Glide Men" className="w-full h-auto" /></div>
                            <div className="absolute bottom-[100px] left-1/2 -translate-x-1/2 w-[85%] text-center">
                                <img
                                    src="/images/app-deve.png"
                                    alt="Web Development"
                                    className="absolute !top-[-250px] w-[45%] left-1/2 transform -translate-x-1/2 -translate-y-[20%] z-0  max-w-[728px] h-auto object-contain"
                                />
                                <span className={`block [font-family:'Athene'] text-[35px] leading-[56px] tracking-[-2px] text-[#e3e3e2] transition-all duration-700 ease-out transform  ${showAppSpan ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>app</span>
                                <span className={`block [font-family:'Athene'] text-[40px] leading-[64px] tracking-[-3px] text-[#e3e3e2] -mt-2 transition-all duration-700 ease-out transform  ${showAppDevelopmentSpan ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>Development</span>
                                <p className={`mt-2 text-[#e3e3e2c2] mx-[20px] text-sm font-medium leading-5 transition-all duration-700 ease-out transform  ${showAppParagraph ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>Provide innovative and user-friendly app solutions for iOS and Android platforms, helping our clients reach their target audience and achieve their digital goals.</p>
                            </div>
                        </div>
                    </div>
                </div>

            </div>

            {/* section 8  */}

            <div>

                <div
                    id="section8"
                    ref={section8Ref}
                    className="w-full h-screen relative flex items-center justify-center snap-start overflow-hidden bg-[url('/images/section-8.jpg')] bg-cover bg-[center_top] bg-no-repeat"

                >

                    <div className="absolute inset-0 flex items-center justify-center z-50 pointer-events-none">
                        {/* Add your animated image here */}
                        <img
                            src="/images/moveVectr.png"
                            alt="Animated content"
                            className="!w-[25%] h-auto animate-[upNdown_3s_ease-in-out_infinite] z-50 max-[768px]:!w-[50%] max-[768px]:!absolute max-[768px]:top-[20%]"

                            style={{
                                animation: 'upNdown 3s ease-in-out infinite'
                            }}
                        />
                    </div>

                    <div className="relative ml-[-250px] mt-[-50px]">

                        <div
                            className="absolute w-full h-[728px]  bg-no-repeat bg-center 
                            top-1/2 left-[70%] bg-contain transform -translate-x-1/2 -translate-y-1/2 z-0"
                            style={{ backgroundImage: "url(/images/sec-8-ass.png)" }}
                            aria-hidden="true"
                        ></div>

                        <div className="hidden lg:block w-full max-w-[1684px] mx-auto px-0 relative z-10">
                            <div className="flex flex-wrap ">
                                <div className="w-full md:w-7/12   mt-[-10px] px-[15px]">
                                    <div className="w-full h-screen flex items-center justify-center">
                                        <div className="w-full flex flex-col items-end">


                                            <div
                                                className="mt-[60px] flex items-center"
                                                style={{ transform: 'translate(0px, 0px)' }}
                                            >
                                                <small
                                                    className={`block font-['Athene'] text-[90px] leading-[130px] tracking-[-3px] text-transparent bg-clip-text transition-all duration-700 ease-out transform ${show2DSpan ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
                                                    style={{
                                                        backgroundImage:
                                                            'linear-gradient(35deg, rgb(107 107 107) 18%, rgb(73 73 73) 20%, rgb(77 77 77) 30%, rgb(121 121 121) 50%, rgb(91 91 91) 0%)',
                                                        WebkitBackgroundClip: 'text',
                                                        WebkitTextFillColor: 'transparent',
                                                    }}
                                                >
                                                    2D /
                                                </small>
                                                <span
                                                    className={`block font-['Athene'] text-[160px] leading-[190px] tracking-[-5px] text-transparent bg-clip-text transition-all duration-700 ease-out transform ${show3DSpan ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
                                                    style={{
                                                        backgroundImage:
                                                            'linear-gradient(80deg, rgb(49 49 49) 18%, rgb(59 59 59) 20%, rgb(131 131 131) 30%, rgb(89 89 89) 50%, rgb(57 57 57) 0%)',
                                                        WebkitBackgroundClip: 'text',
                                                        WebkitTextFillColor: 'transparent',
                                                    }}
                                                >
                                                    3D
                                                </span>
                                            </div>


                                            <p className={`text-[#000000] text-sm font-medium mt-5  pl-0 leading-5 w-[60%] transition-all duration-700 ease-out transform ${show2D3DParagraph ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
                                                Provide high-quality and visually appealing designs an animations, helping our clients bring their creative visions to life in various industries including gaming, entertainment, and architecture.

                                            </p>

                                            <div className="clear-both"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>

                    <div className="hidden lg:block">
                        <CenterLinks currentSection={currentSection} />
                    </div>

                </div>

                {/* Mobile version */}

                <div className="lg:hidden w-full max-w-[1684px] mx-auto px-0 relative z-10">
                    <div className="flex flex-wrap -mx-[15px]">
                        <div className="w-full px-[15px] relative">
                            <div className="hidden"><img src="/images/movemen.png" alt="Glide Men" className="w-full h-auto" /></div>
                            <div className="absolute bottom-[100px] left-1/2 -translate-x-1/2 w-[95%] flex items-center justify-center flex-col text-center">
                                <div className="mt-2 flex items-center justify-center gap-2">
                                    <small className={`block [font-family:'Athene'] text-[35px] leading-[56px] tracking-[-2px] text-[#000] transition-all duration-700 ease-out transform  ${show2DSpan ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>2D /</small>
                                    <span className={`block [font-family:'Athene'] text-[35px] leading-[72px] tracking-[-3px] text-[#000] transition-all duration-700 ease-out transform  ${show3DSpan ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>3D</span>
                                </div>
                                <p className={`mt-2 w-[85%] mx-[20px] text-[#000000] text-sm font-medium leading-5 transition-all duration-700 ease-out transform  ${show2D3DParagraph ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>Provide high-quality and visually appealing designs an animations, helping our clients bring their creative visions to life in various industries including gaming, entertainment, and architecture.</p>
                            </div>
                        </div>
                    </div>
                </div>

            </div>


        </>

    );

};

export default LetsDiveSection;