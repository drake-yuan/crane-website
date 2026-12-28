'use client';

import { useRef, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { siteConfig } from '@/config/site';
import type { FeedbackPageContent } from '@/content/beta-pages.types';
import { localePath, type Locale } from '@/i18n/config';
import { trackEvent } from '@/lib/analytics';
import { releaseManifest } from '@/lib/release';
import styles from './Pages.module.css';

type FormState = {
  type: string;
  title: string;
  description: string;
  version: string;
  os: string;
  arch: string;
  contact: string;
  diagnostics: string;
};

type FormErrors = Partial<Record<'type' | 'title' | 'description' | 'os' | 'arch', string>>;

const TYPE_PREFIX: Record<string, string> = {
  bug: 'Bug',
  feature: 'Feature',
  'agent-integration': 'Agent Integration',
  general: 'Feedback',
};

export function FeedbackForm({
  locale,
  content,
}: {
  locale: Locale;
  content: FeedbackPageContent;
}) {
  const [form, setForm] = useState<FormState>({
    type: 'bug',
    title: '',
    description: '',
    version: releaseManifest.version,
    os: 'Windows 11',
    arch: 'x64',
    contact: '',
    diagnostics: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [previewOpen, setPreviewOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [issueUrl, setIssueUrl] = useState('');
  const startedRef = useRef(false);
  const successRef = useRef<HTMLDivElement>(null);

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  };

  const onFirstInteraction = () => {
    if (startedRef.current) return;
    startedRef.current = true;
    trackEvent('feedback_start', { feedback_type: form.type }, siteConfig.basePath);
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!content.form.types.some((option) => option.value === form.type)) {
      next.type = content.form.errors.type;
    }
    const title = form.title.trim();
    if (title.length < 3 || title.length > 120) next.title = content.form.errors.title;
    if (form.description.trim().length < 10) {
      next.description = content.form.errors.description;
    }
    if (!form.os) next.os = content.form.errors.os;
    if (!form.arch) next.arch = content.form.errors.arch;
    return next;
  };

  const buildIssueBody = (): string => {
    const typeLabel =
      content.form.types.find((option) => option.value === form.type)?.label ?? form.type;
    const lines = [
      '## Feedback type',
      typeLabel,
      '',
      '## Description',
      form.description.trim() || '(not filled in yet)',
      '',
      '## Environment',
      `- Crane version: ${form.version.trim() || releaseManifest.version}`,
      `- OS: ${form.os || '(not selected)'}`,
      `- Architecture: ${form.arch || '(not selected)'}`,
      '',
      '## Contact (optional)',
      form.contact.trim() || '(not provided)',
      '',
      '## Diagnostics (manually pasted, redacted)',
      form.diagnostics.trim() || '(not provided)',
      '',
      '---',
      `Submitted from the Crane website feedback form (${siteConfig.url}${localePath(locale, '/feedback')}).`,
      'No diagnostics or attachments were uploaded automatically.',
    ];
    return lines.join('\n');
  };

  const buildIssueTitle = (): string => {
    const prefix = TYPE_PREFIX[form.type] ?? 'Feedback';
    const cleanTitle = form.title.trim().replace(/\s+/gu, ' ') || '(untitled)';
    return `[${prefix}] ${cleanTitle}`;
  };

  const buildIssueUrl = (): string => {
    const params = new URLSearchParams({
      title: buildIssueTitle(),
      body: buildIssueBody(),
    });
    return `${siteConfig.feedback.newIssueUrl}?${params.toString()}`;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onFirstInteraction();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setSubmitted(false);
      return;
    }
    const url = buildIssueUrl();
    setIssueUrl(url);
    setSubmitted(true);
    trackEvent('feedback_submit', { feedback_type: form.type }, siteConfig.basePath);
    window.open(url, '_blank', 'noopener,noreferrer');
    window.setTimeout(() => successRef.current?.scrollIntoView({ block: 'nearest' }), 50);
  };

  const f = content.form;

  return (
    <>
      <form
        className={styles.form}
        onSubmit={handleSubmit}
        onFocusCapture={onFirstInteraction}
        noValidate
      >
        <fieldset
          className={styles.fieldset}
          aria-describedby={errors.type ? 'feedback-type-error' : undefined}
        >
          <legend className={styles.legend}>
            {f.typeLabel} <span className={styles.required}>*</span>
          </legend>
          <div className={styles.radioGrid}>
            {f.types.map((option) => (
              <label key={option.value} className={styles.radioCard}>
                <input
                  type="radio"
                  name="feedback-type"
                  value={option.value}
                  checked={form.type === option.value}
                  onChange={() => update('type', option.value)}
                />
                <span>
                  <span className={styles.radioLabel}>{option.label}</span>
                  <span className={styles.radioHint}>{option.hint}</span>
                </span>
              </label>
            ))}
          </div>
          {errors.type ? (
            <p className={styles.error} id="feedback-type-error">
              {errors.type}
            </p>
          ) : null}
        </fieldset>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="feedback-title">
            {f.titleLabel} <span className={styles.required}>*</span>
          </label>
          <input
            id="feedback-title"
            className={styles.input}
            type="text"
            value={form.title}
            maxLength={140}
            placeholder={f.titlePlaceholder}
            aria-invalid={Boolean(errors.title)}
            aria-describedby={errors.title ? 'feedback-title-error' : undefined}
            onChange={(event) => update('title', event.target.value)}
          />
          {errors.title ? (
            <p className={styles.error} id="feedback-title-error">
              {errors.title}
            </p>
          ) : null}
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="feedback-description">
            {f.descriptionLabel} <span className={styles.required}>*</span>
          </label>
          <textarea
            id="feedback-description"
            className={styles.textarea}
            value={form.description}
            placeholder={f.descriptionPlaceholder}
            aria-invalid={Boolean(errors.description)}
            aria-describedby={errors.description ? 'feedback-description-error' : undefined}
            onChange={(event) => update('description', event.target.value)}
          />
          {errors.description ? (
            <p className={styles.error} id="feedback-description-error">
              {errors.description}
            </p>
          ) : null}
        </div>

        <div className={styles.fieldRow}>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="feedback-version">
              {f.versionLabel}
            </label>
            <input
              id="feedback-version"
              className={styles.input}
              type="text"
              value={form.version}
              onChange={(event) => update('version', event.target.value)}
            />
          </div>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="feedback-os">
              {f.osLabel} <span className={styles.required}>*</span>
            </label>
            <select
              id="feedback-os"
              className={styles.select}
              value={form.os}
              aria-invalid={Boolean(errors.os)}
              onChange={(event) => update('os', event.target.value)}
            >
              {f.osOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            {errors.os ? <p className={styles.error}>{errors.os}</p> : null}
          </div>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="feedback-arch">
              {f.archLabel} <span className={styles.required}>*</span>
            </label>
            <select
              id="feedback-arch"
              className={styles.select}
              value={form.arch}
              aria-invalid={Boolean(errors.arch)}
              onChange={(event) => update('arch', event.target.value)}
            >
              {f.archOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            {errors.arch ? <p className={styles.error}>{errors.arch}</p> : null}
          </div>
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="feedback-contact">
            {f.contactLabel}
          </label>
          <input
            id="feedback-contact"
            className={styles.input}
            type="text"
            value={form.contact}
            placeholder={f.contactPlaceholder}
            onChange={(event) => update('contact', event.target.value)}
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="feedback-diagnostics">
            {f.diagnosticsLabel}
          </label>
          <p className={styles.fieldHint}>{f.diagnosticsHint}</p>
          <ul className={styles.redactList}>
            {f.redactList.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <textarea
            id="feedback-diagnostics"
            className={styles.textarea}
            value={form.diagnostics}
            placeholder={f.diagnosticsPlaceholder}
            onChange={(event) => update('diagnostics', event.target.value)}
          />
          <p className={styles.fieldHint}>{f.diagnosticsDefaultOff}</p>
        </div>

        <div className={styles.ctaRow} style={{ marginTop: 0 }}>
          <button
            type="button"
            className={`${styles.button} ${styles.buttonSecondary} ${styles.buttonSmall}`}
            onClick={() => setPreviewOpen((open) => !open)}
            aria-expanded={previewOpen}
            aria-controls="feedback-preview"
          >
            {previewOpen ? f.previewHide : f.previewShow}
          </button>
          <button type="submit" className={styles.button} data-feedback-submit="true">
            {f.submitLabel}
          </button>
        </div>
        <p className={styles.fieldHint}>{f.requiredNote}</p>

        {previewOpen ? (
          <div className={styles.preview} id="feedback-preview">
            <h3>{f.previewTitle}</h3>
            <pre>
              {`${content.previewIssueTitleLabel}: ${buildIssueTitle()}\n\n${buildIssueBody()}`}
            </pre>
          </div>
        ) : null}
      </form>

      {submitted ? (
        <div
          className={styles.successBox}
          role="status"
          ref={successRef}
          data-feedback-success="true"
        >
          <p className={styles.successTitle}>{content.successTitle}</p>
          <p className={styles.successBody}>{content.successBody}</p>
          <p className={styles.successBody}>{content.successBlockedHint}</p>
          <div className={styles.inlineLinks}>
            <a
              className={styles.inlineLink}
              href={issueUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {content.successIssueLinkLabel}
            </a>
            <Link className={styles.inlineLink} href={localePath(locale, '/privacy')}>
              {content.privacyLinkLabel}
            </Link>
          </div>
        </div>
      ) : null}
    </>
  );
}
