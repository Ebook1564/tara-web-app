const LOGO_URL =
  "https://static.wixstatic.com/media/3c5828_4060e86d9e7a4ccba4bdf84bc81b9c91~mv2.png/v1/fill/w_65,h_64,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/company%20logo%20TRANSPARENT1.png";

const footerLinks = {
  Services: [
    "App Development",
    "Web Development",
    "Game Development",
    "App Store Optimization",
  ],
  Company: ["About Us", "Testimonials", "Contact Us", "Privacy Policy"],
  Support: ["Free Consultancy", "FAQ", "Blog", "Careers"],
};

export default function Footer() {
  return (
    <footer className="relative border-t border-border/40 section-dark">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/[0.02] via-transparent to-background" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          <div className="lg:col-span-2">
            <a href="#home" className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center overflow-hidden ring-1 ring-primary/20 p-1">
                <img
                  src={LOGO_URL}
                  alt="Tara Applications"
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="text-lg font-bold">
                <span className="logo-text">TARA</span>{" "}
                <span className="logo-sub font-normal tracking-wider text-sm">
                  APPLICATIONS
                </span>
              </span>
            </a>
            <p className="text-foreground-secondary/50 text-sm leading-relaxed max-w-sm mb-6">
              Premium full-stack development, app development, and digital
              solutions. We turn your ideas into powerful digital products.
            </p>
            <div className="flex gap-3">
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
                  className="w-9 h-9 rounded-lg glass hover:bg-surface-light flex items-center justify-center transition-all hover:scale-110 border border-border/40 group"
                >
                  <svg className="w-4 h-4 text-foreground-secondary/50 group-hover:text-primary transition-colors" viewBox="0 0 24 24" fill="currentColor">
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

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-sm font-semibold text-foreground-secondary/80 mb-4 uppercase tracking-wider">
                {title}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href={`#${link.toLowerCase().replace(/\s+/g, "-")}`}
                      className="text-sm text-foreground-secondary/50 hover:text-primary transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-border/40 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-foreground-secondary/40">
            &copy; {new Date().getFullYear()} Tara Applications. All rights
            reserved.
          </p>
          <p className="text-xs text-foreground-secondary/40">
            Made with passion in New Delhi, India
          </p>
        </div>
      </div>
    </footer>
  );
}
