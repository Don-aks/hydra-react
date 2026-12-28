import { memo, useRef } from 'react';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

import { Swiper, type SwiperProps, type SwiperSlideProps } from 'swiper/react';
import { A11y, Keyboard, Navigation } from 'swiper/modules';

import ArrowButton, { type ButtonProps as ArrowButtonProps } from './ArrowButton.js';

import 'swiper/css';
import 'swiper/css/a11y';

type SwiperSlideType = React.ReactElement<SwiperSlideProps>;

interface Props extends SwiperProps {
  children: SwiperSlideType | SwiperSlideType[];
  arrow: ArrowButtonProps & { isAbsolute: boolean };

  containerClassName?: string;
  swiperClassName?: string;
}

const CustomSwiper = ({
  children,
  arrow = { isAbsolute: true },
  containerClassName,
  swiperClassName,
  ...rest
}: Props) => {
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);

  const arrowClass = twMerge(
    clsx(arrow.isAbsolute && 'absolute top-1/2 -translate-y-1/2', arrow?.className),
  );

  return (
    <div className={twMerge(clsx('relative', containerClassName))}>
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
        {...rest}
      >
        {children}
      </Swiper>
    </div>
  );
};

export default memo(CustomSwiper);
