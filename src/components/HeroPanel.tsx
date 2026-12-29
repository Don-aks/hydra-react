import { memo } from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { SwiperSlide } from 'swiper/react';

import getTwBp from '@/utilities/getTwBp.js';
import CustomSwiper from './CustomSwiper.js';

interface ItemProps {
  link: string;
  Icon: React.ElementType;
  title: string;
  text?: string;
}

const itemClasses = 'border-brand-light/33 md:not-last:border-r xl:not-last:pr-6';
const Item = ({ link, Icon, title, text }: ItemProps) => (
  <a
    className="hover-brightness fl-pr-3/6 fl-gap-x-1/6 grid grid-cols-[auto_auto] gap-y-2 max-sm:items-center sm:grid-rows-[auto_auto]"
    href={link}
    target="_blank"
    rel="noopener noreferrer"
  >
    <div className="grid size-18 place-items-center place-self-center sm:row-span-2">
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
      wrapperClass="xl:grid! xl:grid-cols-3 xl:grid-rows-[auto_auto] xl:gap-x-6 xl:transform-none!"
      breakpoint="xl"

      arrow={{
        className: 'static translate-none xl:hidden',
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

        [getTwBp('md')]: {
          slidesPerView: 2,
          spaceBetween: 24,
        },
      }}
    >
      {items.map((item) => (
        <SwiperSlide
          className={twMerge(
            clsx(
              itemClasses,
              'xl:w-full!',
              'max-xl:not-[.swiper-slide-visible]:border-r-transparent',
              'max-xl:[&.swiper-slide-visible:not(:has(~.swiper-slide-visible))]:border-r-transparent',
            ),
          )}
          key={item.link}
        >
          <Item {...item} />
        </SwiperSlide>
      ))}
    </CustomSwiper>
  );
};

export default memo(HeroPanel);
