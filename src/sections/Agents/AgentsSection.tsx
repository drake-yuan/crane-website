import { SectionHeader } from '@/components/common/SectionHeader';
import type { AgentsContent } from '@/content/types';
import styles from './AgentsSection.module.css';

export function AgentsSection({ content }: { content: AgentsContent }) {
  return (
    <section id="agents" className="section" aria-labelledby="agents-title">
      <div className="container">
        <SectionHeader
          titleLines={content.titleLines}
          lead={content.lead}
          id="agents-title"
        />

        <div className={styles.layout}>
          <div className={styles.tableWrap}>
            <p className={styles.tableCaption}>{content.tableCaption}</p>
            <table className={styles.table}>
              <caption className="visually-hidden">{content.tableCaption}</caption>
              <thead>
                <tr>
                  <th scope="col">{content.headers[0]}</th>
                  <th scope="col">{content.headers[1]}</th>
                  <th scope="col">{content.headers[2]}</th>
                </tr>
              </thead>
              <tbody>
                {content.rows.map((row) => (
                  <tr key={row.name}>
                    <th scope="row">{row.name}</th>
                    <td>
                      <span className={styles.state} data-tone={row.tone}>
                        {row.state}
                      </span>
                    </td>
                    <td className={styles.detail}>{row.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <aside className={styles.guards} aria-labelledby="agents-guards-title">
            <h3 id="agents-guards-title">{content.guardsTitle}</h3>
            <ul>
              {content.guards.map((guard) => (
                <li key={guard.title}>
                  <strong>{guard.title}</strong>
                  <span>{guard.detail}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
