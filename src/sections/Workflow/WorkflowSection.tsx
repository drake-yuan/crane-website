import { SectionHeader } from '@/components/common/SectionHeader';
import type { HeroVisualStage, WorkflowContent } from '@/content/types';
import { assetPath, assetSrcSet } from '@/lib/asset';
import type { Locale } from '@/i18n/config';
import styles from './WorkflowSection.module.css';

type Props = {
  content: WorkflowContent;
  stages: HeroVisualStage[];
  locale: Locale;
};

export function WorkflowSection({ content, stages, locale }: Props) {
  const runImage = locale === 'en' ? 'en-light-run' : 'light-run';
  return (
    <section id="product" className="section" aria-labelledby="workflow-title">
      <div className="container">
        <SectionHeader
          kicker={content.kicker}
          showKicker
          titleLines={content.titleLines}
          lead={content.lead}
          id="workflow-title"
        />

        <div id="workflow" className={styles.rail} aria-label="Task stages">
          {stages.map((stage) => (
            <div key={stage.index} className={styles.stage}>
              <span className={styles.stageIndex}>{stage.index}</span>
              <strong className={styles.stageTitle}>{stage.title}</strong>
              <span className={styles.stageDetail}>{stage.detail}</span>
            </div>
          ))}
        </div>

        <div className={styles.detail}>
          <div className={styles.ledgerCol}>
            <h3 className={styles.ledgerTitle}>{content.statusLegend.label}</h3>
            <ol className={styles.steps}>
              {content.steps.map((step) => (
                <li key={step.index} className={styles.step}>
                  <span className={styles.stepIndex}>{step.index}</span>
                  <div className={styles.stepBody}>
                    <div className={styles.stepHead}>
                      <h4>{step.title}</h4>
                      <span className={styles.status} data-status={step.status}>
                        {step.statusLabel}
                      </span>
                    </div>
                    <p>{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className={styles.disclaimer}>{content.disclaimer}</p>
          </div>

          <figure className={styles.figure}>
            <img
              src={assetPath(`/images/product/${runImage}-1440.webp`)}
              srcSet={assetSrcSet(
                `/images/product/${runImage}-800.webp 800w, /images/product/${runImage}-1440.webp 1440w`,
              )}
              sizes="(max-width: 1024px) 100vw, 520px"
              width={1440}
              height={900}
              alt={content.screenshotAlt}
              loading="eager"
              decoding="async"
            />
            <figcaption>{content.screenshotCaption}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
