import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Sprout, UserPlus, LogIn, LayoutDashboard } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

const Navbar = () => {
  const { isAuthenticated, isAdmin, isCustomer } = useAuth();
  const location = useLocation();
  const isHome = location.pathname === '/';
  const [isScrolled, setIsScrolled] = useState(false);

  const dashboardPath = isAdmin ? '/admin' : isCustomer ? '/dashboard' : '/login';

  useEffect(() => {
    const handleScrollListener = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScrollListener);
    return () => window.removeEventListener('scroll', handleScrollListener);
  }, []);

  const handleScroll = (id) => {
    if (isHome) {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.href = `/#${id}`;
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-[var(--color-cream)]/90 backdrop-blur-md border-b border-[var(--color-forest)]/5 py-4 shadow-sm'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="flex items-center space-x-2 text-[var(--color-forest)] hover:opacity-90 transition-opacity">
          <Sprout className="h-7 w-7 text-[var(--color-forest)]" />
          <span className="font-extrabold text-2xl tracking-tight font-sans">Gurnam Farms™</span>
        </Link>

        <div className="hidden md:flex items-center bg-[var(--color-cream)]/90 backdrop-blur-md px-6 py-2 rounded-full border border-white/40 shadow-[0_8px_30px_rgb(0,0,0,0.06)] gap-6">
            <Link
              to="/"
              className="text-[var(--color-deep-charcoal)]/80 hover:text-[var(--color-deep-charcoal)] text-sm font-semibold tracking-wide transition-colors"
            >
            Home
          </Link>
          <button
            type="button"
            onClick={() => handleScroll('story')}
              className="text-[var(--color-deep-charcoal)]/80 hover:text-[var(--color-deep-charcoal)] text-sm font-semibold tracking-wide cursor-pointer bg-transparent border-none transition-colors"
          >
            Our Story
          </button>
          <button
            type="button"
            onClick={() => handleScroll('collections')}
              className="text-[var(--color-deep-charcoal)]/80 hover:text-[var(--color-deep-charcoal)] text-sm font-semibold tracking-wide cursor-pointer bg-transparent border-none transition-colors"
          >
            Collections
          </button>
          <Link
            to={isAuthenticated && isCustomer ? '/join' : '/signup'}
            className="bg-[var(--color-forest)] text-[var(--color-cream)] px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-[var(--color-warm-gold)] hover:text-[var(--color-forest)] transition-all duration-300"
          >
            Reserve Box
          </Link>
        </div>

        <div className="flex items-center space-x-4 sm:space-x-6">
          {!isAuthenticated && (
            <Link
              to="/signup"
                className="hidden sm:flex items-center space-x-1.5 text-[var(--color-deep-charcoal)] hover:text-[var(--color-forest)] text-sm font-semibold transition-colors"
            >
              <UserPlus className="w-4 h-4" />
              <span>Sign Up</span>
            </Link>
          )}
          <Link
            to={dashboardPath}
            className="flex items-center space-x-1.5 text-[var(--color-deep-charcoal)] hover:text-[var(--color-forest)] text-sm font-semibold transition-colors border border-[var(--color-forest)]/10 bg-white/40 backdrop-blur-md px-4 py-2 rounded-full shadow-sm"
          >
            {isAuthenticated ? (
              <LayoutDashboard className="w-4 h-4" />
            ) : (
              <LogIn className="w-4 h-4" />
            )}
            <span>{isAuthenticated ? 'Dashboard' : 'Login'}</span>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
