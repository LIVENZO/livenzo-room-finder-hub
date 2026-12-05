import { supabase } from "@/integrations/supabase/client";

export type BehaviourEventType =
  | "search_submitted"
  | "property_viewed"
  | "property_saved"
  | "book_visit_tapped"
  | "book_room_tapped"
  | "visit_request_submitted"
  | "booking_enquiry_submitted";

export interface SearchContext {
  query?: string;
  category?: string;
  nearMeUsed?: boolean;
  hotspotUsed?: string | null;
  filters?: Record<string, unknown>;
}

const SESSION_KEY = "livenzo_installation_id";
const DEDUPE_PREFIX = "livenzo_behaviour_dedupe:";
const CONTEXT_PREFIX = "livenzo_behaviour_context:";
const DEDUPE_WINDOW_MS = 30_000;
const recentEvents = new Map<string, number>();
const viewedRooms = new Set<string>();
let lastSearchContext: SearchContext = {};
let searchTimer: ReturnType<typeof setTimeout> | null = null;
let lastSearchSignature = "";

const randomId = () => {
  try {
    return crypto.randomUUID();
  } catch {
    return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  }
};

const getAnonymousSessionId = () => {
  try {
    const existing = localStorage.getItem(SESSION_KEY);
    if (existing) return existing;
    const created = randomId();
    localStorage.setItem(SESSION_KEY, created);
    return created;
  } catch {
    return randomId();
  }
};

const cleanContext = (context?: SearchContext): SearchContext => {
  if (!context) return lastSearchContext;
  const cleaned: SearchContext = {};
  if (context.query?.trim()) cleaned.query = context.query.trim().slice(0, 200);
  if (context.category) cleaned.category = context.category.slice(0, 50);
  if (typeof context.nearMeUsed === "boolean") cleaned.nearMeUsed = context.nearMeUsed;
  if (context.hotspotUsed) cleaned.hotspotUsed = context.hotspotUsed.slice(0, 150);
  if (context.filters && typeof context.filters === "object") {
    try {
      const serialized = JSON.stringify(context.filters);
      if (serialized.length <= 2000) cleaned.filters = context.filters;
    } catch {
      // Ignore non-serializable filter data.
    }
  }
  return cleaned;
};

const getEventKey = (
  eventType: BehaviourEventType,
  roomId: string | null,
  context: SearchContext,
) => `${eventType}:${roomId ?? "none"}:${JSON.stringify(context)}`;

const getIdempotencyKey = (eventKey: string) => {
  try {
    const storageKey = `${DEDUPE_PREFIX}${eventKey}`;
    const stored = sessionStorage.getItem(storageKey);
    if (stored) {
      const { key, timestamp } = JSON.parse(stored);
      if (Date.now() - timestamp < DEDUPE_WINDOW_MS) return key;
    }
    const key = randomId();
    sessionStorage.setItem(storageKey, JSON.stringify({ key, timestamp: Date.now() }));
    return key;
  } catch {
    return randomId();
  }
};

/** Fire-and-forget: tracking can never block or break the originating action. */
export const trackBehaviour = (
  eventType: BehaviourEventType,
  options: { roomId?: string | null; context?: SearchContext; dedupe?: boolean } = {},
): void => {
  try {
    const roomId = options.roomId ?? null;
    if (eventType === "property_viewed" && roomId) {
      if (viewedRooms.has(roomId)) return;
      viewedRooms.add(roomId);
    }

    const context = cleanContext(options.context);
    const eventKey = getEventKey(eventType, roomId, context);
    const shouldDedupe = options.dedupe !== false && eventType !== "property_viewed";
    if (shouldDedupe) {
      const previous = recentEvents.get(eventKey);
      if (previous && Date.now() - previous < DEDUPE_WINDOW_MS) return;
      recentEvents.set(eventKey, Date.now());
    }

    void (async () => {
      try {
        const { data: sessionData } = await supabase.auth.getSession();
        const userId = sessionData?.session?.user?.id ?? null;
        await (supabase as any).from("user_behaviour_events").insert({
          idempotency_key: getIdempotencyKey(eventKey),
          event_type: eventType,
          room_id: roomId,
          user_id: userId,
          anonymous_session_id: getAnonymousSessionId(),
          search_context: context,
        });
      } catch {
        // Analytics failures are intentionally invisible to app functionality.
      }
    })();
  } catch {
    // Never allow storage or serialization failures to affect the app.
  }
};

export const trackSearchSubmitted = (context: SearchContext): void => {
  try {
    if (searchTimer) clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      const cleaned = cleanContext(context);
      const signature = JSON.stringify(cleaned);
      if ((!cleaned.query && !cleaned.nearMeUsed && !cleaned.hotspotUsed) || signature === lastSearchSignature) return;
      lastSearchSignature = signature;
      lastSearchContext = cleaned;
      try {
        sessionStorage.setItem(CONTEXT_PREFIX, JSON.stringify(cleaned));
      } catch {
        // In-memory context is sufficient when storage is unavailable.
      }
      trackBehaviour("search_submitted", { context: cleaned });
    }, 500);
  } catch {
    // Tracking must not affect searching.
  }
};

export const getLastSearchContext = (): SearchContext => {
  try {
    const stored = sessionStorage.getItem(CONTEXT_PREFIX);
    return stored ? JSON.parse(stored) : lastSearchContext;
  } catch {
    return lastSearchContext;
  }
};

/** Count a view only after the room detail page has remained visible for two seconds. */
export const schedulePropertyView = (roomId: string): (() => void) => {
  const timer = setTimeout(() => {
    if (typeof document === "undefined" || document.visibilityState === "visible") {
      trackBehaviour("property_viewed", { roomId, context: getLastSearchContext() });
    }
  }, 2000);
  return () => clearTimeout(timer);
};
