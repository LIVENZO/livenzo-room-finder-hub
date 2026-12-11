# Project architecture decisions

- Mobile bottom-navigation actions use React Router state to trigger existing Find Room search and Near Me controls without duplicating routes or filter logic.
- Mobile referral sharing reuses the shared WhatsApp referral action, so referral link and message generation stay centralized.
- Restaurant offer redemptions are created only by an authenticated Edge Function and keyed by a hashed installation identifier because account identity alone cannot enforce one claim per device.
- Shared bottom-sheet, drawer, and dialog primitives reserve the mobile bottom-navigation height so every popup action remains visible and clickable.
- Natural-language room search uses one public ranked database function with explicit type, suitability, and budget constraints applied before relevance scoring, so hard requirements cannot be overridden by text matches.
- Full-screen search keeps Find Room mounted using a router-history overlay; drafts submit once to the existing search flow, hotspot rows under the input reuse the existing hotspot-selection action, and name-only suggestions are cached from an invoker-RLS catalog with local device history to avoid per-keystroke property requests and personal-data collection.
- Mobile bottom-navigation tabs are resolved from the signed-in role in one place, so owner Home always opens the owner dashboard and the owner List Room action reuses the shared prerequisite hook instead of duplicating that flow.- Swipe-between-tabs lives in BottomNavigation as one document touch listener that calls the same tab actions, skipping inputs, dialogs, carousels and horizontally scrollable areas so swipes never fight scrolling.
