import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Leaf, MapPin, Mail, Phone, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../hooks/useAuth';

const Footer = () => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const navigate = useNavigate();
  const { isAuthenticated, isCustomer } = useAuth();

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) {
      toast.error('Please enter your email.');
      return;
    }
    toast.success('Create an account or sign in to join the waitlist.');
    if (isAuthenticated && isCustomer) {
      navigate('/join');
    } else {
      navigate('/signup');
    }
  };

  return (
    <footer className="bg-[var(--color-deep-charcoal)] text-[var(--color-cream)] pt-24 pb-12 border-t border-[var(--color-forest)]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 mb-20">
          
          {/* Brand & About */}
          <div className="lg:col-span-4">
            <Link to="/" className="flex items-center mb-8 group">
                <div className="w-12 h-12 bg-[var(--color-forest)] rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
                  <Leaf className="w-6 h-6 text-[var(--color-warm-gold)]" />
              </div>
                <span className="font-extrabold text-2xl tracking-tight text-[var(--color-cream)]">Gurnam Farms™</span>
            </Link>
            <p className="text-[var(--color-cream)]/70 font-light leading-relaxed mb-8 pr-4">
              A family-led farm dedicated to growing seasonal produce with care, sustainability, and a commitment to delivering freshness directly to local homes.
            </p>
            <div className="flex space-x-4">
              {['instagram', 'facebook', 'twitter'].map((platform, idx) => (
                <a key={idx} href="#" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center hover:bg-[var(--color-warm-gold)] hover:text-[var(--color-forest)] transition-colors border border-white/10 text-[var(--color-cream)]/80 capitalize text-xs font-bold">
                  {platform.substring(0, 2)}
                </a>
              ))}
            </div>
          </div>

          {/* Links & Contact */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-bold uppercase tracking-widest text-[var(--color-warm-gold)] mb-6">Service Areas</h4>
            <ul className="space-y-4 text-[#FDFBF7]/70 font-light">
              {['Patiala', 'Rajpura', 'Nabha', 'Samana', 'Sanaur'].map(area => (
                <li key={area} className="flex items-center">
                  <MapPin className="w-4 h-4 mr-2 text-[var(--color-warm-gold)] opacity-90" />
                  {area}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-sm font-bold uppercase tracking-widest text-[var(--color-warm-gold)] mb-6">Contact Us</h4>
            <ul className="space-y-6 text-[#FDFBF7]/70 font-light">
              <li className="flex items-start hover:text-white transition-colors cursor-pointer group">
                <Mail className="w-5 h-5 mr-4 text-[var(--color-warm-gold)] mt-1 group-hover:scale-110 transition-transform" />
                <div>
                  <p className="font-bold text-[var(--color-cream)] mb-1">Email</p>
                  hello@gurnamfarms.com
                </div>
              </li>
              <li className="flex items-start hover:text-white transition-colors cursor-pointer group">
                <Phone className="w-5 h-5 mr-4 text-[#C5A059] mt-1 group-hover:scale-110 transition-transform" />
                <div>
                  <p className="font-bold text-[#FDFBF7] mb-1">Phone</p>
                  +91-98765-43210
                </div>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-bold uppercase tracking-widest text-[var(--color-warm-gold)] mb-6">Stay Updated</h4>
            <p className="text-[var(--color-cream)]/70 font-light mb-6">Subscribe to our newsletter for seasonal harvest updates and farm stories.</p>
            <form className="relative" onSubmit={handleNewsletterSubmit}>
              <input 
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email" 
                className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-4 text-[var(--color-cream)] placeholder-gray-500 focus:outline-none focus:border-[var(--color-warm-gold)] focus:bg-white/10 transition-all font-light"
              />
              <button 
                type="submit" 
                className="absolute right-2 top-2 bottom-2 bg-[var(--color-warm-gold)] text-[var(--color-forest)] rounded-full w-12 flex items-center justify-center hover:bg-[var(--color-cream)] hover:text-[var(--color-forest)] transition-all duration-300"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-sm text-[var(--color-cream)]/50 font-light">
          <p>© {new Date().getFullYear()} Gurnam Farms. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to={isAuthenticated && isCustomer ? '/join' : '/signup'} className="hover:text-white transition-colors">Join Waitlist</Link>
            <Link to="/login" className="hover:text-white transition-colors">Admin Login</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
