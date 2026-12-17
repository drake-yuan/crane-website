import { Icon, type IconName } from '@/components/common/Icon';
import type { HeroContent } from '@/content/types';
import styles from './ExecutionFlowVisual.module.css';

const stageIcons: IconName[] = ['target', 'nodes', 'terminal', 'check'];

type Props = {
  visual: HeroContent['visual'];
};

/**
 * Faithful port of the approved V2.1 hero execution-chain visual
 * (docs/design/index.html `.flow-card`), including the orbit decoration and
 * the sweep animation. Content comes from the locale dictionaries; the
 * "conceptual model" note below the card keeps the honesty requirement.
 */
export function ExecutionFlowVisual({ visual }: Props) {
  return (
    <div className={styles.visual}>
      <div className={styles.orbit} aria-hidden="true" />

      <div className={styles.card}>
        <div className={styles.head}>
          <span className={styles.cardTitle}>{visual.title}</span>
          <span className={styles.live}>
            <span className={styles.liveDot} aria-hidden="true" />
            {visual.badge}
          </span>
        </div>

        <div className={styles.goal}>
          <span className={styles.goalLabel}>{visual.goal.label}</span>
          <p className={styles.goalText}>{visual.goal.text}</p>
        </div>

        <ol className={styles.rail}>
          {visual.stages.map((stage, index) => (
            <li key={stage.index} className={styles.node} data-connector={index > 0}>
              <span className={styles.nodeIcon} aria-hidden="true">
                <Icon name={stageIcons[index] ?? 'task'} size={16} />
              </span>
              <div className={styles.nodeBody}>
                <span className={styles.nodeMeta}>{stage.meta}</span>
                <strong className={styles.nodeTitle}>{stage.title}</strong>
                <span className={styles.nodeDetail}>{stage.detail}</span>
              </div>
              <span className={styles.nodeTag}>{stage.tag}</span>
            </li>
          ))}
        </ol>

        <div className={styles.foot}>
          <span className={styles.footLabel}>{visual.footer.title}</span>
          <ul className={styles.footItems}>
            {visual.footer.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      <p className={styles.note}>{visual.note}</p>
    </div>
  );
}
