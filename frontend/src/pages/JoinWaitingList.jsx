import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowLeft, CheckCircle, Leaf } from 'lucide-react';
import toast from 'react-hot-toast';
import confetti from 'canvas-confetti';
import { submitWaitlist, fetchMyWaitlist } from '../services/waitlistService';
import { useAuth } from '../hooks/useAuth';
import SEO from '../components/common/SEO';
import Spinner from '../components/common/Spinner';

const steps = [
  { id: 'season', title: 'Season' },
  { id: 'personal', title: 'Personal Info' },
  { id: 'address', title: 'Delivery Address' },
  { id: 'preferences', title: 'Preferences' }
];

const JoinWaitingList = () => {
  const { user, profile } = useAuth();
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    seasonInterest: 'Winter Harvest',
    fullName: '',
    phoneNumber: '',
    whatsappNumber: '',
    email: '',
    villageLocality: '',
    area: '',
    pincode: '',
    fullAddress: '',
    familySize: '3-5 Members',
    deliveryFrequency: 'Weekly',
    monthlyVegetableBudget: '₹2000–4000',
    vegetablesInterested: [],
    whatsappUpdatesConsent: true
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const prefill = async () => {
      if (!user?.id) return;

      const email = profile?.email || user.email || '';
      setFormData((prev) => ({
        ...prev,
        email,
        fullName: profile?.full_name || prev.fullName,
        phoneNumber: profile?.phone_number || prev.phoneNumber,
      }));

      try {
        const existing = await fetchMyWaitlist(user.id);
        if (existing) {
          setFormData((prev) => ({
            ...prev,
            seasonInterest: existing.season || prev.seasonInterest,
            fullName: existing.full_name || prev.fullName,
            phoneNumber: existing.phone_number || prev.phoneNumber,
            whatsappNumber: existing.whatsapp_number || '',
            email: existing.email || email,
            villageLocality: existing.locality || '',
            area: existing.area || '',
            pincode: existing.pincode || '',
            fullAddress: existing.address || '',
            familySize: existing.family_size || prev.familySize,
            deliveryFrequency: existing.delivery_frequency || prev.deliveryFrequency,
            monthlyVegetableBudget: existing.monthly_budget || prev.monthlyVegetableBudget,
            vegetablesInterested: existing.vegetables || [],
            whatsappUpdatesConsent: existing.whatsapp_consent ?? true,
          }));
        }
      } catch {
        /* prefill optional */
      }
    };

    prefill();
  }, [user?.id, profile, user?.email]);

  const winterVegs = ['Cauliflower', 'Broccoli', 'Carrot', 'Spinach', 'Peas', 'Turnip', 'Radish'];
  const summerVegs = ['Zucchini', 'Bottle Gourd', 'Lady Finger', 'Capsicum', 'Cucumber', 'Tomato', 'Bitter Gourd'];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleVegToggle = (veg) => {
    setFormData(prev => {
      const isSelected = prev.vegetablesInterested.includes(veg);
      if (isSelected) {
        return { ...prev, vegetablesInterested: prev.vegetablesInterested.filter(v => v !== veg) };
      } else {
        return { ...prev, vegetablesInterested: [...prev.vegetablesInterested, veg] };
      }
    });
  };

  const validateStep = () => {
    if (currentStep === 1) {
      if (!formData.fullName.trim() || !formData.phoneNumber.trim()) {
        toast.error('Name and Phone Number are required.');
        return false;
      }
      const phone = formData.phoneNumber.replace(/\D/g, '');
      if (phone.length < 10) {
        toast.error('Enter a valid 10-digit phone number.');
        return false;
      }
    }
    if (currentStep === 2) {
      if (!formData.fullAddress.trim()) {
        toast.error('Full Address is required.');
        return false;
      }
    }
    return true;
  };

  const nextStep = () => {
    if (validateStep()) {
      setCurrentStep(prev => Math.min(prev + 1, steps.length - 1));
    }
  };

  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 0));

  const triggerConfetti = () => {
    var duration = 3000;
    var end = Date.now() + duration;

    (function frame() {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#184E2B', '#C69B2A', '#6FAF5B']
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#184E2B', '#C69B2A', '#6FAF5B']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    }());
  };

  const handleSubmit = async () => {
    if (!validateStep()) return;
    if (!user?.id) {
      toast.error('Please sign in to submit the waitlist.');
      return;
    }
    setLoading(true);
    try {
      await submitWaitlist(formData, user.id);
      setSubmitted(true);
      triggerConfetti();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      toast.error(error.message || 'Failed to join waitlist. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const currentVegs = formData.seasonInterest === 'Winter Harvest' ? winterVegs : summerVegs;

  return (
    <div className="min-h-screen bg-[var(--color-cream)] py-32 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <SEO title="Join Waitlist | Gurnam Farms" description="Reserve your spot for premium seasonal vegetables from Gurnam Farms." />
      
      <div className="max-w-3xl w-full">
        {!submitted && (
          <div className="mb-12 text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold text-[var(--color-forest)] mb-4 font-heading">Reserve Your Harvest</h1>
            <p className="text-lg md:text-xl text-[var(--color-deep-charcoal)]/80 font-light">Join our exclusive waiting list to receive fresh, farm-to-table produce.</p>
          </div>
        )}

        {/* Progress Tracker */}
        {!submitted && (
          <div className="mb-12">
            <div className="flex justify-between relative">
              <div className="absolute top-1/2 left-0 w-full h-1 bg-[var(--color-forest)]/10 -translate-y-1/2 z-0 rounded-full"></div>
                <div 
                  className="absolute top-1/2 left-0 h-1 bg-[var(--color-forest)] -translate-y-1/2 z-0 rounded-full transition-all duration-500 ease-out"
                style={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}
              ></div>
              
              {steps.map((step, idx) => (
                <div key={step.id} className="relative z-10 flex flex-col items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold border-4 transition-all duration-300 ${idx <= currentStep ? 'bg-[var(--color-forest)] border-[var(--color-cream)] text-[var(--color-cream)]' : 'bg-[var(--color-cream)] border-white text-[var(--color-forest)]/40 border-[var(--color-forest)]/10'}`}>
                    {idx < currentStep ? <CheckCircle className="w-5 h-5" /> : idx + 1}
                  </div>
                  <span className={`absolute -bottom-6 text-xs font-bold whitespace-nowrap tracking-wide transition-colors duration-300 ${idx <= currentStep ? 'text-[var(--color-forest)]' : 'text-[var(--color-forest)]/40'}`}>
                    {step.title}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        <motion.div 
          className="card relative overflow-hidden p-8 md:p-12"
          layout
        >
          {/* Subtle background glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--color-forest)]/5 rounded-full blur-[80px] pointer-events-none -mt-32 -mr-32"></div>

          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div 
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-16"
              >
                <div className="w-24 h-24 bg-[var(--color-forest)]/10 rounded-full flex items-center justify-center mx-auto mb-8">
                  <CheckCircle className="w-12 h-12 text-[var(--color-warm-gold)]" />
                </div>
                <h2 className="text-4xl font-extrabold text-[var(--color-forest)] mb-4 font-heading">You're on the list!</h2>
                <p className="text-xl text-[var(--color-deep-charcoal)]/80 font-light mb-12 max-w-lg mx-auto">
                  Thank you for your interest in Gurnam Farms. We will contact you soon with updates on your {formData.seasonInterest.toLowerCase()}.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link
                    to="/dashboard"
                    className="px-10 py-4 bg-[var(--color-forest)] text-[var(--color-cream)] rounded-full font-bold hover:bg-[var(--color-warm-gold)] hover:text-[var(--color-forest)] transition-all duration-300 shadow-md"
                  >
                    View My Dashboard
                  </Link>
                  <Link
                    to="/"
                    className="px-10 py-4 border border-[var(--color-forest)]/20 text-[var(--color-forest)] rounded-full font-bold hover:bg-[var(--color-forest)]/5 transition-all duration-300"
                  >
                    Return to Home
                  </Link>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="relative z-10"
              >
                {/* STEP 1: SEASON */}
                {currentStep === 0 && (
                  <div className="space-y-6">
                    <h3 className="text-2xl font-bold text-[var(--color-forest)] font-heading mb-8">Which harvest are you interested in?</h3>
                    <div className="grid sm:grid-cols-2 gap-6">
                      {['Winter Harvest', 'Summer Harvest'].map(season => (
                        <label 
                          key={season} 
                          className={`relative flex flex-col items-center p-8 cursor-pointer rounded-3xl border-2 transition-all duration-300 shadow-sm hover:shadow-md ${formData.seasonInterest === season ? 'border-[var(--color-forest)] bg-[var(--color-forest)]/5' : 'border-white/50 bg-white/40 hover:border-[var(--color-forest)]/20'}`}
                        >
                          <input 
                            type="radio" 
                            name="seasonInterest" 
                            value={season} 
                            checked={formData.seasonInterest === season} 
                            onChange={handleChange}
                            className="sr-only" 
                          />
                          <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 ${formData.seasonInterest === season ? 'bg-[var(--color-forest)] text-white' : 'bg-[var(--color-cream)] text-[var(--color-forest)]/40 border border-[var(--color-forest)]/10'}`}>
                            <Leaf className="w-8 h-8" />
                          </div>
                          <span className="font-bold text-lg text-[var(--color-forest)]">{season}</span>
                          {formData.seasonInterest === season && (
                            <CheckCircle className="absolute top-4 right-4 text-[var(--color-forest)] w-6 h-6" />
                          )}
                        </label>
                      ))}
                    </div>
                  </div>
                )}

                {/* STEP 2: PERSONAL INFO */}
                {currentStep === 1 && (
                  <div className="space-y-6">
                    <h3 className="text-2xl font-bold text-[var(--color-forest)] font-heading mb-8">Tell us about yourself</h3>
                    <div className="grid grid-cols-1 gap-6">
                      <div>
                        <label className="block text-sm font-semibold text-[var(--color-deep-charcoal)] mb-2">Full Name *</label>
                        <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} className="w-full px-5 py-4 bg-white/50 border border-gray-200/80 rounded-2xl focus:ring-2 focus:ring-[var(--color-forest)] focus:border-transparent transition-all outline-none text-[var(--color-deep-charcoal)]" placeholder="Enter your full name" required />
                      </div>
                      <div className="grid sm:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-semibold text-[var(--color-deep-charcoal)] mb-2">Phone Number *</label>
                          <input type="tel" name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} className="w-full px-5 py-4 bg-white/50 border border-gray-200/80 rounded-2xl focus:ring-2 focus:ring-[var(--color-forest)] focus:border-transparent transition-all outline-none text-[var(--color-deep-charcoal)]" placeholder="10-digit number" required />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-[var(--color-deep-charcoal)] mb-2">WhatsApp Number (Optional)</label>
                          <input type="tel" name="whatsappNumber" value={formData.whatsappNumber} onChange={handleChange} className="w-full px-5 py-4 bg-white/50 border border-gray-200/80 rounded-2xl focus:ring-2 focus:ring-[var(--color-forest)] focus:border-transparent transition-all outline-none text-[var(--color-deep-charcoal)]" placeholder="Same as phone if empty" />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-[var(--color-deep-charcoal)] mb-2">Email Address (Optional)</label>
                        <input type="email" name="email" value={formData.email} onChange={handleChange} className="w-full px-5 py-4 bg-white/50 border border-gray-200/80 rounded-2xl focus:ring-2 focus:ring-[var(--color-forest)] focus:border-transparent transition-all outline-none text-[var(--color-deep-charcoal)]" placeholder="For email updates" />
                      </div>
                    </div>
                  </div>
                )}

                {/* STEP 3: ADDRESS */}
                {currentStep === 2 && (
                  <div className="space-y-6">
                    <h3 className="text-2xl font-bold text-[var(--color-forest)] font-heading mb-8">Where should we deliver?</h3>
                    <div className="grid grid-cols-1 gap-6">
                      <div>
                          <label className="block text-sm font-semibold text-[var(--color-deep-charcoal)] mb-2">Full Delivery Address *</label>
                        <textarea name="fullAddress" value={formData.fullAddress} onChange={handleChange} rows="3" className="w-full px-5 py-4 bg-white/50 border border-gray-200/80 rounded-2xl focus:ring-2 focus:ring-[var(--color-forest)] focus:border-transparent transition-all outline-none resize-none text-[var(--color-deep-charcoal)]" placeholder="House/Flat No., Street, Landmark" required></textarea>
                      </div>
                      <div className="grid sm:grid-cols-3 gap-6">
                        <div>
                          <label className="block text-sm font-semibold text-[var(--color-deep-charcoal)] mb-2">Locality</label>
                          <input type="text" name="villageLocality" value={formData.villageLocality} onChange={handleChange} className="w-full px-5 py-4 bg-white/50 border border-gray-200/80 rounded-2xl focus:ring-2 focus:ring-[var(--color-forest)] focus:border-transparent transition-all outline-none text-[var(--color-deep-charcoal)]" />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-[var(--color-deep-charcoal)] mb-2">Area / City</label>
                          <input type="text" name="area" value={formData.area} onChange={handleChange} className="w-full px-5 py-4 bg-white/50 border border-gray-200/80 rounded-2xl focus:ring-2 focus:ring-[var(--color-forest)] focus:border-transparent transition-all outline-none text-[var(--color-deep-charcoal)]" />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-[var(--color-deep-charcoal)] mb-2">Pincode</label>
                          <input type="text" name="pincode" value={formData.pincode} onChange={handleChange} className="w-full px-5 py-4 bg-white/50 border border-gray-200/80 rounded-2xl focus:ring-2 focus:ring-[var(--color-forest)] focus:border-transparent transition-all outline-none text-[var(--color-deep-charcoal)]" />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* STEP 4: PREFERENCES */}
                {currentStep === 3 && (
                  <div className="space-y-8">
                    <h3 className="text-2xl font-bold text-[var(--color-forest)] font-heading mb-8">Customize your experience</h3>
                    
                    <div className="grid sm:grid-cols-2 gap-8">
                      <div>
                        <label className="block text-sm font-semibold text-[var(--color-deep-charcoal)] mb-4">Family Size</label>
                        <div className="space-y-3">
                          {['1-2 Members', '3-5 Members', '6+ Members'].map(size => (
                              <label key={size} className="flex items-center p-3 border border-gray-200/80 bg-white/40 rounded-xl cursor-pointer hover:bg-white/85 transition-colors duration-300 text-[var(--color-deep-charcoal)]">
                                <input type="radio" name="familySize" value={size} checked={formData.familySize === size} onChange={handleChange} className="accent-[var(--color-forest)] text-[var(--color-forest)] focus:ring-[var(--color-forest)] w-4 h-4 mr-3" />
                                <span className="font-semibold text-[var(--color-deep-charcoal)]/95">{size}</span>
                              </label>
                            ))}
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-[var(--color-deep-charcoal)] mb-4">Preferred Delivery</label>
                        <div className="space-y-3">
                          {['Weekly', 'Twice Weekly', 'Monthly'].map(freq => (
                            <label key={freq} className="flex items-center p-3 border border-gray-200/80 bg-white/40 rounded-xl cursor-pointer hover:bg-white/85 transition-colors duration-300 text-[var(--color-deep-charcoal)]">
                              <input type="radio" name="deliveryFrequency" value={freq} checked={formData.deliveryFrequency === freq} onChange={handleChange} className="accent-[var(--color-forest)] text-[var(--color-forest)] focus:ring-[var(--color-forest)] w-4 h-4 mr-3" />
                              <span className="font-semibold text-[var(--color-deep-charcoal)]/95">{freq}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-[var(--color-deep-charcoal)] mb-4">Favorite Vegetables (Select multiple)</label>
                      <div className="flex flex-wrap gap-2">
                        {currentVegs.map(veg => (
                          <button
                            key={veg}
                            type="button"
                            onClick={() => handleVegToggle(veg)}
                            className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors duration-300 border ${formData.vegetablesInterested.includes(veg) ? 'bg-[var(--color-forest)] text-[var(--color-cream)] border-[var(--color-forest)]' : 'bg-white/40 border-gray-200/80 text-[var(--color-deep-charcoal)]/80 hover:border-[var(--color-forest)]'}`}
                          >
                            {veg}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-start bg-[var(--color-forest)]/5 p-4 rounded-xl border border-[var(--color-forest)]/10">
                      <input type="checkbox" name="whatsappUpdatesConsent" checked={formData.whatsappUpdatesConsent} onChange={handleChange} className="mt-1 accent-[var(--color-forest)] text-[var(--color-forest)] focus:ring-[var(--color-forest)] rounded w-5 h-5" id="whatsappConsent" />
                      <label htmlFor="whatsappConsent" className="ml-3 text-sm text-[var(--color-deep-charcoal)]/80 font-medium">
                        I agree to receive harvest updates and delivery notifications via WhatsApp. We promise not to spam.
                      </label>
                    </div>
                  </div>
                )}

                {/* Navigation Buttons */}
                  <div className="mt-12 flex items-center justify-between pt-8 border-t border-gray-100">
                  <button
                    type="button"
                    onClick={prevStep}
                    className={`flex items-center font-bold px-6 py-3 rounded-full transition-all duration-300 ${currentStep === 0 ? 'opacity-0 pointer-events-none' : 'text-[var(--color-deep-charcoal)]/70 hover:bg-[var(--color-forest)]/5'}`}
                  >
                    <ArrowLeft className="w-5 h-5 mr-2" /> Back
                  </button>
                  
                  {currentStep < steps.length - 1 ? (
                    <button
                      type="button"
                      onClick={nextStep}
                      className="flex items-center font-bold px-8 py-4 btn-primary"
                    >
                      Continue <ArrowRight className="w-5 h-5 ml-2" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleSubmit}
                      disabled={loading}
                      className="flex items-center font-bold px-10 py-4 btn-primary disabled:opacity-70"
                    >
                      {loading ? <Spinner size="sm" color="white" /> : 'Submit Reservation'}
                    </button>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
};

export default JoinWaitingList;
