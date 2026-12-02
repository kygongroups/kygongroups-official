import { Calendar, Facebook, Github, Instagram, Linkedin, Mail, MapPin, Phone, Youtube } from "lucide-react";
import { motion } from "framer-motion";
import { COMPANY_CONTACT, FOOTER_QUICK_LINKS } from "../data/siteData";
import { useSiteFlow, type SectionId } from "../context/SiteFlowContext";
import { KygonLogo } from "./KygonLogo";

function XIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function ThreadsIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32l-1.757-1.182c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221Z" />
    </svg>
  );
}

const SOCIAL_LINKS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/kygongroups/", icon: Linkedin },
  { label: "Instagram", href: "https://www.instagram.com/kygongroups/", icon: Instagram },
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61596982298013",
    icon: Facebook,
  },
  { label: "Threads", href: "https://www.threads.com/@kygongroups", icon: ThreadsIcon },
  { label: "YouTube", href: "https://www.youtube.com", icon: Youtube },
  { label: "GitHub", href: "https://github.com/kygongroups", icon: Github },
  { label: "X", href: "https://x.com", icon: XIcon },
];

function pathToSection(path: string): SectionId {
  if (path === "/about") return "about";
  if (path === "/divisions") return "divisions";
  if (path === "/products") return "products";
  if (path === "/contact") return "contact";
  return "home";
}

export function Footer() {
  const { navigateToSection } = useSiteFlow();

  return (
    <footer className="bg-white pt-6 pb-8">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[24px] bg-[#141417] text-white px-7 py-10 sm:px-10 lg:px-12 lg:py-11 shadow-[0_20px_50px_rgba(10,10,13,0.16)]">
          {/* Red abstract corner glow matching reference */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-14 -right-10 w-80 h-44 rounded-full bg-gradient-to-tl from-[#D90416] via-[#D90416]/55 to-transparent blur-2xl opacity-75"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 right-0 w-72 h-24 opacity-85"
            style={{
              background:
                "radial-gradient(ellipse at 90% 100%, rgba(217,4,22,0.75) 0%, rgba(217,4,22,0.18) 52%, transparent 75%)",
            }}
          />

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-6 items-start">
            {/* Brand Column */}
            <div className="lg:col-span-4 xl:col-span-3 lg:pr-4">
              <button
                type="button"
                onClick={() => navigateToSection("home")}
                className="inline-block mb-4 cursor-pointer"
                aria-label="Kygon Groups Home"
              >
                <KygonLogo variant="footerBadge" className="h-14 sm:h-16 w-auto" />
              </button>
              <p className="text-[14px] leading-relaxed text-white/80 max-w-xs">
                A technology and innovation group building intelligent products, digital
                solutions, and games we develop and launch for a better tomorrow.
              </p>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2 lg:border-l lg:border-white/15 lg:pl-7">
              <h3 className="text-[16px] font-bold text-white mb-4">Quick Links</h3>
              <ul className="space-y-2.5 text-[14px] text-white/80">
                {FOOTER_QUICK_LINKS.map((link) => (
                  <li key={link.path}>
                    <button
                      type="button"
                      onClick={() => navigateToSection(pathToSection(link.path))}
                      className="hover:text-[#FF4D5A] transition-colors inline-block cursor-pointer text-left"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Get in Touch */}
            <div className="lg:col-span-3 lg:pl-4">
              <h3 className="text-[16px] font-bold text-white mb-4">Get in Touch</h3>
              <ul className="space-y-3 text-[14px] text-white/85">
                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#D90416] shrink-0 mt-0.5" />
                  <span>{COMPANY_CONTACT.location}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#D90416] shrink-0" />
                  <a
                    href={`mailto:${COMPANY_CONTACT.email}`}
                    className="hover:text-white transition-colors"
                  >
                    {COMPANY_CONTACT.email}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#D90416] shrink-0" />
                  <a
                    href={COMPANY_CONTACT.phoneHref}
                    className="hover:text-white transition-colors"
                  >
                    {COMPANY_CONTACT.phone}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Calendar className="w-4 h-4 text-[#D90416] shrink-0" />
                  <span>{COMPANY_CONTACT.hours}</span>
                </li>
              </ul>
            </div>

            {/* Connect With Us */}
            <div className="lg:col-span-3 xl:col-span-4 lg:border-l lg:border-white/15 lg:pl-6">
              <h3 className="text-[16px] font-bold text-white mb-4">Connect With Us</h3>
              <div className="flex flex-wrap items-center gap-2">
                {SOCIAL_LINKS.map((social) => {
                  const Icon = social.icon;
                  return (
                    <motion.a
                      key={social.label}
                      whileHover={{ y: -2, scale: 1.06 }}
                      whileTap={{ scale: 0.95 }}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={social.label}
                      className="w-9 h-9 rounded-lg border border-white/15 bg-white/[0.04] hover:border-[#D90416] hover:bg-[#D90416] text-white flex items-center justify-center transition-colors duration-200"
                    >
                      <Icon className="w-4 h-4" />
                    </motion.a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
