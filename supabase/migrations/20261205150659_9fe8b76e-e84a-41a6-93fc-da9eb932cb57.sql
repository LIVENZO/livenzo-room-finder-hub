CREATE TABLE public.user_behaviour_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  idempotency_key text NOT NULL UNIQUE CHECK (char_length(idempotency_key) BETWEEN 1 AND 100),
  event_type text NOT NULL CHECK (event_type IN ('search_submitted', 'property_viewed', 'property_saved', 'book_visit_tapped', 'book_room_tapped', 'visit_request_submitted', 'booking_enquiry_submitted')),
  room_id uuid,
  user_id uuid,
  anonymous_session_id uuid NOT NULL,
  search_context jsonb NOT NULL DEFAULT '{}'::jsonb CHECK (jsonb_typeof(search_context) = 'object' AND pg_column_size(search_context) <= 4096),
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.user_behaviour_events TO anon, authenticated;
GRANT ALL ON public.user_behaviour_events TO service_role;
ALTER TABLE public.user_behaviour_events ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Visitors can append their own behaviour events"
ON public.user_behaviour_events FOR INSERT TO anon, authenticated
WITH CHECK (
  anonymous_session_id IS NOT NULL
  AND (
    ((select auth.uid()) IS NULL AND user_id IS NULL)
    OR ((select auth.uid()) IS NOT NULL AND (select auth.uid()) = user_id)
  )
);
CREATE INDEX user_behaviour_events_user_created_idx ON public.user_behaviour_events (user_id, created_at DESC);
CREATE INDEX user_behaviour_events_room_event_idx ON public.user_behaviour_events (room_id, event_type);