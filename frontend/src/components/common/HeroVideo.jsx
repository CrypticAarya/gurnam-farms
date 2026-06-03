import { useEffect, useRef } from 'react';

const HeroVideo = ({ src = '/hero-drone.mp4', poster = '/hero-poster.jpg', className = '' }) => {
  const videoRef = useRef(null);
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    // Lazy-load via IntersectionObserver
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          if (!v.src) {
            v.src = src;
            v.load();
          }
          v.play().catch(() => {});
        } else {
          // pause when out of view to save resources
          try { v.pause(); } catch (e) {}
        }
      });
    }, { rootMargin: '200px' });

    obs.observe(v);
    return () => obs.disconnect();
  }, [src]);

  return (
    <div className={`hero-video ${className}`} aria-hidden>
      <video
        ref={videoRef}
        poster={poster}
        preload="none"
        muted
        loop
        playsInline
        className="pointer-events-none"
      />
      <div className="hero-overlay-gradient" />
    </div>
  );
};

export default HeroVideo;
