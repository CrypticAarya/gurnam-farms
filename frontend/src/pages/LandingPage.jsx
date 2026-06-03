import { Leaf, Sparkles, Play } from 'lucide-react';
import SEO from '../components/common/SEO';
import MagneticButton from '../components/MagneticButton';
import FadeIn from '../components/FadeIn';
import HeroVideo from '../components/common/HeroVideo';

const LandingPage = () => {
  return (
    <div className="flex flex-col min-h-screen bg-[var(--color-cream)] font-sans selection:bg-[var(--color-forest)] selection:text-[var(--color-cream)] text-[var(--color-deep-charcoal)]">
      <SEO 
        title="Gurnam Farms | Premium Organic Harvests" 
        description="Experience the most vibrant, seasonal produce from Punjab." 
      />

      {/* 1. HERO SECTION */}
      <section className="relative h-screen flex flex-col justify-between pt-24 pb-8 overflow-hidden">
        {/* Cinematic Background Video (lazy, muted, loop) */}
        <div className="absolute inset-0 z-0">
          <HeroVideo src="/hero-drone.mp4" poster="/hero-poster.jpg" />
        </div>

        <div className="max-w-[1440px] mx-auto px-6 relative z-10 w-full flex-grow flex flex-col justify-between">
          {/* Center Content: Centered Two-Tone Headline & Subheadline */}
          <div className="flex flex-col items-center justify-center text-center my-auto py-4">
            <FadeIn>
              <h1 className="text-5xl md:text-[4.5rem] lg:text-[5.5rem] font-extrabold tracking-tight leading-[0.95] mb-4 font-heading">
                <span className="text-[var(--color-forest)] block">Fresh Harvests</span>
                <span className="text-[var(--color-muted-green)]/90 block">From Punjab.</span>
              </h1>
            </FadeIn>
            
            <FadeIn delay={0.2}>
              <p className="text-base md:text-lg text-[var(--color-deep-charcoal)]/90 max-w-xl font-light leading-relaxed">
                The purest seasonal produce, grown with care and delivered directly to your home with zero compromise.
              </p>
            </FadeIn>
          </div>

          {/* Bottom Row: Spatial layout like the reference */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 pt-4 border-t border-[var(--color-forest)]/10">
            {/* Bottom Left Content */}
            <div className="max-w-sm text-left flex flex-col items-start">
              <FadeIn delay={0.3}>
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-[var(--color-forest)]/10 bg-white/60 backdrop-blur-sm mb-2">
                  <Leaf className="w-3 h-3 text-[#2A4D38]" />
                      <span className="text-[var(--color-forest)] text-[9px] font-bold uppercase tracking-[0.2em]">Season 2026</span>
                </div>
              </FadeIn>
              
              <FadeIn delay={0.4}>
                <p className="text-xs text-gray-700 mb-3 font-light leading-relaxed">
                  Gurnam Farms brings the finest, certified organic produce directly from Punjab's rich fields to your family table with zero compromise.
                </p>
              </FadeIn>

              <FadeIn delay={0.5}>
                <div className="flex items-center space-x-4">
                  <MagneticButton 
                    to="/join" 
                    bgClass="bg-white" 
                    textClass="text-[var(--color-forest)]"
                    pxClass="px-6"
                    pyClass="py-2.5"
                    textSz="text-sm"
                    hoverClass="hover:bg-[var(--color-forest)] hover:text-[var(--color-cream)] hover:shadow-[0_20px_50px_rgba(17,24,39,0.12)]"
                    className="border border-[var(--color-forest)]/10 font-bold"
                  >
                    Explore The Harvest
                  </MagneticButton>
                  <button 
                    onClick={() => {
                      const el = document.getElementById('story');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="text-xs font-bold text-[var(--color-forest)] hover:text-[var(--color-muted-green)] underline underline-offset-4 cursor-pointer bg-transparent border-none"
                  >
                    Know More.
                  </button>
                </div>
              </FadeIn>
            </div>

            {/* Bottom Right: Play Video Button */}
            <FadeIn delay={0.5} className="self-end md:self-auto">
              <div className="flex items-center space-x-3 text-[var(--color-forest)] hover:text-[var(--color-muted-green)] cursor-pointer group bg-white/60 backdrop-blur-sm px-4 py-2 rounded-full border border-[var(--color-forest)]/10 shadow-sm transition-all duration-300">
                <div className="w-8 h-8 rounded-full bg-[var(--color-forest)] text-[var(--color-cream)] flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                  <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                </div>
                <span className="text-xs font-semibold tracking-wide">Watch Our Story 1:45</span>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 2. PHILOSOPHY */}
      <section id="story" className="py-[120px] md:py-[200px]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row items-center gap-20">
            <div className="lg:w-1/2 w-full">
              <FadeIn>
                <div className="relative aspect-[4/5] rounded-[32px] overflow-hidden shadow-2xl group border border-white/20">
                  <img 
                    src="https://images.unsplash.com/photo-1595856417531-152e9ff931bc?q=80&w=1200&auto=format&fit=crop" 
                    alt="Purity" 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                </div>
              </FadeIn>
            </div>

            <div className="lg:w-1/2">
              <FadeIn delay={0.2}>
                <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border border-[var(--color-forest)]/10 bg-white/40 backdrop-blur-sm mb-6 shadow-sm">
                  <Leaf className="w-3.5 h-3.5 text-[var(--color-forest)]" />
                  <span className="text-[var(--color-forest)] text-xs font-bold uppercase tracking-[0.2em]">Our Philosophy</span>
                </div>
                
                <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-8 font-heading leading-tight text-[var(--color-forest)]">
                  Radical <br/>Purity.
                </h2>
                <p className="text-lg md:text-xl text-[#2C3E35]/80 font-light leading-relaxed mb-12">
                  No industrial shortcuts. We believe in rich soil, seasonal timing, and absolute transparency. When you taste our produce, you taste the earth as it was meant to be.
                </p>
                <div className="grid grid-cols-2 gap-8">
                  <div className="bg-white/70 backdrop-blur-md p-8 rounded-[32px] border border-white/50 shadow-[0_15px_35px_rgba(21,41,30,0.03)] hover:-translate-y-2 transition-transform duration-500">
                    <Leaf className="w-10 h-10 text-[#2A4D38] mb-4" />
                    <h4 className="text-xl font-bold mb-2 text-[var(--color-forest)]">100% Organic</h4>
                  </div>
                  <div className="bg-white/70 backdrop-blur-md p-8 rounded-[32px] border border-white/50 shadow-[0_15px_35px_rgba(21,41,30,0.03)] hover:-translate-y-2 transition-transform duration-500">
                    <Sparkles className="w-10 h-10 text-[var(--color-forest)] mb-4" />
                    <h4 className="text-xl font-bold mb-2 text-[var(--color-forest)]">Zero Pesticides</h4>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* 3. WINTER COLLECTION */}
      <section id="collections" className="py-[160px] relative overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 relative z-10">
          <div className="text-center mb-20">
            <FadeIn>
              <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border border-[var(--color-forest)]/10 bg-white/40 backdrop-blur-sm mb-6 shadow-sm">
                <Leaf className="w-3.5 h-3.5 text-[var(--color-forest)]" />
                <span className="text-[var(--color-forest)] text-xs font-bold uppercase tracking-[0.2em]">Winter Harvest • Nov - Feb</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-bold text-[var(--color-forest)] tracking-tight font-heading mb-6">
                Winter Collection
              </h2>
              <p className="text-lg md:text-xl text-[#2C3E35]/80 font-light max-w-2xl mx-auto">
                Crisp, nutrient-dense roots and greens designed by the chill of the season.
              </p>
            </FadeIn>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: 'Cauliflower', img: 'https://images.unsplash.com/photo-1568584711075-3d021a7c3ca3?q=80&w=800&auto=format&fit=crop' },
              { name: 'Broccoli', img: 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?q=80&w=800&auto=format&fit=crop' },
              { name: 'Carrots', img: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?q=80&w=800&auto=format&fit=crop' }
            ].map((veg, idx) => (
              <FadeIn key={idx} delay={idx * 0.15}>
                <div className="group relative rounded-[32px] overflow-hidden aspect-[4/5] bg-white/40 backdrop-blur-md border border-white/40 shadow-[0_15px_35px_rgba(21,41,30,0.03)] hover:shadow-[0_25px_50px_rgba(21,41,30,0.08)] transition-all duration-500 hover:-translate-y-2">
                  <div className="h-[75%] overflow-hidden">
                    <img src={veg.img} alt={veg.name} className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" />
                  </div>
                  <div className="h-[25%] flex items-center justify-center bg-white/90 border-t border-white/30">
                    <h3 className="text-2xl font-bold text-[var(--color-forest)] font-heading">{veg.name}</h3>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
          
          <div className="mt-20 text-center">
            <FadeIn>
              <MagneticButton 
                to="/join" 
                bgClass="bg-[var(--color-forest)]" 
                textClass="text-[var(--color-cream)]" 
                hoverClass="hover:bg-[var(--color-warm-gold)] hover:text-[var(--color-forest)] hover:shadow-[0_20px_40px_rgba(197,160,89,0.3)]"
              >
                Reserve Winter Box
              </MagneticButton>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 4. SUMMER COLLECTION */}
      <section className="py-[160px] relative overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 relative z-10">
          <div className="text-center mb-20">
            <FadeIn>
              <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border border-[var(--color-forest)]/10 bg-white/40 backdrop-blur-sm mb-6 shadow-sm">
                <Leaf className="w-3.5 h-3.5 text-[var(--color-forest)]" />
                <span className="text-[var(--color-forest)] text-xs font-bold uppercase tracking-[0.2em]">Summer Harvest • Mar - Oct</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-bold text-[var(--color-forest)] tracking-tight font-heading mb-6">
                Summer Collection
              </h2>
              <p className="text-lg md:text-xl text-[#2C3E35]/80 font-light max-w-2xl mx-auto">
                Vibrant, hydrating, sun-drenched produce bursting with flavor.
              </p>
            </FadeIn>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: 'Tomato', img: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?q=80&w=800&auto=format&fit=crop' },
              { name: 'Capsicum', img: 'https://images.unsplash.com/photo-1563514227147-6d2ff665a6a0?q=80&w=800&auto=format&fit=crop' },
              { name: 'Cucumber', img: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=800&auto=format&fit=crop' },
              { name: 'Zucchini', img: 'https://images.unsplash.com/photo-1593683074092-2300b955745f?q=80&w=800&auto=format&fit=crop' }
            ].map((veg, idx) => (
              <FadeIn key={idx} delay={idx * 0.1}>
                <div className="group relative rounded-[32px] overflow-hidden aspect-[3/4] bg-white/40 backdrop-blur-md border border-white/40 shadow-[0_15px_35px_rgba(21,41,30,0.03)] hover:shadow-[0_25px_50px_rgba(21,41,30,0.08)] transition-all duration-500 hover:-translate-y-2">
                  <div className="h-[75%] overflow-hidden">
                    <img src={veg.img} alt={veg.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-90 group-hover:opacity-100" />
                  </div>
                  <div className="h-[25%] flex items-center justify-center bg-white/90 border-t border-white/30">
                    <h3 className="text-2xl font-bold text-[var(--color-forest)] font-heading">{veg.name}</h3>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>

          <div className="mt-20 text-center">
              <FadeIn>
              <MagneticButton 
                to="/join" 
                bgClass="bg-[var(--color-forest)]" 
                textClass="text-[var(--color-cream)]" 
                hoverClass="hover:bg-[var(--color-warm-gold)] hover:text-[var(--color-forest)] hover:shadow-[0_20px_40px_rgba(197,160,89,0.3)]"
              >
                Reserve Winter Box
              </MagneticButton>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 5. COMPLIMENTARY EXTRAS */}
      <section className="py-[160px] relative overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 relative z-10">
          <div className="flex flex-col lg:flex-row gap-16 items-center mb-24">
            <div className="lg:w-1/2">
              <FadeIn>
                <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border border-[var(--color-forest)]/10 bg-white/40 backdrop-blur-sm mb-6 shadow-sm">
                  <Leaf className="w-3.5 h-3.5 text-[#2A4D38]" />
                  <span className="text-[var(--color-forest)] text-xs font-bold uppercase tracking-[0.2em]">The Essentials • Included Free</span>
                </div>
                <h2 className="text-4xl md:text-6xl font-bold text-[var(--color-forest)] mb-6 font-heading leading-[1.1]">
                  The <br/>Complimentary <br/><span className="text-[#C5A059]">Essentials.</span>
                </h2>
                <p className="text-lg md:text-xl text-[#2C3E35]/80 font-light max-w-lg">
                  Free with every subscription. High-end aromatics and rich traditional lassi.
                </p>
              </FadeIn>
            </div>
            
            <div className="lg:w-1/2 grid sm:grid-cols-2 gap-8">
              {[
                { name: "Fresh Mint", img: "https://images.unsplash.com/photo-1627993096058-54b9f2e30777?q=80&w=800&auto=format&fit=crop" },
                { name: "Punjabi Lassi", img: "https://images.unsplash.com/photo-1588611910114-16474fb24bce?q=80&w=800&auto=format&fit=crop" }
              ].map((item, idx) => (
                <FadeIn key={idx} delay={idx * 0.2}>
                  <div className="group rounded-[32px] aspect-square overflow-hidden relative shadow-[0_15px_35px_rgba(21,41,30,0.06)] hover:-translate-y-2 transition-all duration-500 border border-white/20">
                    <img src={item.img} alt={item.name} className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-forest)]/90 via-[var(--color-forest)]/20 to-transparent"></div>
                    <div className="absolute bottom-8 left-8 right-8">
                      <h4 className="text-2xl font-bold text-[#FDFBF7] font-heading">{item.name}</h4>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. FINALE */}
      <section className="py-[160px] md:py-[240px] text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <FadeIn>
                <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border border-[var(--color-forest)]/10 bg-white/40 backdrop-blur-sm mb-6 shadow-sm">
                  <Leaf className="w-3.5 h-3.5 text-[var(--color-forest)]" />
                  <span className="text-[var(--color-forest)] text-xs font-bold uppercase tracking-[0.2em]">Join Us</span>
                </div>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-[var(--color-forest)] mb-10 tracking-tight font-heading leading-tight">
              Begin Your <br/>
              <span className="text-[#C5A059]">Harvest Journey.</span>
            </h2>
            <p className="text-lg md:text-xl text-[#2C3E35]/80 mb-12 font-light leading-relaxed max-w-xl mx-auto">
              Experience the pinnacle of Patiala's organic produce. Priority access awaits.
            </p>
            <MagneticButton 
              to="/join" 
              bgClass="bg-[var(--color-forest)]" 
              textClass="text-[var(--color-cream)]" 
              hoverClass="hover:bg-[var(--color-warm-gold)] hover:text-[var(--color-forest)] hover:shadow-[0_20px_40px_rgba(197,160,89,0.3)]"
            >
              Join The Waitlist Now
            </MagneticButton>
          </FadeIn>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
