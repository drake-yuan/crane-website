import Link from 'next/link';
import styles from './NotFoundView.module.css';

/**
 * Bilingual 404 body. Static export generates a single `404.html`, which the
 * host serves for any unknown path; both locale roots share this view.
 */
export function NotFoundView() {
  return (
    <main id="main" className={styles.main}>
      <div className={`container ${styles.inner}`}>
        <p className={styles.code}>404</p>
        <h1 className={styles.title}>
          这个页面不在这里。
          <span>This page is not here.</span>
        </h1>
        <p className={styles.body}>
          链接可能已经改变，或者页面从未存在过。回到首页继续了解 Crane。
          <span>The link may have changed, or the page never existed. Return to the homepage.</span>
        </p>
        <div className={styles.actions}>
          <Link href="/" className={styles.primary}>
            返回中文首页
          </Link>
          <Link href="/en" className={styles.secondary}>
            Go to the English site
          </Link>
        </div>
      </div>
    </main>
  );
}
