import { useEffect, useRef, useState } from 'react';

export default function DropCursor() {
  const dropRef = useRef(null);
  const trailRef = useRef(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    // Only enable on desktop devices with a fine pointer and no reduced-motion preference
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);

    let mouseX = -100;
    let mouseY = -100;
    let dropX = -100;
    let dropY = -100;
    let trailX = -100;
    let trailY = -100;
    let isHovering = false;
    let isPressed = false;
    let isVisible = false;
    let rafId = null;

    const updateTransform = () => {
      const dx = mouseX - dropX;
      const dy = mouseY - dropY;

      dropX += dx * 0.28;
      dropY += dy * 0.28;

      trailX += (mouseX - trailX) * 0.14;
      trailY += (mouseY - trailY) * 0.14;

      const scale = isPressed ? 0.8 : isHovering ? 1.35 : 1;
      const speed = Math.min(Math.hypot(dx, dy) * 0.015, 0.35);
      const opacity = isVisible ? 1 : 0;

      if (dropRef.current) {
        dropRef.current.style.transform = `translate3d(${dropX}px, ${dropY}px, 0) translate(-50%, -50%) scale(${scale + speed * 0.3}, ${scale - speed * 0.15})`;
        dropRef.current.style.opacity = String(opacity);
      }

      if (trailRef.current) {
        trailRef.current.style.transform = `translate3d(${trailX}px, ${trailY}px, 0) translate(-50%, -50%) scale(${isHovering ? 1.5 : 1})`;
        trailRef.current.style.opacity = String(isVisible ? 0.45 : 0);
      }

      rafId = window.requestAnimationFrame(updateTransform);
    };

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!isVisible) {
        dropX = mouseX;
        dropY = mouseY;
        trailX = mouseX;
        trailY = mouseY;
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
      {/* Soft trailing droplet aura */}
      <div
        ref={trailRef}
        className="fixed left-0 top-0 h-7 w-7 rounded-full opacity-0 transition-opacity duration-300 will-change-transform"
        style={{
          background:
            'radial-gradient(circle, rgba(45,212,191,0.35) 0%, rgba(99,102,241,0.18) 55%, rgba(139,92,246,0) 75%)',
          filter: 'blur(3px)',
        }}
      />

      {/* Main small glossy water drop */}
      <div
        ref={dropRef}
        className="fixed left-0 top-0 h-4 w-4 opacity-0 transition-opacity duration-200 will-change-transform"
      >
        <div
          className="h-full w-full -rotate-45 rounded-bl-full rounded-br-full rounded-tl-full shadow-[0_0_12px_rgba(45,212,191,0.75)]"
          style={{
            background:
              'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.92) 0%, rgba(45,212,191,0.95) 38%, rgba(99,102,241,0.9) 100%)',
          }}
        />
      </div>
    </div>
  );
}
