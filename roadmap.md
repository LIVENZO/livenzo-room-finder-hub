## Bottom navigation
- [x] Add five-button mobile bottom navigation- [x] Reuse search, near-me, share, and profile flows
- [x] Verify active states and mobile layout

## Restaurant discount offer
- [x] Add secure one-redemption-per-device storage and redemption endpoint
- [x] Add renter profile banner and redemption screen
- [ ] Verify new and already-redeemed flows

## Navigation-safe popups
- [x] Keep all bottom sheets and drawers above mobile bottom navigation
- [x] Constrain centered dialogs to the usable mobile viewport
- [x] Verify representative sheets and dialogs on mobile and desktop

## Referral sharing
- [x] Open a referral popup from the mobile Share button
- [x] Reuse the existing WhatsApp referral link and message from the popup
- [x] Standardize referral rewards at ₹500

## Professional room search
- [x] Parse natural hostel, PG, flat, suitability, budget, amenity, and location intent
- [x] Add structured public database search with hard filters and relevance ranking
- [x] Add safe nearby-area fallback and helpful result messages
- [x] Verify required queries against real listings and the Find Room screen

## Full-screen search and suggestions
- [x] Inspect live location records and existing search integration
- [x] Add full-screen search with local recent history and keyboard-aware layout
- [x] Add confidence-ranked real-location and accommodation suggestions
- [x] Verify suggestion selection, back state, filters, and mobile layout (physical Android keyboard and authenticated booking remain unverified)

## Full-screen search hotspot option
- [x] Show the hotspot list directly below the full-screen search input
- [x] Reuse the existing hotspot selection and proximity results
- [x] Verify selection, typing filter, and normal text search on mobile

## Owner bottom navigation actions
- [x] Swap Near Me for Share and Share for List Room on the owner bar only
- [x] Make owner Home always open the owner dashboard
- [x] Verify owner and renter bars, Home, List Room prerequisite flow, and Share popup on mobile

## Floating WhatsApp support button
- [x] Show a green ripple-animated WhatsApp button bottom-right on the Student dashboard and property pages only
- [x] Reuse the existing support number and pre-filled message, adding the property name on property pages
- [x] Verify renter and owner states, message text, ripple count, and spacing above the bottom navigation (real sign-in unavailable: checked with a locally simulated session)

## WhatsApp sticker on Find Room
- [x] Show the floating WhatsApp sticker on the Find Room page for renters
- [x] Use the pre-filled message "Hi, I need help to find PG/Hostel/BHK."
- [x] Verify renter visibility on Find Room, dashboard and property pages, message text, ripple count, spacing above the bottom navigation, and owner absence (real sign-in unavailable: checked with a locally simulated session)

## Near Me and hotspot exclusivity
- [x] Cancelling the other filter whenever the user picks one, so only one location filter applies
- [x] Stop the automatic hotspot proximity fallback while Near Me is active
- [x] Verify Near Me, hotspot selection, and both switches on the live Find Room screen

## Public page headings
- [x] Describe the Notices page purpose in its heading
- [x] Describe the anonymous student chat purpose in its heading
- [x] Verify both headings and unchanged visible UI (real sign-in unavailable: checked with a locally simulated session)
