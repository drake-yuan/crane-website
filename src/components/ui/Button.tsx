import Link from 'next/link';
import type { ReactNode } from 'react';
import { Icon } from '@/components/common/Icon';
import styles from './Button.module.css';

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'quiet';
  inverse?: boolean;
  withArrow?: boolean;
  className?: string;
  analyticsEvent?: string;
  analyticsPlatform?: string;
};

export function Button({
  href,
  children,
  variant = 'primary',
  inverse = false,
  withArrow = false,
  className,
  analyticsEvent,
  analyticsPlatform,
}: ButtonProps) {
  return (
    <Link
      href={href}
      className={`${styles.button} ${styles[variant]} ${inverse ? styles.inverse : ''} ${className ?? ''}`}
      data-analytics-event={analyticsEvent}
      data-platform={analyticsPlatform}
    >
      <span>{children}</span>
      {withArrow ? <Icon name="arrow-up-right" size={16} strokeWidth={1.8} /> : null}
    </Link>
  );
}
