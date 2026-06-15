import { useEffect, useRef } from "react";

export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Check if device supports fine point input (has mouse)
    const mediaQuery = window.matchMedia("(pointer: fine)");
    if (!mediaQuery.matches) {
      return;
    }

    // Set cursor active class on body to conceal standard cursor
    document.body.classList.add("custom-cursor-active");

    let mX = 0;
    let mY = 0;
    let rX = 0;
    let rY = 0;
    let isClicking = false;

    const handleMouseMove = (e: MouseEvent) => {
      mX = e.clientX;
      mY = e.clientY;
      
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mX}px, ${mY}px, 0)`;
      }
    };

    const handleMouseDown = () => {
      isClicking = true;
      if (ringRef.current) {
        ringRef.current.classList.add("cursor-clicking");
      }
    };

    const handleMouseUp = () => {
      isClicking = false;
      if (ringRef.current) {
        ringRef.current.classList.remove("cursor-clicking");
      }
    };

    const updateRing = () => {
      // Linear interpolation (lerp) for smooth trailing ring
      rX += (mX - rX) * 0.15;
      rY += (mY - rY) * 0.15;
      
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rX}px, ${rY}px, 0)`;
      }
      requestAnimationFrame(updateRing);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    const animFrame = requestAnimationFrame(updateRing);

    // Dynamic hover attach to links, buttons and other components
    const handleMouseEnter = () => {
      if (ringRef.current) ringRef.current.classList.add("cursor-hover");
    };
    const handleMouseLeave = () => {
      if (ringRef.current) ringRef.current.classList.remove("cursor-hover");
    };

    const attachHoverHandlers = () => {
      const elements = document.querySelectorAll(
        "a, button, [role='button'], input, select, textarea, .interactive-item, .competitor-card"
      );
      elements.forEach((el) => {
        // Prevent duplicate attachments by tagging
        if (el.getAttribute("data-cursor-attached") !== "true") {
          el.setAttribute("data-cursor-attached", "true");
          el.addEventListener("mouseenter", handleMouseEnter);
          el.addEventListener("mouseleave", handleMouseLeave);
        }
      });
    };

    attachHoverHandlers();
    
    // Check for newly added items dynamically using MutationObserver
    const observer = new MutationObserver(attachHoverHandlers);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      cancelAnimationFrame(animFrame);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      {/* 8px Golden Solid Dot */}
      <div
        ref={dotRef}
        id="cursor-dot"
        className="pointer-events-none fixed top-0 left-0 z-50 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-gold transition-transform duration-75 mix-blend-screen hidden pointer-fine:block"
        style={{ willChange: "transform" }}
      />
      {/* 48px Golden Trailing Ring with mix-blend-mode: difference */}
      <div
        ref={ringRef}
        id="cursor-ring"
        className="pointer-events-none fixed top-0 left-0 z-50 h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand-gold mix-blend-difference transition-all duration-300 ease-out hidden pointer-fine:block"
        style={{
          willChange: "transform",
          transitionProperty: "width, height, background-color, border-color, opacity"
        }}
      />
      <style>{`
        @media (pointer: fine) {
          .pointer-fine\\:block {
            display: block !important;
          }
        }
        /* Dynamic Cursor style variants */
        .cursor-hover {
          width: 56px !important;
          height: 56px !important;
          border-color: rgba(184, 152, 90, 0.8) !important;
          background-color: rgba(184, 152, 90, 0.2) !important;
        }
        .cursor-clicking {
          transform: scale(0.85) !important;
          background-color: rgba(184, 152, 90, 0.4) !important;
          border-color: #D4B47A !important;
        }
      `}</style>
    </>
  );
}
