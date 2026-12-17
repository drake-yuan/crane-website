import type { Advantage, AdvantageVisualLabels } from '@/content/types';
import styles from './AdvantageVisual.module.css';

type Props = {
  variant: Advantage['visual'];
  labels: AdvantageVisualLabels;
};

/**
 * Small conceptual diagrams. They explain a mechanism, not a live system; the
 * surrounding copy says so. Product stage names stay in their technical form.
 */
export function AdvantageVisual({ variant, labels }: Props) {
  if (variant === 'task-model') {
    return (
      <div className={styles.canvas} data-variant="task-model">
        <div className={styles.stack}>
          <div className={styles.modelRow} data-level="task">
            <span className={styles.modelKey}>TASK</span>
            <span className={styles.modelValue}>{labels.task}</span>
          </div>
          <div className={styles.modelRow} data-level="run">
            <span className={styles.modelKey}>RUN</span>
            <span className={styles.modelValue}>{labels.run}</span>
          </div>
          <div className={styles.modelRow} data-level="attempt">
            <span className={styles.modelKey}>ATTEMPT</span>
            <span className={styles.modelValue}>{labels.attempt}</span>
          </div>
        </div>
        <span className={styles.canvasNote}>{labels.taskNote}</span>
      </div>
    );
  }

  if (variant === 'handoff') {
    return (
      <div className={styles.canvas} data-variant="handoff">
        <div className={styles.handoffRow}>
          <span className={styles.agentChip}>Agent A</span>
          <span className={styles.flowArrow} aria-hidden="true">
            <i />
          </span>
          <div className={styles.package}>
            <span className={styles.packageHead}>HANDOFF · v2</span>
            <span className={styles.packageLine} />
            <span className={styles.packageLine} data-short="true" />
            <span className={styles.packageLine} data-short="shorter" />
          </div>
          <span className={styles.flowArrow} aria-hidden="true">
            <i />
          </span>
          <span className={styles.agentChip} data-accent="true">
            Agent B
          </span>
        </div>
        <span className={styles.canvasNote}>{labels.handoffNote}</span>
      </div>
    );
  }

  if (variant === 'recovery') {
    return (
      <div className={styles.canvas} data-variant="recovery">
        <ol className={styles.timeline}>
          <li className={styles.timelineItem} data-state="done">
            <span className={styles.timelineDot} />
            <span className={styles.timelineLabel}>running</span>
          </li>
          <li className={styles.timelineItem} data-state="failed">
            <span className={styles.timelineDot} />
            <span className={styles.timelineLabel}>failed</span>
          </li>
          <li className={styles.timelineItem} data-state="checkpoint">
            <span className={styles.timelineDot} />
            <span className={styles.timelineLabel}>checkpoint</span>
          </li>
          <li className={styles.timelineItem} data-state="retry">
            <span className={styles.timelineDot} />
            <span className={styles.timelineLabel}>retry</span>
          </li>
          <li className={styles.timelineItem} data-state="done">
            <span className={styles.timelineDot} />
            <span className={styles.timelineLabel}>verifying</span>
          </li>
        </ol>
        <span className={styles.canvasNote}>{labels.recoveryNote}</span>
      </div>
    );
  }

  return (
    <div className={styles.canvas} data-variant="evidence">
      <ul className={styles.evidenceList}>
        <li>
          <span className={styles.evidenceMark} data-mark="claim" aria-hidden="true" />
          <span className={styles.evidenceKey}>AGENT REPORTED</span>
          <span className={styles.evidenceState}>{labels.states.recorded}</span>
        </li>
        <li>
          <span className={styles.evidenceMark} data-mark="pass" aria-hidden="true" />
          <span className={styles.evidenceKey}>TOOL VERIFIED</span>
          <span className={styles.evidenceState}>{labels.states.verified}</span>
        </li>
        <li>
          <span className={styles.evidenceMark} data-mark="check" aria-hidden="true" />
          <span className={styles.evidenceKey}>POLICY PASSED</span>
          <span className={styles.evidenceState}>{labels.states.policy}</span>
        </li>
        <li>
          <span className={styles.evidenceMark} data-mark="pending" aria-hidden="true" />
          <span className={styles.evidenceKey}>HUMAN ACCEPTED</span>
          <span className={styles.evidenceState}>{labels.states.human}</span>
        </li>
      </ul>
    </div>
  );
}
