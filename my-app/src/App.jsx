import CursorTrail from "./components/CursorTrail";
import Navbar from "./components/Navbar";
import './index.css';
import HeroSection from "./components/HeroSection";
import SectionOne from "./components/SectionOne";
import InfoSection from "./components/InfoSection";
import LetsDiveSection from "./components/LetsDiveSection";
import TestimonialsSlider from "./components/TestimonialsSlider";
import { useEffect, useRef } from "react";

function App() {
  const scrollContainerRef = useRef(null);
  const isScrolling = useRef(false);
  const currentSectionIndex = useRef(0);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const sections = Array.from(container.children);
    const totalSections = sections.length;

    // Function to smoothly scroll to a specific section
    const smoothScrollToSection = (targetIndex) => {
      if (isScrolling.current) return;
      
      isScrolling.current = true;
      const targetSection = sections[targetIndex];
      const targetScrollTop = targetSection.offsetTop;
      const startScrollTop = container.scrollTop;
      const distance = targetScrollTop - startScrollTop;
      const duration = 700; // 0.7 seconds
      const startTime = performance.now();

      // Smooth easing function
      const easeInOutCubic = (t) => {
        return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      };

      const animateScroll = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easedProgress = easeInOutCubic(progress);
        
        // Update scroll position smoothly
        container.scrollTop = startScrollTop + (distance * easedProgress);

        if (progress < 1) {
          requestAnimationFrame(animateScroll);
        } else {
          // Ensure we end up exactly at the target position
          container.scrollTop = targetScrollTop;
          isScrolling.current = false;
          currentSectionIndex.current = targetIndex;
        }
      };

      requestAnimationFrame(animateScroll);
    };

    // Handle wheel events for smooth scrolling
    const handleWheel = (e) => {
      e.preventDefault();
      
      if (isScrolling.current) return;

      const direction = e.deltaY > 0 ? 1 : -1;
      const nextIndex = Math.max(0, Math.min(totalSections - 1, currentSectionIndex.current + direction));
      
      if (nextIndex !== currentSectionIndex.current) {
        smoothScrollToSection(nextIndex);
      }
    };

    // Handle keyboard events
    const handleKeydown = (e) => {
      if (isScrolling.current) return;

      let nextIndex = currentSectionIndex.current;
      
      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        nextIndex = Math.min(totalSections - 1, currentSectionIndex.current + 1);
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        nextIndex = Math.max(0, currentSectionIndex.current - 1);
      } else if (e.key === 'Home') {
        nextIndex = 0;
      } else if (e.key === 'End') {
        nextIndex = totalSections - 1;
      }

      if (nextIndex !== currentSectionIndex.current) {
        smoothScrollToSection(nextIndex);
      }
    };

    // Handle touch events for mobile
    let touchStartY = 0;
    let touchEndY = 0;

    const handleTouchStart = (e) => {
      touchStartY = e.touches[0].clientY;
    };

    const handleTouchEnd = (e) => {
      if (isScrolling.current) return;
      
      touchEndY = e.changedTouches[0].clientY;
      const diff = touchStartY - touchEndY;
      const threshold = 50; // Minimum swipe distance

      if (Math.abs(diff) > threshold) {
        const direction = diff > 0 ? 1 : -1;
        const nextIndex = Math.max(0, Math.min(totalSections - 1, currentSectionIndex.current + direction));
        
        if (nextIndex !== currentSectionIndex.current) {
          smoothScrollToSection(nextIndex);
        }
      }
    };

    // Add event listeners
    container.addEventListener('wheel', handleWheel, { passive: false });
    document.addEventListener('keydown', handleKeydown);
    container.addEventListener('touchstart', handleTouchStart, { passive: true });
    container.addEventListener('touchend', handleTouchEnd, { passive: true });

    // Cleanup function
    return () => {
      container.removeEventListener('wheel', handleWheel);
      document.removeEventListener('keydown', handleKeydown);
      container.removeEventListener('touchstart', handleTouchStart);
      container.removeEventListener('touchend', handleTouchEnd);
    };
  }, []);

  return (
    <>
      <CursorTrail />
      <Navbar />

      <div 
        ref={scrollContainerRef}
        className="h-screen overflow-y-scroll snap-y snap-mandatory smooth-scroll-container"
        style={{ 
          scrollBehavior: 'auto',
          scrollSnapType: 'none' // Disable CSS snap to use our custom implementation
        }}
      >
        <HeroSection />
        <SectionOne />
        <InfoSection />
        <LetsDiveSection />
        <TestimonialsSlider />
      </div>
    </>
  );
}

export default App;
