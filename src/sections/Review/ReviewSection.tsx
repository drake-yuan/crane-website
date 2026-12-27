import { SectionHeader } from '@/components/common/SectionHeader';
import type { TrustContent } from '@/content/types';
import { assetPath, assetSrcSet } from '@/lib/asset';
import styles from './ReviewSection.module.css';

export function ReviewSection({ content }: { content: TrustContent }) {
  const capture = content.realEvidence.items.find((item) => item.src.includes('delivery'));

  return (
    <section id="trust" className="section" aria-labelledby="review-title">
      <div className="container">
        <SectionHeader
          titleLines={content.titleLines}
          lead={content.lead}
          id="review-title"
        />

        <div className={styles.main}>
          <div className={styles.ledger}>
            <div className={styles.ledgerHead}>
              <h3>{content.layers.title}</h3>
              <p>{content.layers.lead}</p>
            </div>
            <table className={styles.table}>
              <caption className="visually-hidden">{content.layers.title}</caption>
              <thead>
                <tr>
                  <th scope="col">{content.layers.headers[0]}</th>
                  <th scope="col">{content.layers.headers[1]}</th>
                </tr>
              </thead>
              <tbody>
                {content.layers.items.map((layer) => (
                  <tr key={layer.key}>
                    <td>
                      <strong>{layer.label}</strong>
                      <span className={styles.layerDetail}>{layer.detail}</span>
                    </td>
                    <td>
                      <span className={styles.state} data-state={layer.state}>
                        {layer.stateLabel}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className={styles.footnote}>{content.layers.footer}</p>
            <p className={styles.securityNotice}>{content.layers.securityNotice}</p>

            <div className={styles.boundary}>
              <h3>{content.localFirst.title}</h3>
              <p>{content.localFirst.body}</p>
              <div className={styles.boundaryCols}>
                <div>
                  <h4>{content.localFirst.keepsLocal}</h4>
                  <ul>
                    {content.localFirst.keepsItems.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4>{content.localFirst.leavesService}</h4>
                  <ul>
                    {content.localFirst.leavesItems.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {capture ? (
            <figure className={styles.capture}>
              <img
                src={assetPath(capture.src.replace('-1440', '-800'))}
                srcSet={assetSrcSet(capture.srcSet)}
                sizes="(max-width: 1024px) 100vw, 560px"
                width={capture.width}
                height={capture.height}
                alt={capture.alt}
                loading="eager"
                decoding="async"
              />
              <figcaption>
                <span className={styles.captureMark}>{content.realEvidence.badge}</span>
                <span>{content.realEvidence.body}</span>
              </figcaption>
            </figure>
          ) : (
            <p className={styles.footnote}>{content.realEvidence.body}</p>
          )}
        </div>
      </div>
    </section>
  );
}
