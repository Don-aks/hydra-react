import { memo } from 'react';

interface ItemProps {
  link: string;
  Icon: React.ElementType;
  title: string;
  text?: string;
}

const Item = ({ link, Icon, title, text }: ItemProps) => (
  <li className="border-brand-light/33 not-last:border-r not-last:pr-6">
    <a
      className="hover-brightness grid grid-cols-[auto_auto] grid-rows-[auto_auto] gap-x-6 gap-y-2"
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
  </li>
);

const HeroPanel = ({ items }: { items: ItemProps[] }) => (
  <ul className="from-panel/95 to-surface-deep fl-px-0/10 fl-gap-x-4/6 grid grid-rows-[auto_auto] rounded-xl bg-radial bg-size-[50%_2901%] bg-center pt-10 pb-6 xl:grid-cols-3">
    {items.map((item) => (
      <Item {...item} />
    ))}
  </ul>
);

export default memo(HeroPanel);
