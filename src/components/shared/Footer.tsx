import Link from "next/link";
import { Boxes, MapPin, Mail, ArrowUpRight } from "lucide-react";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Explore Equipment", href: "/equipment" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Why Rentro", href: "/#why-rentro" },
];

const accountLinks = [
  { label: "Login", href: "/login" },
  { label: "Register", href: "/register" },
  { label: "My Rentals", href: "/dashboard/customer/rentals" },
  { label: "My Favorites", href: "/dashboard/customer/favorites" },
];

const socialLinks = [
  {
    name: "Facebook",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.5 1.6-1.5h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.3v3.2h2.8V21h3.4Z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "#",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="h-5 w-5"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M5.2 3.5a2.1 2.1 0 1 0 0 4.2 2.1 2.1 0 0 0 0-4.2ZM3.4 9.2H7v11.3H3.4V9.2Zm5.8 0h3.5v1.5h.1c.5-.9 1.7-1.9 3.5-1.9 3.7 0 4.4 2.4 4.4 5.5v6.2h-3.7V15c0-1.3 0-3-1.9-3s-2.2 1.4-2.2 2.9v5.6H9.2V9.2Z" />
      </svg>
    ),
  },
  {
    name: "GitHub",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12 .9a11.1 11.1 0 0 0-3.5 21.6c.6.1.8-.3.8-.6v-2.1c-3.1.7-3.8-1.3-3.8-1.3-.5-1.3-1.2-1.6-1.2-1.6-1-.7.1-.7.1-.7 1.1.1 1.7 1.1 1.7 1.1 1 .1.8 2.1 3.1 1.6.1-.7.4-1.2.7-1.5-2.5-.3-5.1-1.2-5.1-5.5 0-1.2.4-2.1 1.1-2.9-.1-.3-.5-1.4.1-2.9 0 0 .9-.3 3 1.1a10.4 10.4 0 0 1 5.5 0c2.1-1.4 3-1.1 3-1.1.6 1.5.2 2.6.1 2.9.7.8 1.1 1.7 1.1 2.9 0 4.3-2.6 5.2-5.1 5.5.4.3.8 1 .8 2v3c0 .3.2.7.8.6A11.1 11.1 0 0 0 12 .9Z"
        />
      </svg>
    ),
  },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const linkClass =
    "group flex w-fit items-center gap-1.5 text-sm text-[#B7BEC3] transition-colors duration-300 hover:text-[#E8BC45]";

  const headingClass =
    "mb-5 text-sm font-bold uppercase tracking-wider text-[#F2F3F4]";

  const socialIconClass =
    "flex h-10 w-10 items-center justify-center rounded-xl border border-[#343A40] bg-transparent text-[#B7BEC3] transition-all duration-300 hover:border-[#E8BC45] hover:bg-yellow-500 hover:text-[#171A1C]";

  const contactIconClass =
    "mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#343A40] bg-[#202428] text-[#E8BC45]";

  return (
    <footer className="mt-auto border-t border-[#343A40] bg-[#171A1C] text-[#F2F3F4]">
      {/* Desktop Footer */}
      <div className="mx-auto hidden max-w-[1350px] px-5 py-14 sm:px-8 lg:block lg:py-16">
        <div className="grid grid-cols-[1.5fr_1fr_1fr_1.2fr_1fr] gap-8 xl:gap-12">
          {/* Brand */}
          <div className="max-w-[260px]">
            <Link href="/" className="group flex shrink-0 items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-yellow-500 text-black shadow-sm transition-transform duration-300 group-hover:rotate-[-5deg] group-hover:scale-105">
                <Boxes size={22} strokeWidth={2} />
              </span>

              <span className="text-[24px] font-black tracking-tight text-[#F2F3F4]">
                RENT<span className="text-yellow-500">RO</span>
              </span>
            </Link>

            <p className="mt-5 text-sm leading-7 text-[#B7BEC3]">
              Making equipment rental simple, accessible, and reliable. Find the
              right equipment for every project with RENTRO.
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-lg border border-[#343A40] bg-[#202428] px-3 py-2">
              <span className="h-2 w-2 rounded-full bg-[#E8BC45]" />
              <span className="text-xs font-medium text-[#F2F3F4]">
                Smart Equipment Rental
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className={headingClass}>Quick Links</h3>

            <ul className="space-y-3.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                    <ArrowUpRight
                      size={13}
                      className="opacity-0 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Account */}
          <div>
            <h3 className={headingClass}>My Account</h3>

            <ul className="space-y-3.5">
              {accountLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                    <ArrowUpRight
                      size={13}
                      className="opacity-0 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className={headingClass}>Get In Touch</h3>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <span className={contactIconClass}>
                  <MapPin size={17} />
                </span>

                <div>
                  <p className="text-sm font-medium text-[#F2F3F4]">Location</p>
                  <p className="mt-1 text-sm text-[#B7BEC3]">
                    Dhaka, Bangladesh
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className={contactIconClass}>
                  <Mail size={17} />
                </span>

                <div>
                  <p className="text-sm font-medium text-[#F2F3F4]">Email</p>

                  <a
                    href="mailto:hello@rentro.com"
                    className="mt-1 block text-sm text-[#B7BEC3] transition-colors duration-300 hover:text-[#E8BC45]"
                  >
                    hello@rentro.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h3 className={headingClass}>Follow Us</h3>

            <p className="mb-5 text-sm leading-6 text-[#B7BEC3]">
              Stay connected with RENTRO and follow our journey.
            </p>

            <div className="flex flex-wrap gap-2.5">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className={socialIconClass}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Social Links */}
      <div className="flex flex-col items-center gap-5 px-5 py-7 lg:hidden">
        <div className="flex items-center gap-3">
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.name}
              className={socialIconClass}
            >
              {social.icon}
            </a>
          ))}
        </div>

        <p className="text-center text-xs text-[#B7BEC3]">
          © {currentYear} RENTRO. All rights reserved.
        </p>
      </div>

      {/* Desktop Bottom Bar */}
      <div className="hidden border-t border-[#343A40] lg:block">
        <div className="mx-auto flex max-w-[1350px] flex-col items-center justify-between gap-4 px-5 py-5 sm:px-8 md:flex-row">
          <p className="text-xs text-[#B7BEC3]">
            © {currentYear} RENTRO. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <Link
              href="/privacy"
              className="text-xs text-[#B7BEC3] transition-colors duration-300 hover:text-[#E8BC45]"
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms"
              className="text-xs text-[#B7BEC3] transition-colors duration-300 hover:text-[#E8BC45]"
            >
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
