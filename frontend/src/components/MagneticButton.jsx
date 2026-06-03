import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const MagneticButton = ({
  children,
  className = '',
  to,
  bgClass = 'bg-[var(--color-forest)]',
  textClass = 'text-[var(--color-cream)]',
  hoverClass = 'hover:scale-105 hover:bg-[var(--color-warm-gold)] hover:text-[var(--color-forest)]',
  pxClass = 'px-10',
  pyClass = 'py-5',
  textSz = 'text-lg',
}) => {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    setPosition({ x: middleX * 0.2, y: middleY * 0.2 });
  };

  const reset = () => {
    setPosition({ x: 0, y: 0 });
  };

  const { x, y } = position;

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ x, y }}
      transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.1 }}
      className="inline-block"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <Link
        to={to}
        className={`relative inline-flex items-center justify-center ${pxClass} ${pyClass} ${textSz} font-bold tracking-wide rounded-full transition-all duration-500 shadow-[0_18px_50px_rgba(17,24,39,0.12)] overflow-hidden group ${bgClass} ${textClass} ${className} ${hoverClass}`}
      >
        <span className="relative z-10 flex items-center">{children}</span>
      </Link>
    </motion.div>
  );
};

export default MagneticButton;
