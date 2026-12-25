import { useEffect, useRef } from 'react';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

import drawLinesOnScroll from '@/utilities/drawLinesOnScroll.js';

import Button from './Button';
import FooterDecorDesktop from '@/assets/images/footer-decor.svg?react';
import FooterDecorMobile from '@/assets/images/footer-decor-mobile.svg?react';

import logo from '@/assets/images/logo.svg';
import fbLogo from '@/assets/icons/facebook.svg';
import twLogo from '@/assets/icons/twitter.svg';
import inLogo from '@/assets/icons/linkedin.svg';
import ytLogo from '@/assets/icons/youtube.svg';
import instLogo from '@/assets/icons/instagram.svg';
import pinLogo from '@/assets/icons/pinterest.svg';

const Separator = () => (
  <>
    <span className="max-sm:hidden"> - </span>
    <br className="sm:hidden" />
  </>
);

const Footer = () => {
  const decorDesktopRef = useRef<SVGSVGElement>(null);
  const decorMobileRef = useRef<SVGSVGElement>(null);
  const decorClasses = 'absolute top-0 left-1/2 -translate-x-1/2 -z-1';

  useEffect(() => drawLinesOnScroll([decorMobileRef, decorDesktopRef]), []);

  return (
    <footer className="relative font-bold uppercase overflow-x-clip">
      <FooterDecorDesktop
        className={twMerge(clsx(decorClasses, '-top-80 max-lg:hidden'))}
        ref={decorDesktopRef}
      />
      <FooterDecorMobile
        className={twMerge(clsx(decorClasses, 'lg:hidden'))}
        ref={decorMobileRef}
      />

      <div className="container pt-20 pb-14 lg:pt-10">
        <div className="grid max-lg:place-items-center max-lg:gap-y-14 pb-15 mb-10 border-b border-fade-gradient-to-right lg:grid-cols-[285fr_319fr_285fr_363fr] lg:fl-gap-x-1/22 lg:pb-18 lg:mb-12">
          <div className="grid place-items-center lg:not-last:border-r-6 lg:not-last:fl-pr-1/15 border-bold-gradient-to-bottom">
            <a className="hover-brightness" href="/">
              <img
                src={logo}
                alt="Hydra logotype with four stylized dragon or serpent heads at the ends"
                width="185"
                height="185"
                loading="lazy"
              />
            </a>
          </div>

          <ul className="flex flex-col gap-y-4 lg:not-last:border-r-6 border-bold-gradient-to-bottom max-lg:hidden">
            <li>
              <a className="link" href="#about">
                About
              </a>
            </li>
            <li>
              <a className="link" href="#services">
                Services
              </a>
            </li>
            <li>
              <a className="link" href="#technologies">
                Technologies
              </a>
            </li>
            <li>
              <a className="link" href="#how-to">
                How to
              </a>
            </li>
            <li>
              <a className="link" href="#join">
                Join Hydra
              </a>
            </li>
          </ul>

          <ul className="flex flex-col gap-y-4 lg:not-last:border-r-6 border-bold-gradient-to-bottom max-lg:hidden">
            <li>
              <a className="link" href="#">
                F.A.Q
              </a>
            </li>
            <li>
              <a className="link" href="#">
                Sitemap
              </a>
            </li>
            <li>
              <a className="link" href="#">
                Conditions
              </a>
            </li>
            <li>
              <a className="link" href="#">
                Licenses
              </a>
            </li>
          </ul>

          <div className="max-lg:text-center lg:not-last:border-r-6 border-bold-gradient-to-bottom">
            <h2 className="mb-9">Socialize with Hydra</h2>
            <ul className="flex flex-wrap max-lg:justify-center items-center gap-4 mb-12">
              <li>
                <a
                  className="hover-brightness"
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                >
                  <img src={fbLogo} alt="" width="32" height="32" loading="lazy" />
                </a>
              </li>
              <li>
                <a
                  className="hover-brightness"
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Twitter"
                >
                  <img src={twLogo} alt="" width="32" height="32" loading="lazy" />
                </a>
              </li>
              <li>
                <a
                  className="hover-brightness"
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                >
                  <img src={inLogo} alt="" width="32" height="32" loading="lazy" />
                </a>
              </li>
              <li>
                <a
                  className="hover-brightness"
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                >
                  <img src={ytLogo} alt="" width="32" height="32" loading="lazy" />
                </a>
              </li>
              <li>
                <a
                  className="hover-brightness"
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                >
                  <img src={instLogo} alt="" width="32" height="32" loading="lazy" />
                </a>
              </li>
              <li>
                <a
                  className="hover-brightness"
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Pinterest"
                >
                  <img src={pinLogo} alt="" width="32" height="32" loading="lazy" />
                </a>
              </li>
            </ul>
            <Button>Build your World</Button>
          </div>
        </div>

        <p className="text-base text-center">
          <small>
            {new Date().getFullYear()} &copy; Hydra Landing Page
            <Separator />
            by Zine. E. Falouti
            <Separator />
            All Rights Reserved
          </small>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
