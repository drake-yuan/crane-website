import type { HeroContent } from '@/content/types';
import { siteConfig } from '@/config/site';
import { localePath, type Locale } from '@/i18n/config';
import { assetPath, assetSrcSet } from '@/lib/asset';
import { getArtifact, isPubliclyDownloadable } from '@/lib/release';
import { Button } from '@/components/ui/Button';
import { ExecutionFlowVisual } from './ExecutionFlowVisual';
import styles from './HeroSection.module.css';

type Props = {
  hero: HeroContent;
  locale: Locale;
};

export function HeroSection({ hero, locale }: Props) {
  const macArtifact = getArtifact('macos', 'arm64');
  const macDownloadable = isPubliclyDownloadable(macArtifact);

  return (
    <section id="top" className={styles.hero} aria-labelledby="hero-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>
            <span className={styles.eyebrowDot} aria-hidden="true" />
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

          <div className={styles.actions}>
            <Button
              href={localePath(locale, hero.primaryCta.href)}
              withArrow
              analyticsEvent="hero_download_click"
              analyticsPlatform="windows"
            >
              {hero.primaryCta.label}
            </Button>
            <Button href={localePath(locale, hero.secondaryCta.href)} variant="secondary">
              {hero.secondaryCta.label}
            </Button>
            {macDownloadable ? (
              <Button
                href={localePath(locale, '/download')}
                variant="secondary"
                analyticsEvent="hero_download_click"
                analyticsPlatform="macos"
              >
                {locale === 'zh' ? '下载 macOS 版' : 'Download for macOS'}
              </Button>
            ) : (
              <span className={styles.platformPending}>
                {locale === 'zh' ? 'macOS ARM64 · 即将开放' : 'macOS ARM64 · Coming soon'}
              </span>
            )}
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

          <ul className={styles.proofs}>
            {hero.proofPoints.map((point) => (
              <li key={point}>
                <span className={styles.proofDot} aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.visualWrap}>
          <ExecutionFlowVisual visual={hero.visual} />
          <figure className={styles.realShot}>
            <img
              src={assetPath(hero.realShot.src)}
              srcSet={assetSrcSet(hero.realShot.srcSet)}
              sizes="(max-width: 980px) 100vw, 520px"
              width={hero.realShot.width}
              height={hero.realShot.height}
              alt={hero.realShot.alt}
              loading="eager"
              decoding="async"
            />
            <figcaption>{hero.realShot.caption}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
