import { useEffect, useMemo, useRef } from 'react';

import Button from '@/components/Button.js';
import HeroPanel from '@/components/HeroPanel';

import drawLinesOnScroll, { defaultAnimationOptions } from '@/utilities/drawLinesOnScroll';

import ArrowIcon from '@/assets/icons/arrow.svg?react';
import LocationPinIcon from '@/assets/icons/location.svg?react';
import PhoneIcon from '@/assets/icons/phone.svg?react';
import MailIcon from '@/assets/icons/mail.svg?react';

import DecorLine from '@/assets/images/hero-line.svg?react';
import DecorLinesGroup from '@/assets/images/hero-decor.svg?react';

import image from '@/assets/images/hero-virtual-reality.jpg?format=webp';
import imageSrcSet from '@/assets/images/hero-virtual-reality.jpg?w=490;320&as=srcset&format=webp;avif';

interface Props {
  secondSectionId: string;
}

const Hero = ({ secondSectionId }: Props) => {
  const panelItems = useMemo(
    () => [
      {
        Icon: LocationPinIcon,
        link: 'https://maps.app.goo.gl/FePpoo2zwMvRxMwY7',
        title: 'Pay Us a Visit',
        text: 'Union St, Seattle, WA 98101, United States',
      },
      {
        Icon: PhoneIcon,
        link: 'tel:+11011111010',
        title: 'Give Us a Call',
        text: '(110) 1111-1010',
      },
      {
        Icon: MailIcon,
        link: 'mailto:contact@hydravtech.com',
        title: 'Send Us a Message',
        text: 'Contact@HydraVTech.com',
      },
    ],
    [],
  );

  const decorLineRef = useRef<SVGSVGElement>(null);
  const decorLinesGroupRef = useRef<SVGSVGElement>(null);

  useEffect(
    () =>
      drawLinesOnScroll([decorLineRef, decorLinesGroupRef], {
        animationOptions: { ...defaultAnimationOptions, delay: 1000 },
      }),
    [],
  );

  return (
    <section className="fl-pb-8/11 relative flex min-h-svh flex-col overflow-x-clip">
      <DecorLine className="absolute top-69 -z-1 max-lg:hidden" ref={decorLineRef} />

      <div className="container flex flex-1 flex-col justify-between gap-y-13 pt-34 lg:gap-y-8 lg:pt-40">
        <div className="flex gap-x-20 gap-y-7 max-lg:flex-col-reverse max-lg:items-center lg:justify-between">
          <div className="flex flex-col gap-y-7 max-lg:text-center lg:basis-lg lg:items-start lg:pt-11">
            <h1 className="lg:fl-text-3xl/4xl text-3xl leading-[1.2] font-bold capitalize">
              <span className="text-gradient fl-text-4xl/5xl leading-[1.2]">Dive</span> into the
              Depths <br /> of{' '}
              <span className="text-gradient fl-text-4xl/5xl leading-[1.2]">Virtual Reality</span>
            </h1>

            <p className="max-w-113 not-last:mb-11 max-lg:hidden">
              Step into worlds built around what you want people to do. Hydra VR creates immersive
              experiences for training, learning, and exploration.
            </p>

            <div className="flex items-center gap-10 max-lg:flex-col">
              <Button className="max-lg:w-full" href="#join">
                Build your World
              </Button>
              <a
                className="hover-brightness flex size-11 items-center justify-center max-lg:hidden"
                href={`#${secondSectionId}`}
              >
                <ArrowIcon />
              </a>
            </div>
          </div>

          <div className="relative">
            <img
              className="rounded-xl rounded-bl-2xl border-15 border-black/13"
              src={image}
              srcSet={imageSrcSet}
              alt="Side profile of a person with short dark hair wearing a white VR headset and headphones under purple neon lighting."
              width={520}
              height={460}
              onError={({ currentTarget }) => {
                // To valid display alt with border-radius
                currentTarget.classList.add('pt-12', 'pl-12');
              }}
            />

            <DecorLinesGroup
              className="absolute top-1/2 left-1/2 -z-1 -translate-1/2"
              ref={decorLinesGroupRef}
            />
          </div>
        </div>

        <HeroPanel items={panelItems} />
      </div>
    </section>
  );
};

export default Hero;
