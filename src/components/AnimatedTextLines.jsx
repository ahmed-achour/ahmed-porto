import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";
import gsap from "gsap";
gsap.registerPlugin(ScrollTrigger);

export const AnimatedTextLines = ({ text, className }) => {
  const containerRef = useRef(null);
  const lineRefs = useRef([]);
  const lines = text.split("\n").filter((line) => line.trim() !== "");

  useGSAP(() => {
    // Initialize the array if empty
    if (lineRefs.current.length === 0) return;
    
    // Set initial state
    gsap.set(lineRefs.current, {
      y: 100,
      opacity: 0
    });

    // Animation
    gsap.to(lineRefs.current, {
      y: 0,
      opacity: 1,
      duration: 1,
      stagger: 0.3,
      ease: "back.out",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 80%", // when top of trigger hits 80% of viewport
        toggleActions: "play none none none" // play on enter, nothing on leave/enterBack/leaveBack
      }
    });
  }, { scope: containerRef }); // scope ensures proper cleanup

  return (
    <div ref={containerRef} className={className}>
      {lines.map((line, index) => (
        <span
          key={index}
          ref={(el) => (lineRefs.current[index] = el)}
          className="block leading-relaxed tracking-wide text-pretty"
        >
          {line}
        </span>
      ))}
    </div>
  );
};