import { useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { signUpCustomer } from '../services/profileService';
import SEO from '../components/common/SEO';

const CustomerSignup = () => {
  const [form, setForm] = useState({
    fullName: '',
    phoneNumber: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.password.length < 6) {
      toast.error('Password must be at least 6 characters.');
      return;
    }
    if (form.password !== form.confirmPassword) {
      toast.error('Passwords do not match.');
      return;
    }
    if (!form.fullName.trim() || !form.phoneNumber.trim()) {
      toast.error('Full name and phone number are required.');
      return;
    }

    setIsSubmitting(true);
    try {
      await signUpCustomer({
        email: form.email.trim(),
        password: form.password,
        fullName: form.fullName,
        phoneNumber: form.phoneNumber,
      });
      setDone(true);
      toast.success('Account created! Check your email if confirmation is enabled, then sign in.');
    } catch (err) {
      toast.error(err.message || 'Sign up failed.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (done) {
    return (
      <div className="min-h-screen bg-[var(--color-cream)] flex items-center justify-center py-12 px-4">
        <SEO title="Sign Up | Gurnam Farms" />
        <div className="max-w-md w-full text-center bg-white/70 backdrop-blur-md p-10 rounded-[32px] border border-white/50 shadow-[0_15px_35px_rgba(17,24,39,0.03)]">
          <h2 className="text-2xl font-bold text-[var(--color-forest)] mb-4 font-heading">You&apos;re registered</h2>
          <p className="text-[var(--color-deep-charcoal)]/80 mb-8 font-light">
            Sign in to complete your waitlist and track your harvest status.
          </p>
          <Link
            to="/login"
            className="inline-block px-8 py-3 bg-[var(--color-forest)] text-[var(--color-cream)] rounded-full font-bold hover:bg-[var(--color-warm-gold)] hover:text-[var(--color-forest)] transition-all"
          >
            Go to Login
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--color-cream)] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <SEO title="Sign Up | Gurnam Farms" description="Create your Gurnam Farms customer account." />
      <div className="max-w-md w-full space-y-8 card p-10">
        <div>
          <h2 className="text-center text-3xl font-extrabold text-[var(--color-forest)] tracking-tight font-heading">
            Join Gurnam Farms
          </h2>
          <p className="mt-2 text-center text-sm text-[var(--color-deep-charcoal)]/80 font-light">
            Create a customer account to reserve your harvest box
          </p>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-semibold text-[var(--color-deep-charcoal)] mb-1">Full Name *</label>
            <input
              name="fullName"
              required
              value={form.fullName}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-gray-200/80 bg-white/50 focus:ring-2 focus:ring-[var(--color-forest)] outline-none text-[var(--color-deep-charcoal)]"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-[var(--color-deep-charcoal)] mb-1">Phone Number *</label>
            <input
              name="phoneNumber"
              type="tel"
              required
              value={form.phoneNumber}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-gray-200/80 bg-white/50 focus:ring-2 focus:ring-[var(--color-forest)] outline-none text-[var(--color-deep-charcoal)]"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-[var(--color-deep-charcoal)] mb-1">Email *</label>
            <input
              name="email"
              type="email"
              required
              autoComplete="email"
              value={form.email}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-gray-200/80 bg-white/50 focus:ring-2 focus:ring-[var(--color-forest)] outline-none text-[var(--color-deep-charcoal)]"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-[var(--color-deep-charcoal)] mb-1">Password *</label>
            <input
              name="password"
              type="password"
              required
              minLength={6}
              autoComplete="new-password"
              value={form.password}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-gray-200/80 bg-white/50 focus:ring-2 focus:ring-[var(--color-forest)] outline-none text-[var(--color-deep-charcoal)]"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-[var(--color-deep-charcoal)] mb-1">Confirm Password *</label>
            <input
              name="confirmPassword"
              type="password"
              required
              autoComplete="new-password"
              value={form.confirmPassword}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-gray-200/80 bg-white/50 focus:ring-2 focus:ring-[var(--color-forest)] outline-none text-[var(--color-deep-charcoal)]"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3.5 text-sm font-bold btn-primary disabled:opacity-70"
          >
            {isSubmitting ? 'Creating account...' : 'Create Account'}
          </button>
        </form>

        <p className="text-center text-sm text-[var(--color-deep-charcoal)]/80">
          Already have an account?{' '}
          <Link to="/login" className="font-bold text-[var(--color-forest)] hover:text-[var(--color-warm-gold)]">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default CustomerSignup;
