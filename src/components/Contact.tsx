"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Send, ArrowRight, Phone, Sparkles, MessageCircle } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="section-padding relative overflow-hidden bg-white">
      <div className="absolute inset-0">
        <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-blue-100/50 rounded-full blur-[160px]" />
        <div className="absolute bottom-1/3 left-1/4 w-[300px] h-[300px] bg-pink-100/50 rounded-full blur-[120px]" />
      </div>

      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-50 border border-blue-200 rounded-full text-sm text-blue-600 mb-6 mx-auto">
            <Sparkles className="w-3.5 h-3.5" />
            Contact Us
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mt-4 mb-6 tracking-tight text-gray-900">
            Let&apos;s Build Something{" "}
            <span className="text-[#729EDB]">Amazing</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            Ready to start your next project? Reach out and let&apos;s discuss how we
            can help bring your ideas to life.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-5"
          >
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0 ring-1 ring-blue-100">
                  <Mail className="w-5 h-5 text-[#729EDB]" />
                </div>
                <div>
                  <p className="text-xs text-gray-400 mb-1 font-medium uppercase tracking-wider">Email</p>
                  <a
                    href="mailto:contact@taraapplications.com"
                    className="text-gray-700 hover:text-[#729EDB] transition-colors font-medium text-sm"
                  >
                    contact@taraapplications.com
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-pink-50 flex items-center justify-center flex-shrink-0 ring-1 ring-pink-100">
                  <MapPin className="w-5 h-5 text-[#DC369C]" />
                </div>
                <div>
                  <p className="text-xs text-gray-400 mb-1 font-medium uppercase tracking-wider">Location</p>
                  <p className="text-gray-700 font-medium text-sm">New Delhi, India</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0 ring-1 ring-blue-100">
                  <Phone className="w-5 h-5 text-[#729EDB]" />
                </div>
                <div>
                  <p className="text-xs text-gray-400 mb-1 font-medium uppercase tracking-wider">Phone</p>
                  <a
                    href="tel:+919999999999"
                    className="text-gray-700 hover:text-[#729EDB] transition-colors font-medium text-sm"
                  >
                    +91 99999 99999
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 text-center shadow-sm border border-gray-100">
              <MessageCircle className="w-6 h-6 text-[#729EDB] mx-auto mb-3" />
              <p className="text-sm text-gray-500 mb-5 font-medium">
                Connect with us on social media
              </p>
              <div className="flex justify-center gap-3">
                {[
                  { name: "Facebook", url: "https://www.facebook.com/taraapplications" },
                  { name: "Instagram", url: "https://instagram.com/tara_applications" },
                  { name: "LinkedIn", url: "https://www.linkedin.com/in/amansaxenatara/" },
                ].map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-lg bg-gray-50 border border-gray-200 flex items-center justify-center text-gray-400 hover:text-[#729EDB] hover:border-[#729EDB]/30 hover:bg-blue-50 transition-all hover:-translate-y-0.5"
                  >
                    <svg className="w-4.5 h-4.5" viewBox="0 0 24 24" fill="currentColor">
                      {social.name === "Facebook" && (
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                      )}
                      {social.name === "Instagram" && (
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                      )}
                      {social.name === "LinkedIn" && (
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                      )}
                    </svg>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-2xl p-12 text-center shadow-sm border border-gray-100"
              >
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-green-50 flex items-center justify-center ring-1 ring-green-200">
                  <Send className="w-8 h-8 text-green-500" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-gray-900">Message Sent!</h3>
                <p className="text-gray-500 mb-8">
                  We&apos;ve received your message and will get back to you within 24 hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-8 py-3 bg-[#729EDB] hover:bg-[#5a8ad5] text-white font-semibold rounded-xl transition-all hover:shadow-lg"
                >
                  Send Another Message
                </button>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 space-y-6"
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm text-gray-500 mb-2 font-medium">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="John Doe"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#729EDB] focus:ring-2 focus:ring-blue-100 transition-all text-gray-900 placeholder:text-gray-300"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-500 mb-2 font-medium">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="john@example.com"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#729EDB] focus:ring-2 focus:ring-blue-100 transition-all text-gray-900 placeholder:text-gray-300"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-gray-500 mb-2 font-medium">
                    Service Interested In
                  </label>
                  <select
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#729EDB] focus:ring-2 focus:ring-blue-100 transition-all text-gray-900"
                  >
                    <option value="">Select a service</option>
                    <option>App Development</option>
                    <option>Web Development</option>
                    <option>Game Development</option>
                    <option>App Store Optimization</option>
                    <option>B2B Lead Generation</option>
                    <option>Email Marketing</option>
                    <option>Custom NFT Designing</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-gray-500 mb-2 font-medium">
                    Project Details
                  </label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Tell us about your project, goals, and timeline..."
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#729EDB] focus:ring-2 focus:ring-blue-100 transition-all text-gray-900 placeholder:text-gray-300 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-[#729EDB] hover:bg-[#5a8ad5] text-white font-bold rounded-xl transition-all hover:shadow-xl hover:shadow-blue-200/50 flex items-center justify-center gap-2 text-base group tracking-wide cursor-pointer"
                >
                  Send Message
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
