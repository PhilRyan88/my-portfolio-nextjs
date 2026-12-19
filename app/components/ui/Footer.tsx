'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { GitHubLogoIcon, LinkedInLogoIcon, InstagramLogoIcon } from '@radix-ui/react-icons';

export const Footer = () => {
  return (
    <footer className="relative w-full border-t border-[var(--hairline)] bg-[var(--bg-elevated)]/60 backdrop-blur-md px-5 sm:px-8 md:px-14 lg:px-16 pt-16 pb-28 md:pb-14">
      <div className="max-w-[1320px] mx-auto flex flex-col gap-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          {/* Signature */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="font-mono text-[10px] tracking-[0.24em] uppercase text-[var(--accent)] mb-2">
              Thanks for exploring
            </p>
            <span
              className="block text-5xl sm:text-6xl text-[var(--ink)] leading-none"
              style={{ fontFamily: 'var(--font-signature)' }}
            >
              Aditya S Sooraj
            </span>
          </motion.div>

          {/* Quick Links */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-[11px] tracking-[0.18em] uppercase text-[var(--ink-muted)]">
            <a href="#developer" className="hover:text-[var(--accent)] transition-colors">
              Work
            </a>
            <Link href="/photography" className="inline-flex items-center gap-1 hover:text-[var(--accent)] transition-colors">
              Archive
              <ArrowUpRight className="w-3 h-3" />
            </Link>
            <a href="#cinematography" className="hover:text-[var(--accent)] transition-colors">
              Cinema
            </a>
            <a href="#experience" className="hover:text-[var(--accent)] transition-colors">
              Journey
            </a>
            <a href="#skills" className="hover:text-[var(--accent)] transition-colors">
              Stack
            </a>
          </div>
        </div>

        {/* Bottom Hairline Meta */}
        <div className="pt-6 border-t border-[var(--hairline)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--ink-muted)] tabular-nums">
            © {new Date().getFullYear()} Aditya S Sooraj · Crafted in Kerala
          </p>

          <div className="flex items-center gap-2">
            {[
              { label: 'GitHub', href: 'https://github.com/PhilRyan88', Icon: GitHubLogoIcon },
              { label: 'LinkedIn', href: 'https://www.linkedin.com/in/aditya-sooraj-863a2b2b1', Icon: LinkedInLogoIcon },
              { label: 'Instagram', href: 'https://www.instagram.com/the.adityasooraj/', Icon: InstagramLogoIcon },
            ].map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="w-9 h-9 rounded-full border border-[var(--hairline)] bg-[var(--surface)] flex items-center justify-center text-[var(--ink-muted)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
