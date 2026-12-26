import React from 'react';
import { ArrowUp, Mail } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolio';
import { BrandLogo } from './BrandLogo';
import { InstagramIcon, LinkedinIcon } from './SocialIcons';

const CURRENT_YEAR = new Date().getFullYear();

export const Footer: React.FC = () => {
  const year = CURRENT_YEAR;

  return (
    <footer className="bg-[#080B12] border-t border-white/[0.08] py-12">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-10 md:flex-row md:items-center md:justify-between">
          <div>
            <a href="#home" aria-label="Back to top">
              <BrandLogo />
            </a>
            <p className="mt-4 max-w-[380px] text-[13.5px] leading-[1.6] text-[#9BA8BA]">
              {PROFILE.roleLine}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2.5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="text-[13px] text-[#9BA8BA] transition-colors hover:text-[#F5F7FA]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={`mailto:${PROFILE.contact.email}`}
              aria-label="Email"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.09] text-[#9BA8BA] transition-colors hover:border-[#4DA3FF]/45 hover:text-[#F5F7FA]"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.09] text-[#9BA8BA] transition-colors hover:border-[#4DA3FF]/45 hover:text-[#F5F7FA]"
            >
              <InstagramIcon className="h-4 w-4" />
            </a>
            {PROFILE.contact.linkedinUrl && (
              <a
                href={PROFILE.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.09] text-[#9BA8BA] transition-colors hover:border-[#4DA3FF]/45 hover:text-[#F5F7FA]"
              >
                <LinkedinIcon className="h-4 w-4" />
              </a>
            )}
            <a
              href="#home"
              id="footer-back-to-top"
              aria-label="Scroll back to top"
              className="ml-2 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.12] bg-[#101521] text-[#C8D3E1] transition-colors hover:border-[#4DA3FF]/50 hover:text-[#4DA3FF]"
            >
              <ArrowUp className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/[0.07] pt-6 text-[12px] text-[#6E7D93] sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {year} {PROFILE.fullName}. All rights reserved.</p>
          <p>Based in {PROFILE.location} · Open to international collaborations</p>
        </div>
      </div>
    </footer>
  );
};
