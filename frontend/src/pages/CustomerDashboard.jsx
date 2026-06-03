import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { LogOut, Leaf, User } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../hooks/useAuth';
import { fetchMyWaitlist } from '../services/waitlistService';
import StatusTracker from '../components/StatusTracker';
import SEO from '../components/common/SEO';
import Spinner from '../components/common/Spinner';

const CustomerDashboard = () => {
  const { user, profile, logout } = useAuth();
  const [waitlist, setWaitlist] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user?.id) return undefined;

    let cancelled = false;

    (async () => {
      setLoading(true);
      try {
        const data = await fetchMyWaitlist(user.id);
        if (!cancelled) setWaitlist(data);
      } catch (error) {
        if (!cancelled) toast.error(error.message || 'Failed to load your profile.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [user]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--color-cream)]">
        <Spinner size="lg" color="farm-green" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--color-cream)] py-28 px-4 sm:px-6 lg:px-8">
      <SEO title="My Dashboard | Gurnam Farms" description="Track your harvest subscription status." />

      <div className="max-w-4xl mx-auto space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-[var(--color-forest)] font-heading">My Dashboard</h1>
            <p className="text-[var(--color-deep-charcoal)]/80 font-light mt-1">Your profile and harvest journey</p>
          </div>
          <button
            type="button"
            onClick={logout}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[var(--color-forest)]/10 text-[var(--color-deep-charcoal)] font-semibold hover:bg-[var(--color-forest)]/5 transition-colors"
          >
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </div>

        <section className="card p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-[var(--color-forest)]/10 flex items-center justify-center">
              <User className="w-5 h-5 text-[var(--color-forest)]" />
            </div>
            <h2 className="text-xl font-bold text-[var(--color-forest)] font-heading">Profile Information</h2>
          </div>
          <dl className="grid sm:grid-cols-2 gap-4 text-sm">
            <Info label="Full Name" value={profile?.full_name || waitlist?.full_name} />
            <Info label="Email" value={profile?.email || user?.email} />
            <Info label="Phone" value={profile?.phone_number || waitlist?.phone_number} />
            <Info label="Member Since" value={profile?.created_at ? new Date(profile.created_at).toLocaleDateString() : '—'} />
          </dl>
        </section>

        {!waitlist ? (
          <section className="card p-8 text-center">
            <Leaf className="w-12 h-12 text-[var(--color-forest)] mx-auto mb-4" />
            <h2 className="text-xl font-bold text-[var(--color-forest)] mb-2">Complete your waitlist</h2>
            <p className="text-[var(--color-deep-charcoal)]/80 mb-6 font-light">
              Reserve your seasonal harvest box to start tracking your status.
            </p>
            <Link
              to="/join"
              className="inline-block px-8 py-3 btn-primary font-bold"
            >
              Fill Waitlist Form
            </Link>
          </section>
        ) : (
          <>
            <section className="card p-8">
              <h2 className="text-xl font-bold text-[var(--color-forest)] mb-6 font-heading">Your Reservation</h2>
              <dl className="grid sm:grid-cols-2 gap-4 text-sm mb-6">
                <Info label="Season" value={waitlist.season} />
                <Info
                  label="Vegetables Selected"
                  value={(waitlist.vegetables || []).join(', ') || '—'}
                />
                <Info label="Delivery" value={waitlist.delivery_frequency} />
                <Info label="Family Size" value={waitlist.family_size} />
              </dl>
              <Link
                to="/join"
                className="text-sm font-bold text-[var(--color-forest)] hover:text-[var(--color-warm-gold)] underline underline-offset-4"
              >
                Update waitlist details
              </Link>
            </section>

            <section className="card p-8">
              <h2 className="text-xl font-bold text-[var(--color-forest)] mb-2 font-heading">Current Status</h2>
              <p className="text-sm text-gray-500 mb-6">
                Progress updates are managed by our farm team.
              </p>
              <StatusTracker entry={waitlist} readOnly />
            </section>

            {waitlist.notes && (
              <section className="p-8 rounded-[20px] bg-[var(--color-forest)]/5 border border-[var(--color-forest)]/10">
                <h2 className="text-lg font-bold text-[var(--color-forest)] mb-3 font-heading">Notes from Gurnam Farms</h2>
                <p className="text-[var(--color-deep-charcoal)]/90 whitespace-pre-wrap font-light leading-relaxed">
                  {waitlist.notes}
                </p>
              </section>
            )}
          </>
        )}
      </div>
    </div>
  );
};

const Info = ({ label, value }) => (
  <div>
    <dt className="text-xs uppercase tracking-widest text-gray-400 font-bold mb-1">{label}</dt>
    <dd className="font-semibold text-[var(--color-forest)]">{value || '—'}</dd>
  </div>
);

export default CustomerDashboard;
