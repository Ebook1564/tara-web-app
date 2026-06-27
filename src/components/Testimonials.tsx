"use client";

import { motion } from "framer-motion";
import { Star, Quote, Sparkles } from "lucide-react";

const testimonials = [
  {
    name: "Martian Higginson",
    role: "CEO, TechVentures",
    location: "UK",
    initials: "MH",
    image: "https://i.pravatar.cc/150?u=martian",
    text: "It was easy to work with, they understand the customer needs and do their best to help. I will definitely work again with them and follow his advice.",
    rating: 5,
  },
  {
    name: "Sarah Chen",
    role: "CTO, InnovateHub",
    location: "Singapore",
    initials: "SC",
    image: "https://i.pravatar.cc/150?u=sarah",
    text: "Exceptional full-stack development work. The team delivered our web platform ahead of schedule with impeccable code quality. Highly recommended.",
    rating: 5,
  },
  {
    name: "James Mitchell",
    role: "Founder, LaunchPad",
    location: "USA",
    initials: "JM",
    image: "https://i.pravatar.cc/150?u=james",
    text: "Tara Applications transformed our mobile app presence. The ASO optimization increased our organic downloads by 300% in just 3 months. Outstanding results!",
    rating: 5,
  },
  {
    name: "Priya Sharma",
    role: "Director, WebCraft",
    location: "India",
    initials: "PS",
    image: "https://i.pravatar.cc/150?u=priya",
    text: "Professional, responsive, and technically brilliant. They built our entire e-commerce platform from scratch. The attention to detail was remarkable.",
    rating: 5,
  },
  {
    name: "Alex Johnson",
    role: "VP Product, ScaleUp",
    location: "Canada",
    initials: "AJ",
    image: "https://i.pravatar.cc/150?u=alex",
    text: "The team at Tara Applications didn't just build what we asked for — they improved on it. Their proactive suggestions saved us months of iteration.",
    rating: 5,
  },
  {
    name: "Emily Rodriguez",
    role: "Founder, Bloom Studio",
    location: "Australia",
    initials: "ER",
    image: "https://i.pravatar.cc/150?u=emily",
    text: "Working with Tara was a game-changer for our startup. They delivered a polished product that exceeded our expectations, on time and on budget.",
    rating: 5,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export default function Testimonials() {
  return (
    <section id="testimonials" className="section-padding relative overflow-hidden section-dark">
      <div className="absolute inset-0 bg-gradient-to-b from-secondary-light/[0.04] via-transparent to-background" />
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] bg-secondary-light/6 rounded-full blur-[160px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] bg-primary-light/5 rounded-full blur-[120px]" />
      </div>
      <div className="absolute inset-0 opacity-[0.01]">
        <div className="w-full h-full" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #729EDB 1px, transparent 0)`,
          backgroundSize: "45px 45px"
        }} />
      </div>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border/60 to-transparent" />

      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 glass rounded-full text-sm text-blue mb-6 border border-secondary-light/15 mx-auto">
            <Sparkles className="w-3.5 h-3.5" />
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mt-4 mb-6 tracking-tight">
            What Our <span className="text-blue">Clients Say</span>
          </h2>
          <p className="text-foreground-secondary max-w-2xl mx-auto text-lg">
            Don&apos;t just take our word for it — hear from the people we&apos;ve worked with.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6"
        >
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              variants={cardVariants}
              className="group relative glass-card rounded-2xl p-6 hover:-translate-y-1 transition-all duration-500 cursor-default"
            >
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: i % 2 === 0
                    ? "radial-gradient(ellipse at top right, rgba(114,158,219,0.06), transparent 70%)"
                    : "radial-gradient(ellipse at top right, rgba(220,54,156,0.05), transparent 70%)",
                }}
              />

              <Quote
                className="absolute top-4 right-4 w-6 h-6"
                style={{ color: i % 2 === 0 ? "rgba(114,158,219,0.08)" : "rgba(220,54,156,0.08)" }}
              />

              <div className="relative z-10">
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star
                      key={j}
                      className="w-3.5 h-3.5"
                      style={{
                        fill: i % 2 === 0 ? "#729EDB" : "#DC369C",
                        color: i % 2 === 0 ? "#729EDB" : "#DC369C",
                      }}
                    />
                  ))}
                </div>

                <p className="text-foreground-secondary/90 leading-relaxed mb-6 text-sm">
                  &ldquo;{t.text}&rdquo;
                </p>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0 ring-2 ring-white/10">
                    <img src={t.image} alt={t.name} className="w-full h-full object-cover" loading="lazy" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-sm text-foreground truncate">{t.name}</p>
                    <p className="text-xs text-foreground-secondary/60 truncate">{t.role}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <div className="glass inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm text-foreground-secondary/70 border border-border/40 hover:border-secondary-light/20 transition-colors">
            <Star className="w-4 h-4 fill-secondary-light text-secondary-light" />
            <span>Rated 5/5 by our global clients</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
