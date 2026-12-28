import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';
import type { RefObject } from 'react';

import ChevronLeftIcon from '@/assets/icons/chevron-left.svg?react';

const ChevronRotationClasses = {
  left: '',
  up: 'rotate-90',
  right: 'rotate-180',
  down: '-rotate-90',
} as const;

export type ArrowStyle = 'brand' | 'white-bordered';
export type ArrowSize = 'normal' | 'small';

type CommonProps = {
  className?: string;
  ariaLabel?: string;
  direction?: keyof typeof ChevronRotationClasses;
  isSliderButton?: boolean;
  style?: ArrowStyle;
  size?: ArrowSize;
  onClick?(): void;
};

export type ButtonProps = CommonProps & {
  href?: never;
  ref?: RefObject<HTMLButtonElement | null>;
};

export type LinkProps = CommonProps & {
  href: string;
  isSliderButton?: false;
  ref?: RefObject<HTMLAnchorElement | null>;
};

const ArrowButton = ({
  className,
  ariaLabel: customAriaLabel,
  ref,
  onClick,

  direction = 'left',
  size = 'normal',
  style = 'brand',

  isSliderButton = true,
  href,
}: ButtonProps | LinkProps) => {
  let ariaLabel = customAriaLabel;

  if (!ariaLabel && isSliderButton && (direction === 'left' || direction === 'right')) {
    ariaLabel = direction === 'left' ? 'Previous slide' : 'Next slide';
  }

  const chevronIconClass = clsx(
    'icon-current',
    style === 'brand' && 'stroke-3',
    style === 'white-bordered' && 'stroke-[1.5]',
    ChevronRotationClasses[direction],
  );

  const commonProps = {
    className: twMerge(
      clsx(
        'slider-nav-button shrink-0 rounded-full disabled:opacity-50',
        style === 'brand'
          && 'bg-brand-gradient-reversed text-surface-raised border-9 border-black/32',
        style === 'white-bordered' && 'border-2 border-white text-white',
        size === 'normal' && 'size-16',
        size === 'small' && 'fl-size-8/12',
        className,
      ),
    ),
    'aria-label': ariaLabel,
    onClick,
  };

  if (href && !isSliderButton) {
    return (
      <a {...commonProps} href={href} ref={ref as RefObject<HTMLAnchorElement | null>}>
        <ChevronLeftIcon className={chevronIconClass} />
      </a>
    );
  }

  return (
    <button {...commonProps} type="button" ref={ref as RefObject<HTMLButtonElement | null>}>
      <ChevronLeftIcon className={chevronIconClass} />
    </button>
  );
};

export default ArrowButton;
