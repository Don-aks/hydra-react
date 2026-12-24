import { useState } from 'react';
import clsx from 'clsx';

import logoUrl from '@/assets/icons/logo.svg';
import logoTextUrl from '@/assets/icons/logo-text.svg';

import BurgerButton from './BurgerButton';
import Button from './Button';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 [anchor-name:--header]">
      <div className="container flex justify-between items-end gap-x-8 pt-5 md:items-center">
        <a
          className="flex items-end gap-x-3 hover:brightness-120 transition-[filter] md:items-center"
          href="/"
        >
          <img
            className="fl-w-15/25 aspect-[1.15] md:aspect-square"
            src={logoUrl}
            alt="Logotype with four stylized dragon or serpent heads at the ends"
            width="103"
            height="103"
          />
          <img
            className="fl-w-12/19 mb-1.5 md:m-0"
            src={logoTextUrl}
            alt="Thin sans-serif HYDRA text"
            width="76"
            height="46"
          />
        </a>

        <nav className="md:order-9" aria-label="Main navigation">
          <BurgerButton
            className="xl:hidden"

            isMenuOpen={isMenuOpen}
            onClick={() => setIsMenuOpen(!isMenuOpen)}

            aria-label="Open menu"
            aria-expanded={isMenuOpen}
            aria-controls="menu"
          />

          <div
            className={clsx(
              '[position-anchor:--header] fixed inset-0 top-[anchor(bottom)] z-100 grid place-items-center p-10 fl-text-2xl/sm font-bold uppercase bg-surface transition-transform overflow-y-auto',
              'xl:translate-0 xl:static xl:h-auto xl:block xl:p-0 xl:bg-transparent xl:transition-none xl:overflow-visible',
              !isMenuOpen && 'translate-x-2/1',
            )}
            id="menu"
            aria-hidden={!isMenuOpen}
          >
            <ul className="grid place-items-center gap-x-8 gap-y-6 xl:flex xl:flex-wrap xl:items-center">
              <li>
                <a className="hover:text-brand-light transition-colors" href="#about">
                  About
                </a>
              </li>
              <li>
                <a className="hover:text-brand-light transition-colors" href="#services">
                  Services
                </a>
              </li>
              <li>
                <a className="hover:text-brand-light transition-colors" href="#technologies">
                  Technologies
                </a>
              </li>
              <li>
                <a className="hover:text-brand-light transition-colors" href="#how-to">
                  How To
                </a>
              </li>
            </ul>
          </div>
        </nav>

        <div className="hidden md:flex md:fl-gap-x-0.1/10 md:ml-auto">
          <Button variant="secondary" size="small">
            Contact us
          </Button>
          <Button href="#join" size="small">
            Join Hydra
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;
