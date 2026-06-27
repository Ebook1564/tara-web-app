"use client";

import { motion } from "framer-motion";
import {
  Smartphone,
  Globe,
  Gamepad2,
  Search,
  Users,
  Mail,
  Palette,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const services = [
  {
    icon: Smartphone,
    title: "App Development",
    description:
      "Native Android & iOS apps with stunning UI/UX, robust architecture, and seamless performance tailored to your business needs.",
    ring: "ring-secondary-light/30",
    iconBg: "from-secondary-light/15 to-secondary-light/5",
    iconColor: "text-secondary-light",
  },
  {
    icon: Globe,
    title: "Web Development",
    description:
      "Full-stack web solutions — from responsive frontends to scalable backends, APIs, databases, and cloud infrastructure.",
    ring: "ring-secondary-light/30",
    iconBg: "from-secondary-light/15 to-secondary-light/5",
    iconColor: "text-secondary-light",
  },
  {
    icon: Gamepad2,
    title: "Game Development",
    description:
      "Custom game development from concept to launch — 2D/3D, multiplayer, and immersive experiences within budget.",
    ring: "ring-primary-light/30",
    iconBg: "from-primary-light/15 to-primary-light/5",
    iconColor: "text-primary-light",
  },
  {
    icon: Search,
    title: "App Store Optimization",
    description:
      "Boost rankings & organic downloads. Keyword optimization, metadata, visuals & conversion rate optimization.",
    ring: "ring-secondary-light/30",
    iconBg: "from-secondary-light/15 to-secondary-light/5",
    iconColor: "text-secondary-light",
  },
  {
    icon: Users,
    title: "B2B Lead Generation",
    description:
      "Targeted B2B lead generation strategies that fill your pipeline with high-quality, conversion-ready prospects.",
    ring: "ring-primary-light/30",
    iconBg: "from-primary-light/15 to-primary-light/5",
    iconColor: "text-primary-light",
  },
  {
    icon: Mail,
    title: "Email Marketing",
    description:
      "Data-driven email campaigns that nurture leads and drive ROI. Strategy, copy, design & automation included.",
    ring: "ring-secondary-light/30",
    iconBg: "from-secondary-light/15 to-secondary-light/5",
    iconColor: "text-secondary-light",
  },
  {
    icon: Palette,
    title: "Custom NFT Designing",
    description:
      "End-to-end NFT design and development — from unique digital art to marketplace deployment and smart contracts.",
    ring: "ring-primary-light/30",
    iconBg: "from-primary-light/15 to-primary-light/5",
    iconColor: "text-primary-light",
  },
  {
    icon: Users,
    title: "Free Consultancy",
    description:
      "Get expert advice on your mobile strategy, tech stack, and roadmap — completely free, no strings attached.",
    ring: "ring-secondary-light/30",
    iconBg: "from-secondary-light/15 to-secondary-light/5",
    iconColor: "text-secondary-light",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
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

export default function Services() {
  return (
    <section id="services" className="section-padding relative overflow-hidden bg-white">
      <div className="absolute inset-0 bg-gradient-to-b from-secondary-light/[0.04] via-transparent to-primary-light/[0.02]" />
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-secondary-light/10 rounded-full blur-[140px]" />
        <div className="absolute bottom-0 left-0 w-[350px] h-[350px] bg-primary-light/8 rounded-full blur-[120px]" />
      </div>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />

      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/80 border border-gray-200/60 backdrop-blur-sm rounded-full text-sm text-blue mb-6 shadow-sm mx-auto">
            <Sparkles className="w-3.5 h-3.5" />
            What We Do
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mt-4 mb-6 tracking-tight text-gray-900">
            Comprehensive{" "}
            <span className="text-blue">Digital Services</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            End-to-end solutions across the entire technology landscape — from
            ideation to deployment and growth.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={cardVariants}
              className={`group relative bg-white rounded-2xl p-6 hover:ring-1 ${service.ring} transition-all duration-500 cursor-pointer hover:translate-y-[-4px] shadow-sm hover:shadow-lg border border-gray-100`}
            >
              <div
                className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${service.iconBg} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
              />

              <div className="relative z-10">
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.iconBg} flex items-center justify-center mb-5 ${service.iconColor} ring-1 ring-gray-200 group-hover:scale-110 transition-transform duration-300`}
                >
                  <service.icon className="w-6 h-6" />
                </div>

                <h3 className="text-lg font-semibold mb-3 text-gray-800 group-hover:text-blue transition-colors">
                  {service.title}
                </h3>

                <p className="text-sm text-gray-500 leading-relaxed">
                  {service.description}
                </p>

                <div className="mt-5 flex items-center gap-1 text-blue text-sm font-medium opacity-0 group-hover:opacity-100 transition-all translate-y-1 group-hover:translate-y-0">
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white border border-gray-200 hover:border-secondary-light/30 rounded-xl transition-all text-gray-600 hover:text-blue shadow-sm hover:shadow-md group"
          >
            <span>Need a Custom Solution?</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
