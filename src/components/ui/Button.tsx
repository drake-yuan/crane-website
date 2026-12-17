import Link from 'next/link';
import type { ReactNode } from 'react';
import { Icon } from '@/components/common/Icon';
import styles from './Button.module.css';

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'quiet';
  withArrow?: boolean;
  className?: string;
};

export function Button({
  href,
  children,
  variant = 'primary',
  withArrow = false,
  className,
}: ButtonProps) {
  return (
    <Link href={href} className={`${styles.button} ${styles[variant]} ${className ?? ''}`}>
      <span>{children}</span>
      {withArrow ? <Icon name="arrow-up-right" size={16} strokeWidth={1.8} /> : null}
    </Link>
  );
}
