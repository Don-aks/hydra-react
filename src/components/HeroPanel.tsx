import { memo } from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { SwiperSlide } from 'swiper/react';

import getTwBp from '@/utilities/getTwBp.js';
import CustomSwiper from './CustomSwiper.js';

import styles from './HeroPanel.module.css';

interface ItemProps {
  link: string;
  Icon: React.ElementType;
  title: string;
  text?: string;
}

const itemClasses = 'border-brand-light/33 md:not-last:border-r xl:not-last:pr-6';
const Item = ({ link, Icon, title, text }: ItemProps) => (
  <a
    className="hover-brightness fl-pr-3/6 fl-gap-x-3/6 grid grid-cols-[auto_auto] grid-rows-[auto_auto] gap-y-2"
    href={link}
    target="_blank"
    rel="noopener noreferrer"
  >
    <div className="row-span-2 grid size-18 place-items-center place-self-center">
      <Icon />
    </div>

    <h2 className="text-2xl leading-[1.2] font-bold">{title}</h2>
    {text && <p>{text}</p>}
  </a>
);

const HeroPanel = ({ items }: { items: ItemProps[] }) => {
  return (
    <CustomSwiper
      containerClassName="from-panel/95 to-surface-deep fl-px-4/10 fl-py-2/6 fl-gap-x-1/3 flex items-center justify-between rounded-xl bg-radial bg-size-[50%_2901%] bg-center"
      swiperClassName={clsx(styles.heroPanelSwiper, 'fl-mt-1/4')}
      wrapperClass="xl:grid xl:grid-cols-3 xl:grid-rows-[auto_auto] xl:gap-x-6"

      arrow={{
        className: 'static translate-none xl:hidden',
        style: 'white-bordered',
        size: 'small',
        isAbsolute: false,
      }}

      watchSlidesProgress={true}
      breakpoints={{
        240: {
          enabled: true,
          slidesPerView: 1,
          spaceBetween: 0,
        },

        [getTwBp('md')]: {
          enabled: true,
          slidesPerView: 2,
          spaceBetween: 24,
        },

        [getTwBp('xl')]: {
          enabled: false,
        },
      }}
    >
      {items.map((item) => (
        <SwiperSlide className={twMerge(clsx(itemClasses, 'xl:w-full!'))} key={item.link}>
          <Item {...item} />
        </SwiperSlide>
      ))}
    </CustomSwiper>
  );
};

export default memo(HeroPanel);
