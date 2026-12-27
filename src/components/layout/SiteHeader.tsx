'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Icon } from '@/components/common/Icon';
import type { NavContent } from '@/content/types';
import { localeMeta, localePath, otherLocale, type Locale } from '@/i18n/config';
import { siteConfig } from '@/config/site';
import { assetPath } from '@/lib/asset';
import styles from './SiteHeader.module.css';

type SiteHeaderProps = {
  locale: Locale;
  nav: NavContent;
};

export function SiteHeader({ locale, nav }: SiteHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname() || '/';
  const targetLocale = otherLocale(locale);

  const resolveNavHref = (href: string) => {
    if (href.startsWith('#')) return assetPath(`${localePath(locale)}${href}`);
    if (href.startsWith('/')) return assetPath(localePath(locale, href));
    return href;
  };

  let neutralRoute = pathname;
  if (siteConfig.basePath && neutralRoute.startsWith(siteConfig.basePath)) {
    neutralRoute = neutralRoute.slice(siteConfig.basePath.length) || '/';
  }
  if (neutralRoute === '/en' || neutralRoute.startsWith('/en/')) {
    neutralRoute = neutralRoute.slice(3) || '/';
  }
  neutralRoute = neutralRoute.replace(/\/+$/u, '') || '/';
  const targetLocaleHref = assetPath(localePath(targetLocale, neutralRoute));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (panelRef.current?.contains(target) || menuButtonRef.current?.contains(target)) return;
      setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 960) setOpen(false);
    };

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('resize', onResize);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  const handleLanguageSwitch = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const hash = window.location.hash;
    if (!hash) return;
    event.preventDefault();
    window.location.href = `${targetLocaleHref}${hash}`;
  };

  return (
    <header className={styles.header} data-scrolled={scrolled ? 'true' : 'false'}>
      <div className={`container ${styles.inner}`}>
        <Link href={localePath(locale)} className={styles.brand} aria-label="Crane — home">
          <img
            src={siteConfig.assets.appIcon}
            alt=""
            width={40}
            height={38}
            className={styles.brandIcon}
          />
          <span className={styles.wordmark}>Crane</span>
        </Link>

        <nav className={styles.desktopNav} aria-label={nav.mainNavLabel}>
          <ul className={styles.navList}>
            {nav.links.map((link) => (
              <li key={link.href}>
                <a href={resolveNavHref(link.href)} className={styles.navLink}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <a
            href={targetLocaleHref}
            hrefLang={localeMeta[targetLocale].htmlLang}
            lang={localeMeta[targetLocale].htmlLang}
            className={styles.langSwitch}
            aria-label={`${nav.languageLabel}: ${localeMeta[targetLocale].label}`}
            onClick={handleLanguageSwitch}
            data-analytics-event="language_switch"
            data-platform={targetLocale}
          >
            <Icon name="globe" size={15} />
            <span>{localeMeta[targetLocale].shortLabel}</span>
          </a>

          <Link href={localePath(locale, nav.cta.href)} className={styles.headerCta}>
            <span>{nav.cta.label}</span>
            <Icon name="arrow-up-right" size={15} strokeWidth={1.8} />
          </Link>

          <button
            type="button"
            ref={menuButtonRef}
            className={styles.menuButton}
            aria-expanded={open}
            aria-controls="site-mobile-nav"
            aria-label={open ? nav.closeMenuLabel : nav.openMenuLabel}
            onClick={() => setOpen((value) => !value)}
          >
            <Icon name={open ? 'close' : 'menu'} size={22} />
          </button>
        </div>
      </div>

      <div
        id="site-mobile-nav"
        ref={panelRef}
        className={styles.mobilePanel}
        data-open={open ? 'true' : 'false'}
      >
        <nav aria-label={nav.mainNavLabel} className={styles.mobileNav}>
          <ul>
            {nav.links.map((link, index) => (
              <li key={link.href}>
                <a
                  href={resolveNavHref(link.href)}
                  className={styles.mobileLink}
                  onClick={() => setOpen(false)}
                >
                  <span className={styles.mobileIndex}>{String(index + 1).padStart(2, '0')}</span>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className={styles.mobileFoot}>
          <Link
            href={localePath(locale, nav.cta.href)}
            className={styles.mobileCta}
            onClick={() => setOpen(false)}
          >
            {nav.cta.label}
            <Icon name="arrow-up-right" size={16} strokeWidth={1.8} />
          </Link>
          <a
            href={targetLocaleHref}
            hrefLang={localeMeta[targetLocale].htmlLang}
            lang={localeMeta[targetLocale].htmlLang}
            className={styles.mobileLang}
            onClick={(event) => {
              setOpen(false);
              handleLanguageSwitch(event);
            }}
            data-analytics-event="language_switch"
            data-platform={targetLocale}
          >
            <Icon name="globe" size={15} />
            {localeMeta[targetLocale].label}
          </a>
        </div>
      </div>
    </header>
  );
}
