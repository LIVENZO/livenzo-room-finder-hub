import type { Hotspot } from '@/services/HotspotService';

/**
 * Near Me and hotspot search are mutually exclusive: a result set is narrowed by
 * one location filter at a time. Selecting a hotspot cancels Near Me, and tapping
 * Near Me cancels the active hotspot.
 */
export const canUseHotspotFallback = (
  nearMeActive: boolean,
  activeHotspot: Hotspot | null,
): boolean => !nearMeActive && !activeHotspot;
