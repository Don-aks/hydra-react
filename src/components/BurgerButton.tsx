import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

interface Props extends React.AriaAttributes {
  isMenuOpen: boolean;
  className?: string;
  onClick?(): void;
}

const BurgerButton = ({ isMenuOpen, onClick, className, ...aria }: Props) => {
  const lineClasses = 'w-9 h-1 bg-brand-gradient rounded-10 transition-transform';

  return (
    <button
      className={twMerge(
        clsx(
          'hover-brightness relative grid justify-items-end gap-y-2',
          'before:absolute before:top-1/2 before:left-1/2 before:size-11 before:-translate-1/2',
          'focus-visible:outline-transparent',
          'focus-visible:before:rounded-sm focus-visible:before:outline-1 focus-visible:before:outline-current',
          className,
        ),
      )}
      type="button"
      onClick={onClick}
      {...aria}
    >
      <span className={twMerge(clsx(lineClasses, isMenuOpen && 'translate-y-3 -rotate-45'))}></span>

      <span
        className={twMerge(clsx(lineClasses, 'w-6 transition-opacity', isMenuOpen && 'opacity-0'))}
      ></span>

      <span className={twMerge(clsx(lineClasses, isMenuOpen && '-translate-y-3 rotate-45'))}></span>
    </button>
  );
};

export default BurgerButton;
