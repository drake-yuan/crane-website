'use client';

import { useState } from 'react';
import type { HeroContent } from '@/content/types';
import { siteConfig } from '@/config/site';
import { localePath, type Locale } from '@/i18n/config';
import { assetPath, assetSrcSet } from '@/lib/asset';
import { getArtifact, getArtifacts, isArtifactDownloadable } from '@/lib/release';
import { Button } from '@/components/ui/Button';
import styles from './HeroSection.module.css';

type Props = {
  hero: HeroContent;
  locale: Locale;
};

export function HeroSection({ hero, locale }: Props) {
  const [activeTab, setActiveTab] = useState(hero.tabs[0]?.id ?? '');
  const macArtifact = getArtifact('macos', 'arm64');
  const macDownloadable = isArtifactDownloadable(macArtifact);
  const linuxDownloadable = getArtifacts('linux', 'x64').some((artifact) =>
    isArtifactDownloadable(artifact),
  );
  const current = hero.tabs.find((tab) => tab.id === activeTab) ?? hero.tabs[0];

  return (
    <section id="top" className={styles.hero} aria-labelledby="hero-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>
            <span className={styles.eyebrowMark} aria-hidden="true" />
            {hero.eyebrow}
          </p>

          <h1 id="hero-title" className={styles.title}>
            {hero.titleLines.map((line, index) => (
              <span key={line} className={styles.titleLine} data-accent={index === hero.accentLine}>
                {line}
              </span>
            ))}
          </h1>

          <p className={styles.category}>{hero.category}</p>
          <p className={styles.description}>{hero.description}</p>

          <div className={styles.platformRow} role="group" aria-label="Platform">
            <span className={styles.platformActive}>
              <span className={styles.platformGlyph} aria-hidden="true">
                ✓
              </span>
              {hero.windowsLabel}
            </span>
            {macDownloadable ? (
              <a
                className={styles.platformLink}
                href={assetPath(localePath(locale, '/download'))}
                data-analytics-event="hero_download_click"
                data-platform="macos"
              >
                {hero.macosLabel}
              </a>
            ) : (
              <span className={styles.platformPending} aria-disabled="true">
                {hero.macosPendingLabel}
              </span>
            )}
            {linuxDownloadable ? (
              <a
                className={styles.platformLink}
                href={assetPath(localePath(locale, '/download'))}
                data-analytics-event="hero_download_click"
                data-platform="linux"
              >
                {hero.linuxLabel}
              </a>
            ) : null}
          </div>

          <div className={styles.actions}>
            <Button
              href={localePath(locale, hero.primaryCta.href)}
              withArrow
              analyticsEvent="hero_download_click"
            >
              {hero.primaryCta.label}
            </Button>
            <Button href={localePath(locale, hero.secondaryCta.href)} variant="secondary">
              {hero.secondaryCta.label}
            </Button>
            <a
              className={styles.heroLink}
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              data-analytics-event="github_click"
              data-placement="hero"
            >
              GitHub <span aria-hidden="true">↗</span>
            </a>
          </div>

          <p className={styles.statusLine}>{hero.statusLine}</p>

          <ul className={styles.proofs}>
            {hero.proofPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>

        <div className={styles.window}>
          <div className={styles.windowBar}>
            <div className={styles.windowTabs} role="tablist" aria-label="Product views">
              {hero.tabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  id={`hero-tab-${tab.id}`}
                  aria-selected={current?.id === tab.id}
                  aria-controls="hero-tabpanel"
                  className={styles.windowTab}
                  data-active={current?.id === tab.id ? 'true' : 'false'}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <span className={styles.windowTag}>Crane Desktop</span>
          </div>

          <div
            id="hero-tabpanel"
            role="tabpanel"
            aria-labelledby={current ? `hero-tab-${current.id}` : undefined}
            className={styles.windowStage}
          >
            {hero.tabs.map((tab) => (
              <img
                key={tab.id}
                className={styles.windowImage}
                src={assetPath(tab.src)}
                srcSet={assetSrcSet(tab.srcSet)}
                sizes="(max-width: 1024px) 100vw, 720px"
                width={tab.width}
                height={tab.height}
                alt={tab.alt}
                loading="eager"
                decoding="async"
                hidden={current?.id !== tab.id}
              />
            ))}
          </div>

          <div className={styles.windowFoot}>
            <span className={styles.sourceMark} aria-hidden="true" />
            <span>{current?.source}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
