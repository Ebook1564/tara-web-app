"use client";

import { motion } from "framer-motion";
import { Users, Briefcase, Clock, Globe } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const stats = [
  { icon: Users, value: 20, suffix: "+", label: "Team Members" },
  { icon: Briefcase, value: 2500, suffix: "+", label: "Projects Completed" },
  { icon: Clock, value: 10, suffix: "+", label: "Years Experience" },
  { icon: Globe, value: 1200, suffix: "+", label: "Global Clients" },
];

function CountUp({ end, suffix }: { end: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 2000;
          const steps = 60;
          const increment = end / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= end) {
              setCount(end);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section className="relative py-28 overflow-hidden section-dark">
      <div className="absolute inset-0 bg-gradient-to-r from-secondary-light/[0.05] via-primary-light/[0.03] to-secondary/[0.05]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-secondary-light/[0.08] via-transparent to-transparent" />
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-secondary-light/6 rounded-full blur-[180px]" />
      </div>
      <div className="absolute inset-0 opacity-[0.012]">
        <div className="w-full h-full" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #729EDB 1px, transparent 0)`,
          backgroundSize: "40px 40px"
        }} />
      </div>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border/60 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border/60 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              className="text-center group"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-b from-secondary-light/10 to-transparent rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-secondary-light/15 to-secondary-light/5 flex items-center justify-center group-hover:scale-110 transition-all duration-500 ring-1 ring-secondary-light/10 group-hover:ring-secondary-light/30 shadow-lg shadow-black/10">
                  <stat.icon className="w-7 h-7 text-secondary-light" />
                </div>
              </div>
              <div className="text-4xl sm:text-5xl lg:text-6xl font-black text-blue mb-3 tracking-tight">
                <CountUp end={stat.value} suffix={stat.suffix} />
              </div>
              <div className="h-px w-12 mx-auto bg-gradient-to-r from-transparent via-secondary-light/30 to-transparent mb-3" />
              <div className="text-sm text-foreground-secondary/60 uppercase tracking-[0.15em] font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
