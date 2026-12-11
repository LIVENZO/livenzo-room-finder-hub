import { describe, expect, it } from 'vitest';
import { canUseHotspotFallback } from './locationFilter';
import type { Hotspot } from '@/services/HotspotService';

const cityMall: Hotspot = {
  id: 'hotspot-1',
  name: 'City Mall',
  latitude: 25.185,
  longitude: 75.835,
  city: 'Kota',
};

describe('Near Me and hotspot search are mutually exclusive', () => {
  it('never narrows results by hotspot while Near Me is active', () => {
    expect(canUseHotspotFallback(true, null)).toBe(false);
    expect(canUseHotspotFallback(true, cityMall)).toBe(false);
  });

  it('does not re-apply a hotspot that is already active', () => {
    expect(canUseHotspotFallback(false, cityMall)).toBe(false);
  });

  it('still allows the hotspot fallback for a plain text search', () => {
    expect(canUseHotspotFallback(false, null)).toBe(true);
  });
});
