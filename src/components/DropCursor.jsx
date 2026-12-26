import { useEffect, useRef, useState } from 'react';

export default function DropCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    // Only enable on desktop devices with a fine pointer and no reduced-motion preference
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);
    document.documentElement.classList.add('custom-cursor-active');

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let isHovering = false;
    let isPressed = false;
    let isVisible = false;
    let rafId = null;

    const updateTransform = () => {
      ringX += (mouseX - ringX) * 0.2;
      ringY += (mouseY - ringY) * 0.2;

      const dotScale = isPressed ? 0.7 : isHovering ? 1.4 : 1;
      const ringScale = isPressed ? 0.85 : isHovering ? 1.65 : 1;
      const opacity = isVisible ? 1 : 0;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%) scale(${dotScale})`;
        dotRef.current.style.opacity = String(opacity);
      }

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${ringScale})`;
        ringRef.current.style.opacity = String(isVisible ? (isHovering ? 0.9 : 0.5) : 0);
      }

      rafId = window.requestAnimationFrame(updateTransform);
    };

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!isVisible) {
        ringX = mouseX;
        ringY = mouseY;
        isVisible = true;
      }

      const target = e.target;
      isHovering = Boolean(
        target &&
          target.closest('a, button, input, textarea, select, [role="button"], label')
      );
    };

    const onMouseDown = () => {
      isPressed = true;
    };

    const onMouseUp = () => {
      isPressed = false;
    };

    const onMouseLeave = () => {
      isVisible = false;
    };

    const onMouseEnter = () => {
      isVisible = true;
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    rafId = window.requestAnimationFrame(updateTransform);

    return () => {
      document.documentElement.classList.remove('custom-cursor-active');
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden print:hidden"
      aria-hidden="true"
    >
      {/* Subtle outer trailing ring */}
      <div
        ref={ringRef}
        className="fixed left-0 top-0 h-7 w-7 rounded-full border border-[#FB923C]/70 opacity-0 transition-opacity duration-200 will-change-transform"
      />

      {/* Crisp small dot cursor */}
      <div
        ref={dotRef}
        className="fixed left-0 top-0 h-2.5 w-2.5 rounded-full bg-[#FB923C] opacity-0 shadow-[0_0_10px_rgba(251,146,60,0.9)] transition-opacity duration-150 will-change-transform"
      />
    </div>
  );
}
