import type { Locale } from '@/i18n/config';
import type { SiteContent } from './types';
import { zhCN } from './zh';
import { en } from './en';

const dictionaries: Record<Locale, SiteContent> = {
  zh: zhCN,
  en,
};

export function getContent(locale: Locale): SiteContent {
  return dictionaries[locale];
}

export type { SiteContent } from './types';
