import test from 'node:test';
import assert from 'node:assert/strict';
import { site, navItems, featureCards } from '../src/content/site.mjs';

test('site content matches the requested Huahai ocean portfolio identity', () => {
  assert.equal(site.brand, '花海.tom');
  assert.equal(site.tagline, '灵感源于深海，火焰由此苏醒。');
  assert.deepEqual(navItems.map((item) => item.label), ['关于', '作品', '随笔', '联系']);
  assert.equal(featureCards.length, 4);
  assert.deepEqual(featureCards.map((card) => card.title), ['关于我', '作品', '随笔', '联系']);
});
