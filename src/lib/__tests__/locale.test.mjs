import test from 'node:test';
import assert from 'node:assert/strict';

import {
  formatLocalizedDate,
  formatLocalizedTime,
  languagePreferenceLabel,
  languageNativeName,
  normalizeLanguagePreference,
  resolveLanguagePreference,
} from '../locale.ts';

test('system preference resolves Simplified Chinese locales to the Chinese interface', () => {
  assert.equal(resolveLanguagePreference('system', 'zh-CN'), 'zh');
  assert.equal(resolveLanguagePreference('system', 'zh-Hans-CN'), 'zh');
});

test('missing or invalid saved preferences follow the operating system', () => {
  assert.equal(normalizeLanguagePreference(null), 'system');
  assert.equal(normalizeLanguagePreference('unknown'), 'system');
  assert.equal(normalizeLanguagePreference('zh'), 'zh');
});

test('Chinese interface formats calendar dates and clock times for Chinese readers', () => {
  const instant = new Date('2026-07-23T15:05:00.000Z');

  assert.equal(formatLocalizedDate(instant, 'zh', 'UTC'), '2026年7月23日');
  assert.equal(formatLocalizedTime(instant, 'zh', 'UTC'), '15:05');
});

test('language choices stay recognizable even before the interface switches', () => {
  assert.equal(languageNativeName('en'), 'English');
  assert.equal(languageNativeName('zh'), '简体中文');
  assert.equal(languageNativeName('ja'), '日本語');
});

test('follow-system choice shows the language that will actually be used', () => {
  assert.equal(languagePreferenceLabel('system', 'zh', '跟随系统'), '跟随系统（简体中文）');
  assert.equal(languagePreferenceLabel('system', 'en', 'Follow system'), 'Follow system (English)');
  assert.equal(languagePreferenceLabel('zh', 'en', 'Follow system'), '简体中文');
});
