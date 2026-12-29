import { memo } from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

import CustomSwiper from './CustomSwiper.js';

interface ItemProps {
  link: string;
  Icon: React.ElementType;
  title: string;
  text?: string;
}

const itemClasses = 'border-brand-light/33 md:not-last:border-r';
const Item = ({ link, Icon, title, text }: ItemProps) => (
  <a
    className="hover-brightness fl-px-3/6 fl-gap-x-3/6 grid grid-cols-[auto_auto] gap-y-2 max-sm:items-center sm:grid-rows-[auto_auto]"
    href={link}
    target="_blank"
    rel="noopener noreferrer"
  >
    <div className="grid place-items-center place-self-center sm:row-span-2">
      <Icon />
    </div>

    <h2 className="text-2xl leading-[1.2] font-bold max-sm:hidden">{title}</h2>
    {text && <p className="max-md:wrap-anywhere">{text}</p>}
  </a>
);

const HeroPanel = ({ items }: { items: ItemProps[] }) => {
  return (
    <CustomSwiper
      containerClassName="from-panel/95 to-surface-deep fl-px-2/10 fl-py-4/6 fl-gap-x-1/3 flex items-center justify-between rounded-xl bg-radial bg-center lg:bg-size-[50%_2901%]"
      swiperClassName="fl-mt-1/4"
      wrapperClassName="grid grid-cols-3 grid-rows-[auto_auto] gap-x-6"
      slideClassName={twMerge(
        clsx(
          itemClasses,
          'max-xl:not-[.swiper-slide-visible]:border-r-transparent',
          'max-xl:[&.swiper-slide-visible:not(:has(~.swiper-slide-visible))]:border-r-transparent',
        ),
      )}

      disableAtBreakpoint="xl"

      arrow={{
        className: 'static translate-none',
        style: 'white-bordered',
        size: 'small',
        isAbsolute: false,
      }}

      watchSlidesProgress={true}
      breakpoints={{
        240: {
          slidesPerView: 1,
          spaceBetween: 0,
        },

        md: {
          slidesPerView: 2,
          spaceBetween: 24,
        },
      }}
    >
      {items.map((item) => (
        <Item {...item} />
      ))}
    </CustomSwiper>
  );
};

export default memo(HeroPanel);
