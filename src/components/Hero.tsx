"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Shield, Zap, ChevronDown, Star, Users } from "lucide-react";

const floatingItems = [
  { id: "shield", icon: Shield, delay: 0, x: "12%", y: "18%", size: 18, color: "text-blue/25" },
  { id: "zap", icon: Zap, delay: 1, x: "88%", y: "22%", size: 14, color: "text-blue/20" },
  { id: "star", icon: Star, delay: 2, x: "8%", y: "72%", size: 12, color: "text-blue/20" },
  { id: "sparkles", icon: Sparkles, delay: 0.5, x: "92%", y: "68%", size: 16, color: "text-blue/20" },
];

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden section-dark">
      <div className="absolute inset-0 bg-gradient-to-b from-secondary-light/[0.12] via-secondary/[0.04] to-background" />
      <div className="absolute inset-0 bg-gradient-to-r from-secondary/[0.06] via-transparent to-secondary-light/[0.06]" />
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-secondary-light/20 rounded-full blur-[180px] animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-secondary/15 rounded-full blur-[140px] animate-float-slow" style={{ animationDelay: "-4s" }} />
        <div className="absolute top-1/3 right-1/3 w-[350px] h-[350px] bg-secondary-light/12 rounded-full blur-[120px] animate-float" style={{ animationDelay: "-2s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-secondary-light/8 rounded-full blur-[200px]" />
      </div>

      <div className="absolute inset-0 opacity-[0.015]">
        <div className="w-full h-full" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #729EDB 1px, transparent 0)`,
          backgroundSize: "40px 40px"
        }} />
      </div>

      {floatingItems.map((item) => (
        <motion.div
          key={item.id}
          className={`absolute ${item.color}`}
          style={{ left: item.x, top: item.y }}
          animate={{ y: [0, -15, 0], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 4, delay: item.delay, repeat: Infinity, ease: "easeInOut" }}
        >
          <item.icon size={item.size} />
        </motion.div>
      ))}

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 glass rounded-full text-sm text-blue mb-8 border border-secondary-light/20">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Premium Digital Solutions</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black leading-[1.1] mb-6 tracking-tight">
              Generate More{" "}
              <span className="text-blue">Leads</span> With Smart Digital Solutions
            </h1>

            <p className="text-lg sm:text-xl text-foreground-secondary leading-relaxed mb-10 max-w-xl">
              From concept to launch — we craft stunning apps, websites, and
              AI-driven lead generation systems that fuel real business growth.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#contact"
                className="group px-8 py-4 bg-secondary-light hover:bg-secondary text-background font-semibold rounded-xl transition-all hover:shadow-2xl hover:shadow-secondary-light/30 flex items-center justify-center gap-2 text-lg"
              >
                Grow Your Business
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#services"
                className="px-8 py-4 glass hover:bg-surface-light text-foreground font-medium rounded-xl transition-all border border-border hover:border-secondary-light/30 flex items-center justify-center gap-2 text-lg"
              >
                Explore Services
              </a>
            </div>

            <div className="flex items-center gap-6 mt-10 pt-8 border-t border-border/40">
              <div className="flex items-center gap-2 text-sm text-foreground-secondary/70">
                <Shield className="w-4 h-4 text-blue" />
                <span>Secure & Reliable</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-foreground-secondary/70">
                <Zap className="w-4 h-4 text-blue" />
                <span>Fast Delivery</span>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="mt-6 flex items-center gap-6 text-xs text-foreground-secondary/40"
            >
              <span className="flex items-center gap-1.5">
                <Star className="w-3.5 h-3.5 fill-secondary-light text-secondary-light" />
                <Star className="w-3.5 h-3.5 fill-secondary-light text-secondary-light" />
                <Star className="w-3.5 h-3.5 fill-secondary-light text-secondary-light" />
                <Star className="w-3.5 h-3.5 fill-secondary-light text-secondary-light" />
                <Star className="w-3.5 h-3.5 fill-secondary-light text-secondary-light" />
                <span className="ml-1">4.9/5</span>
              </span>
              <span className="w-px h-4 bg-border/40" />
              <span className="flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5" />
                1200+ Global Clients
              </span>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:block relative"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-secondary-light/20 via-primary-light/10 to-transparent rounded-[24px] blur-2xl" />
              <div className="relative glass rounded-2xl p-1 border border-border/40">
                <div className="relative rounded-xl overflow-hidden bg-gradient-to-br from-background-alt to-background">
                  <div className="absolute top-0 left-0 right-0 h-8 bg-surface-light/80 backdrop-blur-sm flex items-center px-4 gap-1.5 border-b border-border/40">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
                    <div className="ml-4 text-[10px] text-foreground-secondary/40 font-mono">taraapplications.com</div>
                  </div>

                  <div className="pt-10 p-6">
                    <svg viewBox="0 0 420 380" className="w-full h-auto">
                      <defs>
                        <linearGradient id="bgGrad" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor="#729EDB" stopOpacity="0.08" />
                          <stop offset="50%" stopColor="#DC369C" stopOpacity="0.04" />
                          <stop offset="100%" stopColor="#729EDB" stopOpacity="0.08" />
                        </linearGradient>
                        <linearGradient id="cardGrad1" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor="#729EDB" stopOpacity="0.25" />
                          <stop offset="100%" stopColor="#729EDB" stopOpacity="0.05" />
                        </linearGradient>
                        <linearGradient id="cardGrad2" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor="#DC369C" stopOpacity="0.2" />
                          <stop offset="100%" stopColor="#DC369C" stopOpacity="0.04" />
                        </linearGradient>
                        <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor="#729EDB" stopOpacity="0.3" />
                          <stop offset="100%" stopColor="#DC369C" stopOpacity="0.1" />
                        </linearGradient>
                        <filter id="softGlow">
                          <feGaussianBlur stdDeviation="4" result="blur" />
                          <feComposite in="SourceGraphic" in2="blur" operator="over" />
                        </filter>
                      </defs>

                      <rect x="0" y="0" width="420" height="380" rx="20" fill="url(#bgGrad)" />

                      <g opacity="0.04">
                        <circle cx="80" cy="80" r="140" fill="#729EDB" filter="url(#softGlow)" />
                        <circle cx="340" cy="300" r="100" fill="#DC369C" filter="url(#softGlow)" />
                      </g>

                      <text x="28" y="32" fill="#729EDB" fontSize="9" fontFamily="sans-serif" fontWeight="700" letterSpacing="2" opacity="0.4">DIGITAL ECOSYSTEM</text>

                      <rect x="28" y="50" width="175" height="95" rx="12" fill="url(#cardGrad1)" stroke="rgba(114,158,219,0.12)" strokeWidth="1" />
                      <rect x="42" y="64" width="32" height="32" rx="8" fill="rgba(114,158,219,0.12)" />
                      <rect x="46" y="68" width="24" height="24" rx="4" fill="#729EDB" opacity="0.25" />
                      <rect x="50" y="72" width="16" height="16" rx="3" fill="#729EDB" opacity="0.4" />
                      <text x="84" y="84" fill="#fafafa" fontSize="12" fontFamily="sans-serif" fontWeight="700">App Development</text>
                      <text x="84" y="100" fill="#a0a0b8" fontSize="9" fontFamily="sans-serif" opacity="0.5">Native iOS &amp; Android</text>
                      <rect x="42" y="116" width="70" height="18" rx="5" fill="rgba(114,158,219,0.12)" />
                      <text x="77" y="128" fill="#729EDB" fontSize="8" fontFamily="sans-serif" fontWeight="700" textAnchor="middle">200+ Apps</text>

                      <rect x="217" y="50" width="175" height="95" rx="12" fill="url(#cardGrad2)" stroke="rgba(220,54,156,0.1)" strokeWidth="1" />
                      <rect x="231" y="64" width="32" height="32" rx="8" fill="rgba(220,54,156,0.1)" />
                      <rect x="237" y="70" width="20" height="20" rx="6" fill="#DC369C" opacity="0.2" />
                      <line x1="237" y1="80" x2="257" y2="80" stroke="#DC369C" strokeWidth="2" strokeOpacity="0.3" strokeLinecap="round" />
                      <line x1="237" y1="85" x2="252" y2="85" stroke="#DC369C" strokeWidth="2" strokeOpacity="0.2" strokeLinecap="round" />
                      <line x1="237" y1="90" x2="247" y2="90" stroke="#DC369C" strokeWidth="2" strokeOpacity="0.15" strokeLinecap="round" />
                      <text x="273" y="84" fill="#fafafa" fontSize="12" fontFamily="sans-serif" fontWeight="700">Lead Generation</text>
                      <text x="273" y="100" fill="#a0a0b8" fontSize="9" fontFamily="sans-serif" opacity="0.5">AI-powered outreach</text>
                      <rect x="231" y="116" width="70" height="18" rx="5" fill="rgba(220,54,156,0.1)" />
                      <text x="266" y="128" fill="#DC369C" fontSize="8" fontFamily="sans-serif" fontWeight="700" textAnchor="middle">500+ Campaigns</text>

                      <rect x="28" y="160" width="364" height="80" rx="12" fill="rgba(114,158,219,0.03)" stroke="rgba(114,158,219,0.08)" strokeWidth="1" />
                      <circle cx="60" cy="200" r="24" fill="none" stroke="#729EDB" strokeOpacity="0.15" strokeWidth="1.5" />
                      <circle cx="60" cy="200" r="16" fill="none" stroke="#DC369C" strokeOpacity="0.2" strokeWidth="1.5" strokeDasharray="4 3" />
                      <circle cx="60" cy="200" r="8" fill="#729EDB" opacity="0.2" />
                      <text x="98" y="194" fill="#fafafa" fontSize="14" fontFamily="sans-serif" fontWeight="800">2500+ Projects</text>
                      <text x="98" y="212" fill="#a0a0b8" fontSize="10" fontFamily="sans-serif" opacity="0.5">Delivered across 20+ countries</text>
                      <rect x="290" y="184" width="88" height="28" rx="8" fill="rgba(114,158,219,0.1)" stroke="rgba(114,158,219,0.15)" strokeWidth="1" />
                      <text x="334" y="202" fill="#729EDB" fontSize="10" fontFamily="sans-serif" fontWeight="800" textAnchor="middle">10+ Years</text>

                      <rect x="28" y="255" width="105" height="75" rx="10" fill="rgba(114,158,219,0.04)" stroke="rgba(114,158,219,0.08)" strokeWidth="1" />
                      <text x="80" y="282" fill="#729EDB" fontSize="22" fontFamily="sans-serif" fontWeight="900" textAnchor="middle">99%</text>
                      <text x="80" y="300" fill="#a0a0b8" fontSize="9" fontFamily="sans-serif" opacity="0.5" textAnchor="middle">Client Satisfaction</text>

                      <rect x="147" y="255" width="105" height="75" rx="10" fill="rgba(220,54,156,0.04)" stroke="rgba(220,54,156,0.08)" strokeWidth="1" />
                      <text x="199" y="282" fill="#DC369C" fontSize="22" fontFamily="sans-serif" fontWeight="900" textAnchor="middle">24/7</text>
                      <text x="199" y="300" fill="#a0a0b8" fontSize="9" fontFamily="sans-serif" opacity="0.5" textAnchor="middle">Support Available</text>

                      <rect x="266" y="255" width="126" height="75" rx="10" fill="url(#cardGrad1)" stroke="rgba(114,158,219,0.1)" strokeWidth="1" />
                      <text x="329" y="282" fill="#729EDB" fontSize="22" fontFamily="sans-serif" fontWeight="900" textAnchor="middle">150+</text>
                      <text x="329" y="300" fill="#a0a0b8" fontSize="9" fontFamily="sans-serif" opacity="0.5" textAnchor="middle">5-Star Reviews</text>

                      <circle cx="392" cy="18" r="10" fill="none" stroke="#729EDB" strokeOpacity="0.1" strokeWidth="1" />
                      <circle cx="392" cy="18" r="6" fill="none" stroke="#DC369C" strokeOpacity="0.15" strokeWidth="1" strokeDasharray="2 2" />

                      <rect x="28" y="345" width="364" height="1" fill="url(#ringGrad)" opacity="0.3" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-5 h-5 text-foreground-secondary/30" />
      </div>
    </section>
  );
}
