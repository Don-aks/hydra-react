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
      <div className="container flex justify-between items-end pt-5">
        <a className="flex items-end gap-x-3 hover:brightness-120 transition-[filter]" href="/">
          <img
            className="w-15"
            src={logoUrl}
            alt="Logotype with four stylized dragon or serpent heads at the ends"
            width="103"
            height="103"
          />
          <img
            className="w-12 mb-1.5"
            src={logoTextUrl}
            alt="Thin sans-serif HYDRA text"
            width="76"
            height="46"
          />
        </a>

        <nav aria-label="Main navigation">
          <BurgerButton
            className="md:hidden"

            isMenuOpen={isMenuOpen}
            onClick={() => setIsMenuOpen(!isMenuOpen)}

            aria-label="Open menu"
            aria-expanded={isMenuOpen}
            aria-controls="menu"
          />

          <div
            className={clsx(
              '[position-anchor:--header] fixed inset-0 top-[anchor(bottom)] z-100 grid place-items-center p-10 fl-text-2xl/sm font-bold uppercase bg-surface transition-transform overflow-y-auto md:static md:h-auto md:block md:p-0 md:bg-transparent md:overflow-visible',
              !isMenuOpen && 'translate-x-2/1',
            )}
            id="menu"
            aria-hidden={!isMenuOpen}
          >
            <ul className="grid place-items-center gap-x-8 gap-y-6 md:flex md:items-center">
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

        <div className="hidden md:flex gap-x-10">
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
