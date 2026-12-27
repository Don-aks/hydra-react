import { useCallback, useEffect, useState } from 'react';
import clsx from 'clsx';

import logoUrl from '@/assets/images/logo.svg';
import logoTextUrl from '@/assets/images/logo-text.svg';

import Menu from './Menu';
import Button from './Button';
import BurgerButton from './BurgerButton';

const menu = [
  { link: '#about', label: 'About' },
  { link: '#services', label: 'Services' },
  { link: '#technologies', label: 'Technologies' },
  { link: '#how-to', label: 'How To' },
];

interface Props {
  isScrolled: boolean;
}

const Header = ({ isScrolled }: Props) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';

    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  const toggleMenuState = useCallback(() => setIsMenuOpen((prevState) => !prevState), []);

  return (
    <header
      className={clsx(
        'fixed inset-x-0 top-0 z-100 border-b-2 border-transparent transition-colors [anchor-name:--header]',
        (isScrolled || isMenuOpen) && 'bg-surface',
        isScrolled && !isMenuOpen && 'border-white/50',
      )}
    >
      <div className="container flex items-end justify-between gap-x-8 pt-5 pb-6 md:items-center">
        <a className="hover-brightness flex items-end gap-x-3 md:items-center" href="/">
          <img
            className="fl-w-15/25 aspect-[1.15] md:aspect-square"
            src={logoUrl}
            alt="Logotype with four stylized dragon or serpent heads at the ends"
            width={103}
            height={103}
          />
          <img
            className="fl-w-12/19 max-md:mb-1.5"
            src={logoTextUrl}
            alt="Thin sans-serif HYDRA text"
            width={76}
            height={46}
          />
        </a>

        <nav className="md:max-xl:order-9" aria-label="Main navigation">
          <BurgerButton
            className="xl:hidden"
            isMenuOpen={isMenuOpen}
            onClick={toggleMenuState}
            aria-label="Open menu"
            aria-expanded={isMenuOpen}
            aria-controls="menu"
          />

          <div
            className={clsx(
              'max-xl:bg-surface inset-0 top-[anchor(bottom)] z-100 place-items-center text-3xl font-bold uppercase [position-anchor:--header] max-xl:fixed max-xl:grid max-xl:overflow-y-auto max-xl:p-10 max-xl:transition-transform',
              'xl:text-sm',
              !isMenuOpen && 'max-xl:translate-x-2/1',
            )}
            id="menu"
            aria-hidden={!isMenuOpen}
          >
            <div className="grid place-items-center gap-y-24">
              <Menu
                className="grid place-items-center gap-x-8 gap-y-12 xl:flex xl:flex-wrap xl:items-center"
                items={menu}
              />

              <div className="grid place-items-center gap-y-6 md:hidden">
                <Button className="flex" variant="secondary">
                  Contact us
                </Button>
                <Button className="flex" href="#join">
                  Join Hydra
                </Button>
              </div>
            </div>
          </div>
        </nav>

        <div className="md:fl-gap-x-0.1/10 hidden md:flex md:max-xl:ml-auto">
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
