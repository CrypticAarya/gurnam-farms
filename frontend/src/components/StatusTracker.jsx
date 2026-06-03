import { Check } from 'lucide-react';
import { motion } from 'framer-motion';

const STATUS_STEPS = [
  { key: 'contacted', label: 'Contacted' },
  { key: 'payment_received', label: 'Payment Received' },
  { key: 'land_allotted', label: 'Land Allotted' },
  { key: 'welcome_sent', label: 'Welcome Sent' },
  { key: 'first_delivery', label: 'First Delivery' },
  { key: 'second_delivery', label: 'Second Delivery' },
  { key: 'third_delivery', label: 'Third Delivery' },
  { key: 'active_customer', label: 'Active Customer' },
  { key: 'cancelled', label: 'Cancelled' },
];

const StatusTracker = ({ entry, readOnly = true, onToggle }) => {
  if (!entry) {
    return (
      <p className="text-[var(--color-deep-charcoal)]/70 text-sm">No waitlist submission yet. Complete the form to track your status.</p>
    );
  }

  const completedIndex = STATUS_STEPS.findIndex(s => Boolean(entry[s.key]));

  return (
    <div className="w-full">
      <div className="flex items-center gap-4 overflow-x-auto py-2">
        {STATUS_STEPS.map((step, idx) => {
          const done = Boolean(entry[step.key]);
          const isPast = idx < STATUS_STEPS.findIndex(s => Boolean(entry[s.key]));
          return (
            <motion.div
              key={step.key}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="flex-shrink-0 flex items-center gap-3"
            >
              <div className="flex flex-col items-center">
                <button
                  type={readOnly ? 'button' : 'button'}
                  onClick={() => !readOnly && onToggle?.(step.key, !done)}
                  className={`flex items-center justify-center w-10 h-10 rounded-full transition-shadow duration-300 ${done ? 'bg-[var(--color-forest)] text-[var(--color-cream)] shadow-premium' : 'bg-[var(--color-cream)] text-[var(--color-deep-charcoal)] border border-[var(--color-forest)]/10'}`}
                  aria-label={step.label}
                >
                  {done ? <Check className="w-4 h-4" /> : <span className="text-sm font-semibold">{idx + 1}</span>}
                </button>
                <span className={`mt-2 text-xs text-center ${done ? 'text-[var(--color-deep-charcoal)]' : 'text-[var(--color-deep-charcoal)]/50'} w-24`}>{step.label}</span>
              </div>
              {idx < STATUS_STEPS.length - 1 && (
                <div className={`h-0.5 w-12 my-auto ${done ? 'bg-[var(--color-forest)]' : 'bg-[var(--color-forest)]/10'}`} />
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default StatusTracker;
