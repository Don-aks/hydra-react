import clsx from 'clsx';
import { memo } from 'react';
import { twMerge } from 'tailwind-merge';

interface Props {
  className?: string;
  variant?: 'primary' | 'secondary';
  size?: 'small' | 'normal';
  children: string | React.ReactNode;
  onClick?(): void;
}

interface LinkProps extends Props {
  href: string;
  type?: never;
}

interface ButtonProps extends Props {
  type?: React.ComponentProps<'button'>['type'];
  href?: never;
}

const Button: React.FC<LinkProps | ButtonProps> = ({
  children,
  className = '',
  variant = 'primary',
  size = 'normal',
  type = 'button',
  href,
}) => {
  const Component = href ? 'a' : 'button';

  return (
    <Component
      className={twMerge(
        clsx(
          'hover-brightness inline-flex items-center justify-center rounded p-4 font-bold uppercase',

          variant === 'primary' && 'text-brand-deep bg-brand-gradient',
          variant === 'secondary'
            && 'hover:text-brand-deep border-2 border-white text-white transition-colors hover:bg-white',

          size === 'normal' && 'min-w-70',
          size === 'small' && 'min-w-48',

          className,
        ),
      )}
      href={href}
      type={!href ? type : undefined}
    >
      {children}
    </Component>
  );
};

export default memo(Button);
