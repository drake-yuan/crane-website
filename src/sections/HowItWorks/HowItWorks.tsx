import { SectionHeader } from '@/components/common/SectionHeader';
import type { WorkflowContent } from '@/content/types';
import styles from './HowItWorks.module.css';

type Props = {
  content: WorkflowContent;
};

export function HowItWorks({ content }: Props) {
  return (
    <section id="workflow" className={`section ${styles.section}`} aria-labelledby="workflow-title">
      <div className="container">
        <SectionHeader
          id="workflow-title"
          kicker={content.kicker}
          titleLines={content.titleLines}
          lead={content.lead}
        />

        <ol className={styles.rail}>
          {content.steps.map((step) => (
            <li key={step.index} className={styles.step} data-status={step.status}>
              <div className={styles.stepTop}>
                <span className={styles.node} aria-hidden="true">
                  {step.index}
                </span>
              </div>
              <div className={styles.card}>
                <h3 className={styles.title}>{step.title}</h3>
                <p className={styles.body}>{step.body}</p>
                <span className={styles.status}>
                  <span className={styles.statusMark} aria-hidden="true" />
                  {step.statusLabel}
                </span>
              </div>
            </li>
          ))}
        </ol>

        <div className={styles.footnote}>
          <p>{content.disclaimer}</p>
          <ul className={styles.legend} aria-label={content.statusLegend.label}>
            <li data-status="implemented">
              <span className={styles.legendMark} aria-hidden="true" />
              {content.statusLegend.implemented}
            </li>
            <li data-status="partial">
              <span className={styles.legendMark} aria-hidden="true" />
              {content.statusLegend.partial}
            </li>
            <li data-status="direction">
              <span className={styles.legendMark} aria-hidden="true" />
              {content.statusLegend.direction}
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
