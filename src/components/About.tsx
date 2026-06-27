"use client";

import { motion } from "framer-motion";
import { Target, Eye, Lightbulb, ArrowRight, Sparkles, Users, Briefcase, Clock, Globe } from "lucide-react";

const infoCards = [
  {
    icon: Lightbulb,
    title: "Our Story",
    desc: "Started Tara Applications in 2017 as a solo practitioner with the goal of launching apps with unique solutions. After several successful apps in the Android market, we launched into the service sector in 2021. Since then, we have been expanding our team with a vision of providing high-quality services to our clients.",
    ring: "ring-secondary-light/20",
    iconBg: "from-secondary-light/15 to-secondary-light/5",
    iconColor: "text-secondary-light",
    gradient: "from-secondary-light/5 via-transparent to-transparent",
  },
  {
    icon: Eye,
    title: "Our Vision",
    desc: "Our vision is to develop profitable businesses and growth for us and our clients through amazing services, high-quality digital products, and digital marketing for brand building and passive income.",
    ring: "ring-primary-light/20",
    iconBg: "from-primary-light/15 to-primary-light/5",
    iconColor: "text-primary-light",
    gradient: "from-primary-light/5 via-transparent to-transparent",
  },
  {
    icon: Target,
    title: "Technology",
    desc: "With time we expand our technology exponentially. Started with developing our own APIs, now we are a FULL STACK IT service provider covering almost everything in the world of Information and Technology.",
    ring: "ring-secondary-light/20",
    iconBg: "from-secondary-light/15 to-secondary-light/5",
    iconColor: "text-secondary-light",
    gradient: "from-secondary-light/5 via-transparent to-transparent",
  },
];

const miniStats = [
  { icon: Users, value: "20+", label: "Team Members" },
  { icon: Globe, value: "1200+", label: "Global Clients" },
  { icon: Briefcase, value: "2500+", label: "Projects Done" },
  { icon: Clock, value: "10+", label: "Years Experience" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
};

export default function About() {
  return (
    <section id="about" className="section-padding relative overflow-hidden section-light">
      <div className="absolute inset-0 bg-gradient-to-b from-secondary-light/[0.03] via-transparent to-primary-light/[0.02]" />
      <div className="absolute inset-0">
        <div className="absolute top-20 right-0 w-[400px] h-[400px] bg-secondary-light/8 rounded-full blur-[140px]" />
        <div className="absolute bottom-20 left-0 w-[350px] h-[350px] bg-primary-light/6 rounded-full blur-[120px]" />
      </div>
      <div className="absolute inset-0 opacity-[0.01]">
        <div className="w-full h-full" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #729EDB 1px, transparent 0)`,
          backgroundSize: "48px 48px"
        }} />
      </div>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border/60 to-transparent" />

      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 glass rounded-full text-sm text-blue mb-6 border border-secondary-light/15 mx-auto">
            <Sparkles className="w-3.5 h-3.5" />
            About Us
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mt-4 mb-6 tracking-tight">
            Who We <span className="text-blue">Are</span>
          </h2>
          <p className="text-foreground-secondary max-w-3xl mx-auto text-lg">
            Founded by <span className="text-blue font-semibold">Aman Deep Saxena</span> in 2017, Tara Applications has grown
            from a solo venture into a full-stack IT solutions company delivering
            excellence globally.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-5"
          >
            {infoCards.map((card) => (
              <motion.div
                key={card.title}
                variants={cardVariants}
                className={`group relative glass-card-light rounded-2xl p-8 hover:ring-1 ${card.ring} transition-all duration-500 hover:translate-x-1`}
              >
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${card.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                <div className="relative flex items-start gap-5">
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${card.iconBg} flex items-center justify-center flex-shrink-0 ring-1 ring-white/5 group-hover:scale-110 transition-transform duration-300 ${card.iconColor}`}
                  >
                    <card.icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className={`text-xl font-semibold mb-3 ${card.iconColor} group-hover:brightness-125 transition-all`}>
                      {card.title}
                    </h3>
                    <p className="text-foreground-secondary/80 leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-br from-secondary-light/30 via-primary-light/20 to-secondary-light/30 rounded-[20px] blur-xl opacity-70" />
              <div className="relative rounded-[18px] overflow-hidden ring-1 ring-white/10">
                <div className="h-[460px] relative">
                  <img
                    src="https://static.wixstatic.com/media/ffb04c_b7a67b333d494c7f9ea7e7478e0abba1~mv2.jpeg/v1/fill/w_600,h_600,al_c,q_80,enc_avif,quality_auto/ffb04c_b7a67b333d494c7f9ea7e7478e0abba1~mv2.jpeg"
                    alt="Aman Deep Saxena"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/10 to-transparent" />

                  <div className="absolute top-4 right-4 flex gap-2">
                    <span className="px-3 py-1 glass rounded-full text-xs text-blue border border-secondary-light/20 backdrop-blur-xl">
                      Founder
                    </span>
                    <span className="px-3 py-1 glass rounded-full text-xs text-primary-light border border-primary-light/20 backdrop-blur-xl">
                      CEO
                    </span>
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <div className="glass rounded-xl p-5 backdrop-blur-xl border border-white/10">
                      <h3 className="text-xl font-bold mb-0.5">Aman Deep Saxena</h3>
                      <p className="text-blue text-sm font-medium mb-2">
                        Founder & Lead Technologist
                      </p>
                      <p className="text-foreground-secondary/70 text-sm leading-relaxed">
                        Technology professional with experience across digital
                        products, platforms, and growth systems.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4">
              {miniStats.map((stat) => (
                <div
                  key={stat.label}
                  className="group glass-card-light rounded-xl p-4 text-center hover:ring-1 hover:ring-secondary-light/20 transition-all duration-300 hover:-translate-y-0.5"
                >
                  <div className="w-9 h-9 mx-auto mb-2 rounded-lg bg-gradient-to-br from-secondary-light/15 to-secondary-light/5 flex items-center justify-center ring-1 ring-secondary-light/10 group-hover:scale-110 transition-transform duration-300">
                    <stat.icon className="w-4 h-4 text-secondary-light" />
                  </div>
                  <div className="text-xl font-black text-blue mb-0.5">
                    {stat.value}
                  </div>
                  <div className="text-[11px] text-foreground-secondary/60 uppercase tracking-wider">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-secondary-light hover:bg-secondary text-background font-semibold rounded-xl transition-all hover:shadow-2xl hover:shadow-secondary-light/30 group"
          >
            Work With Us
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
