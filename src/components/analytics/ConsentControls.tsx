'use client';

import { useEffect, useState } from 'react';
import type { PrivacyPageContent } from '@/content/beta-pages.types';
import { onConsentChange, readConsent, setConsent, type ConsentState } from '@/lib/analytics';
import styles from './Analytics.module.css';

export function ConsentControls({ content }: { content: PrivacyPageContent }) {
  const [mounted, setMounted] = useState(false);
  const [consent, setConsentState] = useState<ConsentState>('unset');

  useEffect(() => {
    setMounted(true);
    setConsentState(readConsent());
    return onConsentChange(setConsentState);
  }, []);

  const stateLabel =
    consent === 'allowed'
      ? content.consentStateAllowed
      : consent === 'denied'
        ? content.consentStateDenied
        : content.consentStateUnset;

  return (
    <div className={styles.consentControls} data-analytics-controls="true">
      <p className={styles.consentState} aria-live="polite">
        {content.consentStateLabel}: {mounted ? stateLabel : content.consentStateUnset}
      </p>
      <div className={styles.consentButtons}>
        <button
          type="button"
          className={styles.allowButton}
          data-analytics-consent="allowed"
          aria-pressed={mounted && consent === 'allowed'}
          onClick={() => setConsent('allowed')}
        >
          {content.consentAllow}
        </button>
        <button
          type="button"
          className={styles.denyButton}
          data-analytics-consent="denied"
          aria-pressed={mounted && consent === 'denied'}
          onClick={() => setConsent('denied')}
        >
          {content.consentDeny}
        </button>
      </div>
    </div>
  );
}
