import { Icon } from '@/components/common/Icon';
import { SectionHeader } from '@/components/common/SectionHeader';
import type { TrustContent } from '@/content/types';
import { assetPath, assetSrcSet } from '@/lib/asset';
import styles from './TrustAndControl.module.css';

type Props = {
  content: TrustContent;
};

const layerIcons = {
  recorded: 'trace',
  verified: 'check',
  partial: 'shield',
  pending: 'layers',
} as const;

export function TrustAndControl({ content }: Props) {
  const { guards, layers, localFirst, realEvidence } = content;

  return (
    <section id="trust" className={`section ${styles.section}`} aria-labelledby="trust-title">
      <div className="container">
        <SectionHeader
          id="trust-title"
          kicker={content.kicker}
          titleLines={content.titleLines}
          lead={content.lead}
        />

        <div className={styles.panels}>
          <article className={styles.panel}>
            <div className={styles.panelHead}>
              <span className={styles.panelIcon} aria-hidden="true">
                <Icon name="shield" size={18} />
              </span>
              <div>
                <h3 className={styles.panelTitle}>{guards.title}</h3>
                <p className={styles.panelLead}>{guards.lead}</p>
              </div>
            </div>
            <ul className={styles.guards}>
              {guards.items.map((item) => (
                <li key={item.title} className={styles.guard}>
                  <span className={styles.guardMark} aria-hidden="true">
                    <Icon name="check" size={12} strokeWidth={2} />
                  </span>
                  <div>
                    <strong className={styles.guardTitle}>{item.title}</strong>
                    <p className={styles.guardDetail}>{item.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </article>

          <article className={styles.panel}>
            <div className={styles.panelHead}>
              <span className={styles.panelIcon} aria-hidden="true">
                <Icon name="layers" size={18} />
              </span>
              <div>
                <h3 className={styles.panelTitle}>{layers.title}</h3>
                <p className={styles.panelLead}>{layers.lead}</p>
              </div>
            </div>

            <ul className={styles.layers}>
              {layers.items.map((layer) => (
                <li key={layer.key} className={styles.layer} data-state={layer.state}>
                  <span className={styles.layerIcon} aria-hidden="true">
                    <Icon name={layerIcons[layer.state]} size={13} />
                  </span>
                  <div className={styles.layerBody}>
                    <span className={styles.layerKey}>{layer.key}</span>
                    <strong className={styles.layerLabel}>{layer.label}</strong>
                    <p className={styles.layerDetail}>{layer.detail}</p>
                  </div>
                  <span className={styles.layerState}>{layer.stateLabel}</span>
                </li>
              ))}
            </ul>
            <p className={styles.panelFoot}>{layers.footer}</p>
          </article>
        </div>

        <aside className={styles.localFirst}>
          <span className={styles.localFirstIcon} aria-hidden="true">
            <Icon name="globe" size={18} />
          </span>
          <div>
            <h3 className={styles.localFirstTitle}>{localFirst.title}</h3>
            <p className={styles.localFirstBody}>{localFirst.body}</p>
          </div>
        </aside>

        <div className={styles.evidence}>
          <header className={styles.evidenceHead}>
            <span className={styles.evidenceBadge}>{realEvidence.badge}</span>
            <h3 className={styles.evidenceTitle}>{realEvidence.title}</h3>
            <p className={styles.evidenceBody}>{realEvidence.body}</p>
          </header>

          <div className={styles.evidenceGrid}>
            {realEvidence.items.map((item) => (
              <figure key={item.src} className={styles.evidenceItem}>
                <div className={styles.evidenceFrame}>
                  <img
                    src={assetPath(item.src)}
                    srcSet={assetSrcSet(item.srcSet)}
                    sizes="(max-width: 900px) 100vw, 560px"
                    width={item.width}
                    height={item.height}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <figcaption>
                  <span className={styles.evidenceEyebrow}>{item.eyebrow}</span>
                  <p className={styles.evidenceCaption}>{item.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
