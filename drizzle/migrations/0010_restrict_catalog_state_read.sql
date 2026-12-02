DROP POLICY IF EXISTS state_read ON public.channel_catalog_state;
CREATE POLICY state_read ON public.channel_catalog_state FOR SELECT TO anon, authenticated USING (id = 1);