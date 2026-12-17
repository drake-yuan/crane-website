import { SectionHeader } from '@/components/common/SectionHeader';
import type { ProductContent } from '@/content/types';
import { siteConfig } from '@/config/site';
import { assetPath, assetSrcSet } from '@/lib/asset';
import styles from './ProductShowcase.module.css';

type Props = {
  content: ProductContent;
};

export function ProductShowcase({ content }: Props) {
  return (
    <section id="product" className={`section ${styles.section}`} aria-labelledby="product-title">
      <div className="container">
        <SectionHeader
          id="product-title"
          kicker={content.kicker}
          titleLines={content.titleLines}
          lead={content.lead}
        />

        <p className={styles.previewNote}>
          <span className={styles.previewBadge}>{content.previewBadge}</span>
          <span>{content.previewNote}</span>
        </p>

        <div className={styles.rows}>
          {content.screens.map((screen, index) => (
            <article
              key={screen.id}
              className={styles.row}
              data-flip={index % 2 === 1 ? 'true' : 'false'}
            >
              <div className={styles.copy}>
                <span className={styles.index}>{screen.index}</span>
                <p className={styles.eyebrow}>{screen.eyebrow}</p>
                <h3 className={styles.title}>{screen.title}</h3>
                <p className={styles.body}>{screen.body}</p>
                <p className={styles.source}>
                  <span className={styles.sourceDot} aria-hidden="true" />
                  {screen.source}
                </p>
              </div>

              <figure className={styles.figure}>
                <div className={styles.frame}>
                  <div className={styles.frameBar}>
                    <span className={styles.frameBrand}>
                      <img src={siteConfig.assets.appIcon} alt="" width={18} height={17} />
                      {siteConfig.productName}
                    </span>
                    <span className={styles.frameLabel}>{content.previewBadge}</span>
                  </div>
                  <div className={styles.frameScreen}>
                    <img
                      src={assetPath(screen.image.src)}
                      srcSet={assetSrcSet(screen.image.srcSet)}
                      sizes="(max-width: 980px) 100vw, 740px"
                      width={screen.image.width}
                      height={screen.image.height}
                      alt={screen.image.alt}
                      loading={index === 0 ? 'eager' : 'lazy'}
                      fetchPriority={index === 0 ? 'high' : 'auto'}
                      decoding="async"
                    />
                  </div>
                </div>
              </figure>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
