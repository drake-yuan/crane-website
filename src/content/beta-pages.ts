import type { Locale } from '@/i18n/config';
import type { BetaPagesContent } from './beta-pages.types';
import { betaPagesZh } from './beta-pages.zh';
import { betaPagesEn } from './beta-pages.en';

const dictionaries: Record<Locale, BetaPagesContent> = {
  zh: betaPagesZh,
  en: betaPagesEn,
};

export function getBetaPages(locale: Locale): BetaPagesContent {
  return dictionaries[locale];
}

export type { BetaPagesContent } from './beta-pages.types';
