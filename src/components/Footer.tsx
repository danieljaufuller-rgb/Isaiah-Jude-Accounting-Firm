export function Footer() {
  return (
    <footer id="contact" className="bg-navy" style={{ paddingTop: 80, paddingBottom: 40 }}>
      <div className="container-main">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {/* Left Column - Logo & Address */}
          <div>
            <h3 className="font-serif text-2xl text-cream mb-2">Isaiah Jude</h3>
            <p className="font-sans text-[0.8rem] text-[rgba(248,245,240,0.55)] mb-6">
              Accounting & Financial Services Consultancy
            </p>
            <p className="font-sans text-sm text-[rgba(248,245,240,0.55)] leading-relaxed">
              Level 14, 353 Wentworth St<br />
              Sydney NSW
            </p>
          </div>

          {/* Center Column - Quick Links */}
          <div>
            <h4 className="font-sans text-xs font-medium uppercase tracking-[0.12em] text-gold mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {['Services', 'About', 'Insights', 'Contact'].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="font-sans text-sm text-[rgba(248,245,240,0.55)] hover:text-gold transition-colors duration-200"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column - Contact */}
          <div>
            <h4 className="font-sans text-xs font-medium uppercase tracking-[0.12em] text-gold mb-6">
              Contact
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:+61291934700"
                  className="font-sans text-sm text-[rgba(248,245,240,0.55)] hover:text-gold transition-colors duration-200"
                >
                  +61 2 9193 4700
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@isaiahjude.com.au"
                  className="font-sans text-sm text-[rgba(248,245,240,0.55)] hover:text-gold transition-colors duration-200"
                >
                  hello@isaiahjude.com.au
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          className="mt-16 pt-6 flex flex-col md:flex-row justify-between items-center gap-4"
          style={{ borderTop: '1px solid rgba(201, 166, 107, 0.15)' }}
        >
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#"
              className="font-sans text-xs text-[rgba(248,245,240,0.55)] hover:text-gold transition-colors duration-200"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="font-sans text-xs text-[rgba(248,245,240,0.55)] hover:text-gold transition-colors duration-200"
            >
              Terms of Engagement
            </a>
            <span className="font-sans text-xs text-[rgba(248,245,240,0.55)]">
              ABN: 892 902 938 9
            </span>
          </div>
          <p className="font-sans text-xs text-[rgba(248,245,240,0.55)]">
            &copy; 2026 Isaiah Jude. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
