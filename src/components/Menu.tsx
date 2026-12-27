import { memo } from 'react';

type ItemType = { link: string; label: string };

const Item = ({ link, label }: ItemType) => (
  <li key={link}>
    <a className="link" href={link}>
      {label}
    </a>
  </li>
);

interface Props {
  items: ItemType[];
  className?: string;
}

const Menu = ({ className, items }: Props) => {
  return (
    <ul className={className}>
      {items.map((item) => (
        <Item {...item} />
      ))}
    </ul>
  );
};

export default memo(Menu);
