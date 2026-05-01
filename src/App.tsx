/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Play, Star, Plus, Minus, Instagram, Facebook, Twitter, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.2, 0.65, 0.3, 0.9] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-[#b89c8a]/30 py-6">
      <button 
        onClick={() => setIsOpen(!isOpen)} 
        className="w-full flex justify-between items-center text-left hover:text-[var(--color-brand-accent)] transition-colors"
      >
        <h4 className="font-serif text-xl md:text-2xl mr-4">{question}</h4>
        {isOpen ? <Minus className="w-5 h-5 flex-shrink-0 text-[var(--color-brand-accent)]" /> : <Plus className="w-5 h-5 flex-shrink-0" />}
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96 mt-4 opacity-100' : 'max-h-0 opacity-0'}`}>
        <p className="text-[var(--color-brand-text)]/75 font-light leading-relaxed">{answer}</p>
      </div>
    </div>
  );
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[var(--color-brand-bg)] text-[var(--color-brand-text)] overflow-x-hidden flex flex-col relative font-sans selection:bg-[var(--color-brand-accent)] selection:text-white">
      {/* Hero Background Image */}
      <motion.div 
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute top-0 right-0 w-full h-[100vh] max-h-[1000px] overflow-hidden pointer-events-none z-0"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-brand-bg)] via-[var(--color-brand-bg)]/70 to-transparent z-10"></div>
        <img 
          src="https://static.wixstatic.com/media/e462eb_5923f64ddaee4d0abab7d63b58e5b718~mv2.jpg/v1/fill/w_568,h_378,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/e462eb_5923f64ddaee4d0abab7d63b58e5b718~mv2.jpg"
          alt=""
          className="w-full h-full object-cover object-center translate-x-12 lg:translate-x-32"
          style={{
            mixBlendMode: 'multiply',
            opacity: 0.7,
            maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 60%, rgba(0,0,0,0) 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 60%, rgba(0,0,0,0) 100%)'
          }}
          referrerPolicy="no-referrer"
        />
      </motion.div>

      {/* Header */}
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="relative z-50 w-full max-w-[1400px] mx-auto px-6 py-6 lg:px-12 flex items-center justify-between"
      >
        <div className="flex items-center gap-3 relative z-50">
          <img 
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAm89B7UDd41xtJ0uMWA1351p8laCUfJtSww&s" 
            alt="Chatoyer Beauty Lounge Logo" 
            className="w-10 h-10 object-contain mix-blend-multiply"
            referrerPolicy="no-referrer"
          />
          <span className="font-serif text-2xl font-medium tracking-wide">Chatoyer</span>
        </div>

        <nav className="hidden lg:flex items-center gap-8 text-sm font-medium tracking-wide">
          <a href="#" className="flex items-center gap-1 hover:text-[var(--color-brand-accent)] transition-colors">Pages <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg></a>
          <a href="#" className="hover:text-[var(--color-brand-accent)] transition-colors">About</a>
          <a href="#" className="hover:text-[var(--color-brand-accent)] transition-colors">Treatments</a>
          <a href="#" className="hover:text-[var(--color-brand-accent)] transition-colors">Prices</a>
          <a href="#" className="hover:text-[var(--color-brand-accent)] transition-colors">Gallery</a>
          <a href="#" className="hover:text-[var(--color-brand-accent)] transition-colors">Blog</a>
          <a href="#" className="hover:text-[var(--color-brand-accent)] transition-colors">Contact Us</a>
        </nav>

        <div className="hidden lg:block relative z-50">
          <button className="bg-[var(--color-brand-accent)] text-white px-6 py-2.5 text-sm font-medium tracking-wider uppercase hover:bg-opacity-90 transition-all rounded-sm">
            Book Now
          </button>
        </div>

        <button 
          className="lg:hidden relative z-50 p-2 text-[var(--color-brand-text)]"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-0 w-full bg-[var(--color-brand-bg)] shadow-2xl py-6 px-6 lg:hidden flex flex-col gap-4 border-t border-[var(--color-brand-text)]/10"
            >
              <a href="#" className="text-lg font-medium hover:text-[var(--color-brand-accent)]">Pages</a>
              <a href="#" className="text-lg font-medium hover:text-[var(--color-brand-accent)]">About</a>
              <a href="#" className="text-lg font-medium hover:text-[var(--color-brand-accent)]">Treatments</a>
              <a href="#" className="text-lg font-medium hover:text-[var(--color-brand-accent)]">Prices</a>
              <a href="#" className="text-lg font-medium hover:text-[var(--color-brand-accent)]">Gallery</a>
              <a href="#" className="text-lg font-medium hover:text-[var(--color-brand-accent)]">Contact Us</a>
              <button className="bg-[var(--color-brand-accent)] text-white px-6 py-3 text-sm font-medium tracking-wider uppercase hover:bg-opacity-90 transition-all rounded-sm mt-4">
                Book Now
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Main Content */}
      <main className="flex-1 relative z-10 w-full max-w-[1400px] mx-auto px-6 lg:px-12 pt-12 lg:pt-24 pb-32 flex flex-col lg:flex-row items-center">
        
        {/* Left Column - Text Content */}
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="w-full lg:w-1/2 flex flex-col items-start pr-0 lg:pr-12 xl:pr-24"
        >
          <motion.h1 variants={fadeUp} className="font-serif text-[4rem] lg:text-[6rem] leading-[1.05] font-normal tracking-tight mb-6">
            Unlock your <br />
            true beauty
          </motion.h1>
          
          <motion.p variants={fadeUp} className="text-lg lg:text-xl text-[var(--color-brand-text)]/80 leading-relaxed mb-10 max-w-xl font-light">
            Step into our world and experience the power of transformation. 
            Unleash your confidence and embrace your ageless beauty with us.
          </motion.p>
          
          <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-4 mb-16 lg:mb-24 w-full">
            <button className="flex-1 sm:flex-none bg-[var(--color-brand-accent)] text-white px-8 py-3.5 text-sm font-medium tracking-widest uppercase hover:bg-opacity-90 transition-all rounded-sm flex-shrink-0">
              Book Now
            </button>
            <button className="flex-1 sm:flex-none bg-transparent border border-[#b89c8a] text-[var(--color-brand-text)] px-8 py-3.5 text-sm font-medium tracking-widest uppercase hover:bg-[#b89c8a]/10 transition-all rounded-sm flex-shrink-0">
              Learn More
            </button>
          </motion.div>

          {/* Testimonial Snippet */}
          <motion.div variants={fadeUp} className="flex items-start gap-6 border-l-2 border-[#b89c8a]/30 pl-4 lg:pl-6 max-w-md w-full">
            <div className="relative flex-shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden shadow-lg border border-white/20">
              <img 
                src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=688&auto=format&fit=crop" 
                alt="Client avatar" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <span className="text-4xl text-[var(--color-brand-accent)] font-serif leading-none block mb-2 opacity-80">❝</span>
              <p className="text-sm font-medium leading-relaxed">
                Step into our clinic and embark on a journey to radiant self-confidence.
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Column - Hero Image Space */}
        <div className="w-full lg:w-1/2 relative mt-16 lg:mt-0 flex justify-center lg:justify-end">
        </div>

      </main>

      {/* Partner Logos Banner */}
      <div className="w-full bg-[var(--color-brand-accent)] py-8 lg:py-10 z-20 relative overflow-hidden flex">
        <motion.div 
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 20, ease: "linear", repeat: Infinity }}
          className="flex whitespace-nowrap gap-16 lg:gap-32 pr-16 lg:pr-32 items-center w-max"
        >
          {/* Group 1 */}
          <div className="flex items-center gap-16 lg:gap-32 text-white/90 shrink-0">
            <span className="font-sans font-semibold text-xl lg:text-2xl tracking-widest uppercase opacity-80">Melisa</span>
            <span className="font-serif font-light text-xl lg:text-2xl tracking-[0.2em] uppercase opacity-80">Request</span>
            <span className="font-sans font-bold text-2xl lg:text-3xl tracking-tight opacity-90">Nature</span>
            <span className="font-sans font-light text-xl lg:text-2xl tracking-[0.3em] uppercase opacity-80">Naomi</span>
            <span className="font-serif italic font-bold text-2xl lg:text-3xl tracking-wide opacity-90">Homage</span>
            <span className="font-serif font-medium text-2xl lg:text-3xl tracking-wider opacity-80">kagoda</span>
          </div>
          {/* Group 2 */}
          <div className="flex items-center gap-16 lg:gap-32 text-white/90 shrink-0">
            <span className="font-sans font-semibold text-xl lg:text-2xl tracking-widest uppercase opacity-80">Melisa</span>
            <span className="font-serif font-light text-xl lg:text-2xl tracking-[0.2em] uppercase opacity-80">Request</span>
            <span className="font-sans font-bold text-2xl lg:text-3xl tracking-tight opacity-90">Nature</span>
            <span className="font-sans font-light text-xl lg:text-2xl tracking-[0.3em] uppercase opacity-80">Naomi</span>
            <span className="font-serif italic font-bold text-2xl lg:text-3xl tracking-wide opacity-90">Homage</span>
            <span className="font-serif font-medium text-2xl lg:text-3xl tracking-wider opacity-80">kagoda</span>
          </div>
        </motion.div>
      </div>

      {/* Services Section */}
      <section className="relative z-10 w-full max-w-[1400px] mx-auto px-6 lg:px-12 py-24 lg:py-32 overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto mb-16 lg:mb-32 flex flex-col items-center"
        >
          <span className="text-[var(--color-brand-accent)] text-xs font-bold tracking-[0.25em] uppercase mb-6">Our Services</span>
          <h2 className="font-serif text-3xl md:text-5xl lg:text-[3.5rem] leading-[1.2] font-normal text-[var(--color-brand-text)]">
            With our cutting-edge techniques and advanced cosmetic procedures, we strive to bring out your unique beauty and help you shine.
          </h2>
        </motion.div>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-14 pb-16"
        >
          {/* Card 1 */}
          <motion.div variants={fadeUp} className="flex flex-col">
            <div className="aspect-[4/5] overflow-hidden mb-8 relative group">
              <img src="https://images.squarespace-cdn.com/content/v1/5c4f6ba1e2ccd1ee6075495d/1612198986160-1AIGCEYVQR8HZQLP4XP3/A+Guide+to+Getting+Regular+Facial+Treatments+to+Improve+Your+Skin" alt="Dermatology treatment" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" referrerPolicy="no-referrer" />
            </div>
            <h3 className="font-serif text-3xl mb-4 font-normal">Dermatology</h3>
            <p className="text-[var(--color-brand-text)]/75 text-sm font-light leading-relaxed mb-6">
              Reveal your radiance with our transformative dermatology treatments.
            </p>
            <a href="#" className="text-[var(--color-brand-accent)] text-xs font-bold tracking-[0.2em] uppercase hover:opacity-75 transition-opacity inline-flex items-center gap-2 group">Discover <span className="group-hover:translate-x-1 transition-transform">›</span></a>
          </motion.div>

          {/* Card 2 - Offset visually */}
          <motion.div variants={fadeUp} className="flex flex-col mt-0 lg:mt-24">
            <div className="aspect-[4/5] overflow-hidden mb-8 relative group">
              <img src="https://static.wixstatic.com/media/e462eb_5923f64ddaee4d0abab7d63b58e5b718~mv2.jpg/v1/fill/w_568,h_378,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/e462eb_5923f64ddaee4d0abab7d63b58e5b718~mv2.jpg" alt="Hardware cosmetology" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" referrerPolicy="no-referrer" />
            </div>
            <h3 className="font-serif text-3xl mb-4 font-normal">Hardware<br className="hidden lg:block"/> cosmetology</h3>
            <p className="text-[var(--color-brand-text)]/75 text-sm font-light leading-relaxed mb-6">
              Elevate your beauty game with our cutting-edge hardware cosmetology solutions.
            </p>
            <a href="#" className="text-[var(--color-brand-accent)] text-xs font-bold tracking-[0.2em] uppercase hover:opacity-75 transition-opacity inline-flex items-center gap-2 group">Discover <span className="group-hover:translate-x-1 transition-transform">›</span></a>
          </motion.div>

          {/* Card 3 */}
          <motion.div variants={fadeUp} className="flex flex-col">
            <div className="aspect-[4/5] overflow-hidden mb-8 relative bg-white/50 group">
               <img src="https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=800&auto=format&fit=crop" alt="Injection cosmetology" className="w-full h-full object-cover object-top filter brightness-105 group-hover:scale-105 transition-transform duration-700 ease-out" />
            </div>
            <h3 className="font-serif text-3xl mb-4 font-normal">Injection<br className="hidden lg:block"/> cosmetology</h3>
            <p className="text-[var(--color-brand-text)]/75 text-sm font-light leading-relaxed mb-6">
              Reimagine beauty with the power of injection cosmetology and reveal your best self.
            </p>
            <a href="#" className="text-[var(--color-brand-accent)] text-xs font-bold tracking-[0.2em] uppercase hover:opacity-75 transition-opacity inline-flex items-center gap-2 group">Discover <span className="group-hover:translate-x-1 transition-transform">›</span></a>
          </motion.div>
        </motion.div>
      </section>

      {/* Testimonials */}
      <section className="bg-white/40 py-24 lg:py-32 w-full overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <span className="text-[var(--color-brand-accent)] text-xs font-bold tracking-[0.25em] uppercase mb-4 block">Reviews</span>
            <h2 className="font-serif text-3xl md:text-5xl lg:text-[3.5rem] leading-[1.2] font-normal text-[var(--color-brand-text)]">
              What our clients say
            </h2>
          </motion.div>
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[ 
              { name: "Sophia Chen", text: "The most luxurious facial I've ever had. My skin has never looked better, and the ambiance is purely magical." },
              { name: "Emily Robinson", text: "I've been coming to Chatoyer for my hardware cosmetology needs and the results are truly transformative." },
              { name: "Olivia Taylor", text: "An oasis of calm in the city. The attention to detail and personalized care is absolutely unmatched." }
            ].map((review, i) => (
              <motion.div variants={fadeUp} key={i} className="bg-[var(--color-brand-bg)] p-8 lg:p-12 relative border border-[#b89c8a]/20 shadow-sm flex flex-col hover:border-[var(--color-brand-accent)]/30 transition-colors">
                <span className="text-5xl text-[var(--color-brand-accent)] font-serif leading-none absolute top-6 left-8 opacity-40">❝</span>
                <div className="flex gap-1 mb-6 mt-4 relative z-10">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-[var(--color-brand-accent)] text-[var(--color-brand-accent)]" />
                  ))}
                </div>
                <p className="text-[var(--color-brand-text)]/80 font-light leading-relaxed mb-8 flex-1 italic relative z-10">
                  "{review.text}"
                </p>
                <div className="font-sans text-sm font-semibold tracking-wide uppercase">- {review.name}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-24 lg:py-32 w-full">
        <div className="max-w-3xl mx-auto px-6 lg:px-12">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-3xl md:text-5xl leading-[1.2] font-normal text-[var(--color-brand-text)]">
              Frequently asked<br/>questions
            </h2>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="flex flex-col border-t border-[#b89c8a]/30"
          >
            <FAQItem 
              question="How should I prepare for my first appointment?" 
              answer="Please arrive 10 minutes early to fill out any necessary forms. We recommend coming with a makeup-free face if possible, though we can easily cleanse it for you prior to your treatment."
            />
            <FAQItem 
              question="What is hardware cosmetology?" 
              answer="Hardware cosmetology refers to non-invasive aesthetic treatments using advanced technological devices meant to rejuvenate, lift, and clear the skin with minimal downtime."
            />
            <FAQItem 
              question="Are the treatments safe for sensitive skin?" 
              answer="Absolutely. We conduct a thorough consultation before any treatment to ensure all products and methods are perfectly suited to your skin's unique needs and sensitivities."
            />
            <FAQItem 
              question="Do I need to book a consultation first?" 
              answer="We highly recommend booking a consultation if you are a new client. This allows our certified estheticians to assess your skin and create a tailored treatment plan for the best results."
            />
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 w-full bg-[var(--color-brand-accent)] text-[var(--color-brand-bg)] text-center px-6">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
        >
          <h2 className="font-serif text-4xl lg:text-6xl mb-6 text-[var(--color-brand-bg)]">Ready to reveal your glow?</h2>
          <p className="font-light max-w-xl mx-auto mb-10 text-[var(--color-brand-bg)]/80">
            Book your appointment today and step into an oasis of beauty, relaxation, and tailored care.
          </p>
          <button className="bg-[var(--color-brand-bg)] text-[var(--color-brand-text)] px-10 py-4 text-sm font-bold tracking-widest uppercase hover:bg-white hover:scale-105 transition-all rounded-sm shadow-xl">
            Book Your Visit
          </button>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="bg-[#2A2420] text-[#EED8C6]/60 w-full pt-20 pb-10 px-6 lg:px-12">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 text-[#EED8C6] mb-6">
              <span className="font-serif text-2xl font-medium tracking-wide block">Chatoyer</span>
            </div>
            <p className="font-light text-sm mb-6 max-w-sm leading-relaxed">
              Your ultimate destination for curated aesthetic treatments and tranquil relaxation.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="hover:text-white transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="hover:text-white transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
            </div>
          </div>
          
          <div>
            <h4 className="text-[#EED8C6] font-serif text-lg mb-6">Location</h4>
            <ul className="space-y-3 font-light text-sm">
              <li>123 Beauty Blvd, Suite 400</li>
              <li>New York, NY 10012</li>
              <li className="pt-2 hover:text-white transition-colors"><a href="mailto:hello@chatoyer.com">hello@chatoyer.com</a></li>
              <li className="hover:text-white transition-colors"><a href="tel:+12125550198">+1 (212) 555-0198</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[#EED8C6] font-serif text-lg mb-6">Services</h4>
            <ul className="space-y-3 font-light text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Dermatology</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Hardware Cosmetology</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Injection Cosmetology</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Bridal Packages</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[#EED8C6] font-serif text-lg mb-6">Hours</h4>
            <ul className="space-y-3 font-light text-sm">
              <li>Mon - Fri: 9am - 8pm</li>
              <li>Saturday: 10am - 6pm</li>
              <li>Sunday: Closed</li>
            </ul>
          </div>
        </div>
        
        <div className="max-w-[1400px] mx-auto border-t border-[#EED8C6]/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-light">
          <p>&copy; {new Date().getFullYear()} Chatoyer Beauty Lounge. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
