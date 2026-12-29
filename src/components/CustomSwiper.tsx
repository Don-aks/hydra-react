import { memo, useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

import type { Swiper as SwiperInstance } from 'swiper';
import { Swiper, SwiperSlide, type SwiperProps } from 'swiper/react';
import { A11y, Keyboard, Navigation } from 'swiper/modules';

import ArrowButton, { type ButtonProps as ArrowButtonProps } from './ArrowButton.js';
import getTwBp, { type TwBpType } from '@/utilities/getTwBp.js';

import 'swiper/css';
import 'swiper/css/a11y';
import type { SwiperOptions } from 'swiper/types';

interface Props extends SwiperProps {
  children: React.ReactElement[];
  arrow: ArrowButtonProps & { isAbsolute: boolean };
  disableAtBreakpoint?: TwBpType;

  containerClassName?: string;
  swiperClassName?: string;
  wrapperClassName?: string;
  slideClassName?: string;
}

const CustomSwiper = ({
  children,
  arrow = { isAbsolute: true },

  disableAtBreakpoint,
  containerClassName,
  swiperClassName,
  wrapperClassName,
  slideClassName,

  breakpoints = {},
  onSwiper,
  ...rest
}: Props) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const swiperRef = useRef<SwiperInstance>(null);

  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);

  const [isDisabled, setIsDisabled] = useState(false);

  const gapRegEx = /(^|:)!?gap-/;
  const wrapperCls = wrapperClassName?.split(/\s+/);

  const gaps = wrapperCls?.filter((cls) => gapRegEx.test(cls));
  const wrapperClassWithoutGaps = wrapperCls?.filter((cls) => !gapRegEx.test(cls));

  const updateWrapperClasses = (swiper: SwiperInstance, disabled: boolean) => {
    const wrapper = swiper.wrapperEl;

    wrapper.classList.toggle('grid!', disabled && wrapperCls?.some((cls) => cls === 'grid'));
    wrapper.classList.toggle('transform-none!', disabled);
    wrapper.classList.toggle('m-0!', disabled);

    gaps?.forEach((cls) => wrapper.classList.toggle(cls, disabled));
  };

  useEffect(() => {
    if (!disableAtBreakpoint) return;
    const mediaQuery = window.matchMedia(`(min-width: ${getTwBp(disableAtBreakpoint)}px)`);

    const handleChange = ({ matches: disabled }: { matches: boolean }) => {
      setIsDisabled(disabled);

      if (swiperRef.current) {
        updateWrapperClasses(swiperRef.current, disabled);
      }
    };

    handleChange(mediaQuery);
    mediaQuery.addEventListener('change', handleChange);

    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [disableAtBreakpoint]);

  let swiperBreakpoints: SwiperOptions['breakpoints'];

  if (disableAtBreakpoint) {
    swiperBreakpoints = Object.fromEntries(
      Object.entries(breakpoints).map(([bp, options]) => [
        Number.isNaN(Number(bp)) ? getTwBp(bp as TwBpType) : Number(bp),
        { enabled: true, ...options },
      ]),
    );

    swiperBreakpoints[getTwBp(disableAtBreakpoint)] = { enabled: false };
  }

  const arrowClass = twMerge(
    clsx(
      isDisabled && 'hidden',
      arrow.isAbsolute && 'absolute top-1/2 -translate-y-1/2',
      arrow?.className,
    ),
  );

  return (
    <div className={twMerge(clsx('relative', containerClassName))} ref={containerRef}>
      <ArrowButton {...arrow} className={arrowClass} ref={prevRef} />
      <ArrowButton
        {...arrow}
        className={twMerge(clsx(arrowClass, 'order-9'))}
        ref={nextRef}
        direction="right"
      />

      <Swiper
        className={swiperClassName}
        modules={[Keyboard, A11y, Navigation]}

        navigation={{
          prevEl: prevRef?.current,
          nextEl: nextRef?.current,
        }}
        onBeforeInit={(swiper) => {
          if (typeof swiper.params.navigation === 'object') {
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
          }
        }}

        breakpoints={swiperBreakpoints}

        onSwiper={(swiper) => {
          swiperRef.current = swiper;

          if (wrapperClassWithoutGaps) {
            swiper.wrapperEl.classList.add(...(wrapperClassWithoutGaps ?? []));
            updateWrapperClasses(swiper, isDisabled);
          }

          onSwiper?.(swiper);
        }}

        {...rest}
      >
        {children.map((child, index) => (
          <SwiperSlide
            className={twMerge(clsx(isDisabled && 'w-full!', slideClassName))}
            key={index}
          >
            {child}
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default memo(CustomSwiper);
