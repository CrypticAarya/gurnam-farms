import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../hooks/useAuth';
import SEO from '../components/common/SEO';

const CustomerLogin = () => {
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await login(email, password, { redirectTo: location.state?.from });
      toast.success('Successfully logged in!');
    } catch (err) {
      toast.error(err.message || 'Login failed. Please check your credentials.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--color-cream)] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <SEO title="Login | Gurnam Farms" description="Sign in to your Gurnam Farms account." />
      <div className="max-w-md w-full space-y-8 card p-10">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-[var(--color-forest)] tracking-tight font-heading">
            Welcome Back
          </h2>
          <p className="mt-2 text-center text-sm text-[var(--color-deep-charcoal)]/80 font-light">
            Sign in as a customer or admin
          </p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-[var(--color-deep-charcoal)] mb-1">Email Address</label>
              <input
                type="email"
                required
                autoComplete="email"
                className="w-full px-4 py-3 rounded-xl border border-gray-200/80 bg-white/50 focus:bg-white focus:ring-2 focus:ring-[var(--color-forest)] outline-none transition-all text-[var(--color-deep-charcoal)]"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-[var(--color-deep-charcoal)] mb-1">Password</label>
              <input
                type="password"
                required
                autoComplete="current-password"
                className="w-full px-4 py-3 rounded-xl border border-gray-200/80 bg-white/50 focus:bg-white focus:ring-2 focus:ring-[var(--color-forest)] outline-none transition-all text-[var(--color-deep-charcoal)]"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full flex justify-center py-3.5 px-4 text-sm font-bold btn-primary disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isSubmitting ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <p className="text-center text-sm text-[#2C3E35]/80">
          New customer?{' '}
          <Link to="/signup" className="font-bold text-[var(--color-forest)] hover:text-[var(--color-warm-gold)]">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
};

export default CustomerLogin;
