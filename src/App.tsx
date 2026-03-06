import React, { useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { Phone, MessageSquare, Star, CheckCircle2, ArrowRight, Quote, Shield, Clock, Sparkles, ChevronDown, MapPin, Eye, Wrench, Handshake } from 'lucide-react';

export default function App() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-white/20 scroll-smooth">
      {/* Skip to main content */}
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-white focus:text-black focus:rounded-lg focus:outline-none focus:ring-2 focus:ring-white">
        Skip to main content
      </a>

      {/* Header */}
      <header className="fixed top-0 inset-x-0 z-50 flex items-center justify-between px-6 py-4 md:px-12 md:py-6 mix-blend-difference" role="banner">
        <a href="#" className="text-xl font-serif tracking-widest uppercase focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-sm" aria-label="Aura AV - Home">Aura AV</a>
        <nav aria-label="Quick contact" className="flex items-center gap-3">
          <a href="tel:+15121234567" aria-label="Call us at 512-123-4567" className="flex items-center gap-2 px-4 py-2 min-h-[44px] rounded-full bg-white/10 backdrop-blur-md hover:bg-white/20 transition-colors duration-200 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
            <Phone size={16} aria-hidden="true" />
            <span className="hidden sm:inline">Call</span>
          </a>
          <a href="sms:+15121234567" aria-label="Text us at 512-123-4567" className="flex items-center gap-2 px-4 py-2 min-h-[44px] rounded-full bg-white text-black hover:bg-gray-200 transition-colors duration-200 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black">
            <MessageSquare size={16} aria-hidden="true" />
            <span className="hidden sm:inline">Text</span>
          </a>
        </nav>
      </header>

      <main id="main-content" role="main">

        {/* ─── HERO ─── */}
        <section aria-labelledby="hero-heading" className="relative h-[100dvh] w-full overflow-hidden flex items-center justify-center">
          <motion.div style={{ y: prefersReducedMotion ? '0%' : y }} className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-[#050505] z-10" />
            <img
              src="/images/hero.png"
              alt="Luxury living room with perfectly flush-mounted 85-inch OLED TV and zero visible wires"
              className="w-full h-full object-cover"
            />
          </motion.div>

          <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-5xl mx-auto mt-20">
            <motion.div
              initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-2 mb-8 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md"
            >
              <div className="flex text-yellow-500" aria-hidden="true">
                {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
              </div>
              <span className="text-sm font-medium tracking-wide">700+ 5-Star Google Reviews</span>
            </motion.div>

            <motion.h1
              id="hero-heading"
              initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="text-5xl md:text-8xl lg:text-9xl font-serif font-light leading-[0.95] tracking-tight mb-8"
            >
              Cinematic sound.<br />Invisible wires.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="text-lg md:text-2xl text-white/60 max-w-2xl mb-12 font-light tracking-tight"
            >
              Austin's #1 rated TV mounting & home theater installation.
              Same-day service available. You can relax — we got it.
            </motion.p>

            <motion.a
              href="tel:+15121234567"
              initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="group flex items-center gap-3 px-8 py-4 min-h-[44px] bg-white text-black rounded-full text-lg font-medium hover:scale-105 transition-transform duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              Get Your Free Quote
              <ArrowRight size={20} aria-hidden="true" className="group-hover:translate-x-1 transition-transform duration-200" />
            </motion.a>
          </div>
        </section>

        {/* ─── WHY CHOOSE US (Key Benefits) ─── */}
        <section className="py-20 px-6 md:px-12 border-b border-white/5">
          <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {[
              { icon: Clock, label: "Same-Day Service", desc: "Available 7 days a week" },
              { icon: Shield, label: "Fully Insured", desc: "$1M general liability" },
              { icon: Sparkles, label: "Zero Visible Wires", desc: "In-wall concealment standard" },
              { icon: Wrench, label: "15+ Years Experience", desc: "Construction & AV pros" },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="text-center"
              >
                <item.icon size={28} className="mx-auto mb-4 text-white/60" aria-hidden="true" />
                <div className="font-medium text-lg mb-1">{item.label}</div>
                <div className="text-white/40 text-sm font-light">{item.desc}</div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ─── PRICING ─── */}
        <section aria-labelledby="pricing-heading" className="py-32 px-6 md:px-12 max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <h2 id="pricing-heading" className="text-5xl md:text-7xl font-serif font-light mb-6 tracking-tight">Transparent pricing.</h2>
            <p className="text-white/60 text-xl font-light">No hidden fees. No surprises. Just honest, flat-rate pricing.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "TV Mounting",
                price: "$149",
                desc: "Perfectly leveled. Securely mounted. Done right.",
                features: ["Any TV up to 85\"", "Standard bracket included", "Basic cord cover", "Drywall, brick, or stone", "1-year warranty"]
              },
              {
                title: "The Clean Look",
                price: "$299",
                desc: "Zero visible wires. Like it was built into the wall.",
                features: ["In-wall wire concealment", "New power outlet behind TV", "HDMI & optical cables hidden", "Patching & paint touch-up", "Fireplace installs welcome"],
                popular: true
              },
              {
                title: "Home Theater",
                price: "$799+",
                desc: "Full cinematic experience in your own home.",
                features: ["Surround sound installation", "Receiver & streaming setup", "Acoustic calibration", "Universal remote programming", "Dolby Atmos available"]
              }
            ].map((plan, i) => (
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                key={i}
                className={`relative p-10 rounded-[2rem] border ${plan.popular ? 'border-white/30 bg-white/5' : 'border-white/10 bg-white/[0.02]'} backdrop-blur-md flex flex-col`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-white text-black text-xs font-bold uppercase tracking-widest rounded-full">
                    Most Popular
                  </div>
                )}
                <h3 className="text-3xl font-serif mb-3">{plan.title}</h3>
                <div className="text-5xl font-light mb-4 tracking-tight">{plan.price}</div>
                <p className="text-white/60 mb-10 text-base font-light">{plan.desc}</p>

                <ul className="space-y-5 mb-12 flex-1" role="list">
                  {plan.features.map((feat, j) => (
                    <li key={j} className="flex items-start gap-4 text-base text-white/80 font-light">
                      <CheckCircle2 size={20} aria-hidden="true" className="text-white/40 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <a href="tel:+15121234567" className={`w-full py-4 min-h-[44px] rounded-full font-medium transition-colors duration-200 text-center block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${plan.popular ? 'bg-white text-black hover:bg-gray-200' : 'bg-white/10 text-white hover:bg-white/20'}`}>
                  Get This Package
                </a>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ─── OUR PROCESS (Step-by-Step) ─── */}
        <section aria-labelledby="process-heading" className="py-32 px-6 md:px-12 bg-white/[0.02]">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-24">
              <h2 id="process-heading" className="text-5xl md:text-7xl font-serif font-light mb-6 tracking-tight">How it works.</h2>
              <p className="text-white/60 text-xl font-light">From your call to a perfectly mounted TV — usually same day.</p>
            </div>

            <div className="grid md:grid-cols-5 gap-8 md:gap-4">
              {[
                { step: "1", icon: Phone, title: "Call or Text", desc: "Tell us what you need. We'll give you an honest quote in minutes — no pressure." },
                { step: "2", icon: Eye, title: "Wall Inspection", desc: "We scan for hidden wires, pipes, and studs to ensure a safe, damage-free install." },
                { step: "3", icon: MapPin, title: "Perfect Placement", desc: "We mark the optimal height and angle with painter's tape so you can approve before we drill." },
                { step: "4", icon: Wrench, title: "Expert Install", desc: "Protective tarps go down. TV goes up. Wires disappear. We handle every detail." },
                { step: "5", icon: Sparkles, title: "Clean & Walk-through", desc: "We vacuum, wipe down, and walk you through your new setup before we leave." },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="text-center"
                >
                  <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-5">
                    <item.icon size={24} className="text-white/60" aria-hidden="true" />
                  </div>
                  <div className="text-xs font-bold uppercase tracking-widest text-white/30 mb-2">Step {item.step}</div>
                  <h3 className="font-medium text-lg mb-2">{item.title}</h3>
                  <p className="text-white/50 text-sm font-light leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>

            <div className="text-center mt-16">
              <a href="tel:+15121234567" className="inline-flex items-center gap-3 px-8 py-4 min-h-[44px] bg-white text-black rounded-full text-lg font-medium hover:scale-105 transition-transform duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                Schedule Your Install
                <ArrowRight size={20} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* ─── GALLERY ─── */}
        <section aria-labelledby="gallery-heading" className="py-32 overflow-hidden">
          <div className="text-center mb-20 px-6">
            <h2 id="gallery-heading" className="text-5xl md:text-7xl font-serif font-light mb-6 tracking-tight">Recent masterpieces.</h2>
            <p className="text-white/60 text-xl font-light">Every install is a work of art. Here's the proof.</p>
          </div>

          <div className="relative w-full flex overflow-x-hidden" role="region" aria-label="Project gallery">
            <motion.div
              className="flex gap-6 px-6"
              animate={prefersReducedMotion ? {} : { x: [0, -2800] }}
              transition={prefersReducedMotion ? {} : { repeat: Infinity, ease: "linear", duration: 45 }}
            >
              {[
                { src: "/images/hero.png", alt: "Luxury living room with flush-mounted OLED TV" },
                { src: "/images/theater.png", alt: "Dedicated home theater with stadium seating and 150-inch screen" },
                { src: "/images/outdoor.png", alt: "Outdoor entertainment setup with poolside TV in Austin" },
                { src: "/images/clean-install.png", alt: "Samsung Frame TV with completely invisible wire installation" },
                { src: "/images/fireplace.png", alt: "TV mounted above modern fireplace with hidden cables" },
                { src: "/images/atmos.png", alt: "Media room with Dolby Atmos ceiling speakers and OLED display" },
                { src: "/images/gaming.png", alt: "High-end gaming room with dual monitors and ambient lighting" },
                { src: "/images/hero.png", alt: "Luxury living room installation showcase" },
                { src: "/images/theater.png", alt: "Premium home cinema setup" },
              ].map((img, i) => (
                <div key={i} className="w-[300px] md:w-[400px] h-[400px] md:h-[500px] shrink-0 rounded-[2rem] overflow-hidden">
                  <img src={img.src} alt={img.alt} loading="lazy" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                </div>
              ))}
            </motion.div>
          </div>

          <div className="flex justify-center mt-20">
            <a href="tel:+15121234567" className="flex items-center gap-2 px-8 py-4 min-h-[44px] rounded-full border border-white/20 hover:bg-white/10 transition-colors duration-200 text-base font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
              Get Your Free Quote
            </a>
          </div>
        </section>

        {/* ─── COMPARISON TABLE ─── */}
        <section aria-labelledby="compare-heading" className="py-32 px-6 md:px-12 bg-white/[0.02]">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-20">
              <h2 id="compare-heading" className="text-5xl md:text-7xl font-serif font-light mb-6 tracking-tight">Why us vs. the rest.</h2>
              <p className="text-white/60 text-xl font-light">See the difference between a professional install and a gamble.</p>
            </div>

            <div className="overflow-x-auto rounded-[2rem] border border-white/10">
              <table className="w-full text-left text-sm md:text-base" role="table">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="py-5 px-6 font-medium text-white/60"></th>
                    <th className="py-5 px-6 font-serif text-xl text-center">Aura AV</th>
                    <th className="py-5 px-6 text-center text-white/40 font-light">Gig Workers<br /><span className="text-xs">(TaskRabbit, etc.)</span></th>
                    <th className="py-5 px-6 text-center text-white/40 font-light">Big Box<br /><span className="text-xs">(Best Buy, etc.)</span></th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    "Trained full-time AV pros (no contractors)",
                    "Flat, transparent pricing — no hidden fees",
                    "$1M general liability insurance",
                    "Wall inspection before drilling",
                    "In-wall wire concealment available",
                    "Same-day service available",
                    "Exact appointment times",
                    "We clean up after ourselves",
                    "100% satisfaction guaranteed",
                  ].map((feature, i) => (
                    <tr key={i} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                      <td className="py-4 px-6 text-white/80 font-light">{feature}</td>
                      <td className="py-4 px-6 text-center text-green-400 text-lg">✓</td>
                      <td className="py-4 px-6 text-center text-white/20 text-lg">✗</td>
                      <td className="py-4 px-6 text-center text-white/20 text-lg">{i < 2 || i === 4 ? "✗" : i === 5 ? "✗" : "~"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ─── TESTIMONIALS ─── */}
        <section aria-labelledby="testimonials-heading" className="py-32 px-6 md:px-12 max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-20 items-center">
            <div>
              <h2 id="testimonials-heading" className="text-5xl md:text-7xl font-serif font-light mb-10 leading-[1.1] tracking-tight">Don't just take our word for it.</h2>
              <div className="flex items-center gap-4 mb-12">
                <div className="flex text-yellow-500" aria-hidden="true">
                  {[...Array(5)].map((_, i) => <Star key={i} size={28} fill="currentColor" />)}
                </div>
                <span className="text-3xl font-light tracking-tight">5.0 on Google</span>
              </div>
              <a href="tel:+15121234567" className="flex items-center gap-3 px-8 py-4 min-h-[44px] bg-white text-black rounded-full text-lg font-medium hover:scale-105 transition-transform duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white w-fit">
                Get Your Free Quote
                <ArrowRight size={20} aria-hidden="true" />
              </a>
            </div>

            <div className="space-y-8">
              {[
                {
                  text: "Absolute perfection. They hid every single wire, calibrated my surround sound, and left my living room looking like a magazine cover. Best money I've ever spent.",
                  author: "Marcus T.",
                  location: "Westlake Hills, Austin"
                },
                {
                  text: "Same-day appointment, showed up exactly on time, wore booties to protect the floors, and the TV looks like it grew out of the wall. Can't recommend enough.",
                  author: "Jennifer K.",
                  location: "South Congress, Austin"
                },
                {
                  text: "I called three other companies first. Aura was the only one who gave me a flat price upfront with no BS. The install was flawless. Already referred two neighbors.",
                  author: "David R.",
                  location: "Round Rock"
                }
              ].map((testimonial, i) => (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                  key={i}
                  className="p-8 rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-sm"
                >
                  <Quote className="text-white/20 mb-4" size={32} aria-hidden="true" />
                  <p className="text-lg md:text-xl font-light mb-6 leading-relaxed tracking-tight">"{testimonial.text}"</p>
                  <div>
                    <div className="font-medium">{testimonial.author}</div>
                    <div className="text-white/40 text-sm">{testimonial.location}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── FOUNDER ─── */}
        <section aria-labelledby="founder-heading" className="py-32 px-6 md:px-12 max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row gap-16 items-center">
            <div className="w-full md:w-5/12">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                className="aspect-[4/5] rounded-[2rem] overflow-hidden relative"
              >
                <img
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1974&auto=format&fit=crop"
                  alt="David Chen, Founder and Lead Installer at Aura AV"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-8 left-8">
                  <div className="font-serif text-3xl mb-1">David Chen</div>
                  <div className="text-white/70 font-light tracking-wide">Founder & Lead Installer</div>
                </div>
              </motion.div>
            </div>

            <div className="w-full md:w-7/12">
              <h2 id="founder-heading" className="text-4xl md:text-6xl font-serif font-light mb-8 leading-[1.1] tracking-tight">I'm a real person, and I stand behind every install.</h2>
              <p className="text-white/60 text-xl mb-6 font-light leading-relaxed">
                When you hire Aura AV, you're not getting a random contractor from an app. You're getting a dedicated team of AV perfectionists who've been doing this for over 15 years.
              </p>
              <p className="text-white/60 text-xl mb-12 font-light leading-relaxed">
                We treat your home with the utmost respect — shoes off, tarps down, every wire hidden. We don't leave until the picture is perfect, the sound is dialed in, and you know exactly how to use your new system.
              </p>
              <a href="tel:+15121234567" className="flex items-center gap-3 px-8 py-4 min-h-[44px] bg-white text-black rounded-full text-lg font-medium hover:scale-105 transition-transform duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white w-fit">
                Get Your Free Quote
                <ArrowRight size={20} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* ─── FAQ ─── */}
        <section aria-labelledby="faq-heading" className="py-32 px-6 md:px-12 bg-white/[0.02]">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-20">
              <h2 id="faq-heading" className="text-5xl md:text-7xl font-serif font-light mb-6 tracking-tight">Questions? Answered.</h2>
            </div>

            <div className="space-y-4">
              {[
                {
                  q: "Do I need to provide my own TV mount?",
                  a: "Nope! We include a standard tilting bracket with every installation. If you want a full-motion or specialty mount, we carry those too and can bring one to your appointment. You're also welcome to provide your own."
                },
                {
                  q: "How long does an installation take?",
                  a: "A standard TV mount takes about 30-45 minutes. In-wall wire concealment adds about 30 minutes. Full home theater setups typically take 3-4 hours depending on complexity. We're thorough but efficient."
                },
                {
                  q: "Can you mount on brick, stone, or tile?",
                  a: "Absolutely. We have professional masonry bits and anchors rated for all wall types — drywall, brick, stone, concrete, even outdoor surfaces. No extra charge for standard brick or stone."
                },
                {
                  q: "What areas do you service?",
                  a: "We serve all of Austin and surrounding areas within 30 miles, including Round Rock, Pflugerville, Cedar Park, Lakeway, Buda, Kyle, and Georgetown. Beyond 30 miles we add a small $1/mile trip charge."
                },
                {
                  q: "Do you offer same-day service?",
                  a: "Yes! We offer same-day appointments when available, 7 days a week. Call or text us and we'll let you know our first available slot. Most customers get seen within 24 hours."
                },
                {
                  q: "What payment methods do you accept?",
                  a: "We accept all major credit cards (Visa, Mastercard, Amex, Discover), cash, check, Venmo, and Zelle. Payment is due upon completion — after you're 100% happy."
                },
              ].map((faq, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  className="border border-white/10 rounded-2xl overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between px-6 py-5 text-left text-lg font-medium hover:bg-white/[0.03] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white min-h-[44px]"
                    aria-expanded={openFaq === i}
                  >
                    <span>{faq.q}</span>
                    <ChevronDown size={20} aria-hidden="true" className={`shrink-0 ml-4 transition-transform duration-300 ${openFaq === i ? 'rotate-180' : ''}`} />
                  </button>
                  <div className={`overflow-hidden transition-all duration-300 ${openFaq === i ? 'max-h-96 pb-6' : 'max-h-0'}`}>
                    <p className="px-6 text-white/60 font-light leading-relaxed">{faq.a}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── SERVICE AREAS ─── */}
        <section aria-labelledby="areas-heading" className="py-24 px-6 md:px-12">
          <div className="max-w-4xl mx-auto text-center">
            <h2 id="areas-heading" className="text-4xl md:text-5xl font-serif font-light mb-8 tracking-tight">Serving Greater Austin.</h2>
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {["Downtown Austin", "South Austin", "North Austin", "West Lake", "Tarrytown", "Round Rock", "Pflugerville", "Cedar Park", "Lakeway", "Buda", "Kyle", "Georgetown", "Leander", "Dripping Springs"].map((area) => (
                <span key={area} className="px-4 py-2 rounded-full border border-white/10 text-white/60 text-sm font-light">{area}</span>
              ))}
            </div>
            <a href="tel:+15121234567" className="inline-flex items-center gap-3 px-8 py-4 min-h-[44px] bg-white text-black rounded-full text-lg font-medium hover:scale-105 transition-transform duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
              <Phone size={18} aria-hidden="true" />
              Call (512) 123-4567
            </a>
          </div>
        </section>

      </main>

      {/* ─── FOOTER ─── */}
      <footer role="contentinfo" className="py-12 px-6 md:px-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-xl font-serif tracking-widest uppercase">Aura AV</div>
        <div className="text-white/40 text-sm font-light">© 2026 Aura AV. Austin's #1 TV Mounting Service. All rights reserved.</div>
        <nav aria-label="Social media links" className="flex gap-8 text-sm text-white/60 font-medium">
          <a href="#" className="hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-sm" aria-label="Follow us on Instagram">Instagram</a>
          <a href="#" className="hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-sm" aria-label="See our reviews on Yelp">Yelp</a>
          <a href="#" className="hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-sm" aria-label="See our reviews on Google">Google</a>
        </nav>
      </footer>
    </div>
  );
}
