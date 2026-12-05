// @vitest-environment jsdom
import { beforeEach, describe, expect, it, vi } from 'vitest';

const { insert, getSession } = vi.hoisted(() => ({ insert: vi.fn(), getSession: vi.fn() }));
vi.mock('@/integrations/supabase/client', () => ({
  supabase: {
    auth: { getSession },
    from: () => ({ insert }),
  },
}));

import {
  getLastSearchContext,
  schedulePropertyView,
  trackBehaviour,
  trackSearchSubmitted,
} from './BehaviourTrackingService';

const roomId = '8ef1bc9a-d719-4d24-b50a-cb793b676b3d';
const flush = async () => {
  await Promise.resolve();
  await Promise.resolve();
};

describe('user behaviour tracking', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.clearAllMocks();
    localStorage.clear();
    sessionStorage.clear();
    getSession.mockResolvedValue({ data: { session: null } });
    insert.mockResolvedValue({ error: null });
  });

  it('records a submitted search with context and an anonymous session', async () => {
    trackSearchSubmitted({ query: 'hostel for boys', category: 'Hostel', nearMeUsed: false });
    await vi.advanceTimersByTimeAsync(500);
    await flush();
    expect(insert).toHaveBeenCalledTimes(1);
    expect(insert.mock.calls[0][0]).toMatchObject({
      event_type: 'search_submitted',
      user_id: null,
      search_context: { query: 'hostel for boys', category: 'Hostel', nearMeUsed: false },
    });
    expect(insert.mock.calls[0][0].anonymous_session_id).toBeTruthy();
  });

  it('debounces searches and skips identical consecutive submissions', async () => {
    trackSearchSubmitted({ query: 'boys hostel' });
    trackSearchSubmitted({ query: 'boys hostel near Allen' });
    await vi.advanceTimersByTimeAsync(500);
    trackSearchSubmitted({ query: 'boys hostel near Allen' });
    await vi.advanceTimersByTimeAsync(500);
    await flush();
    expect(insert).toHaveBeenCalledTimes(1);
    expect(insert.mock.calls[0][0].search_context.query).toBe('boys hostel near Allen');
  });

  it('counts an actual visible room view once, not a room fetch', async () => {
    const cancel = schedulePropertyView(roomId);
    await vi.advanceTimersByTimeAsync(1999);
    expect(insert).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(1);
    schedulePropertyView(roomId);
    await vi.advanceTimersByTimeAsync(2000);
    await flush();
    cancel();
    expect(insert).toHaveBeenCalledTimes(1);
    expect(insert.mock.calls[0][0]).toMatchObject({ event_type: 'property_viewed', room_id: roomId });
  });

  it('cancels a view when the visitor leaves before two seconds', async () => {
    const cancel = schedulePropertyView(roomId);
    cancel();
    await vi.advanceTimersByTimeAsync(2000);
    expect(insert).not.toHaveBeenCalled();
  });

  it('deduplicates rapid repeat events using a stable idempotency key', async () => {
    trackBehaviour('book_visit_tapped', { roomId });
    trackBehaviour('book_visit_tapped', { roomId });
    await flush();
    expect(insert).toHaveBeenCalledTimes(1);
  });

  it('records each remaining event type and attaches the last search context', async () => {
    trackSearchSubmitted({ query: 'PG in Talwandi', category: 'PG' });
    await vi.advanceTimersByTimeAsync(500);
    for (const event of ['property_saved', 'book_visit_tapped', 'book_room_tapped', 'visit_request_submitted', 'booking_enquiry_submitted'] as const) {
      trackBehaviour(event, { roomId, context: getLastSearchContext(), dedupe: false });
    }
    await flush();
    expect(insert.mock.calls.map(call => call[0].event_type)).toEqual(expect.arrayContaining([
      'property_saved', 'book_visit_tapped', 'book_room_tapped', 'visit_request_submitted', 'booking_enquiry_submitted',
    ]));
    expect(insert.mock.calls.at(-1)[0].search_context.query).toBe('PG in Talwandi');
  });

  it('stores the authenticated user ID without personal profile fields', async () => {
    const userId = '1b26a4bc-b0a9-4b47-af1d-83b2b344de8c';
    getSession.mockResolvedValue({ data: { session: { user: { id: userId, phone: 'secret' } } } });
    trackBehaviour('property_saved', { roomId });
    await flush();
    expect(insert.mock.calls[0][0].user_id).toBe(userId);
    expect(JSON.stringify(insert.mock.calls[0][0])).not.toContain('secret');
    expect(insert.mock.calls[0][0]).not.toHaveProperty('phone');
  });

  it('never throws or affects the caller when storage and inserts fail', async () => {
    getSession.mockRejectedValue(new Error('offline'));
    expect(() => trackBehaviour('book_room_tapped', { roomId })).not.toThrow();
    await flush();
    expect(insert).not.toHaveBeenCalled();
  });
});
