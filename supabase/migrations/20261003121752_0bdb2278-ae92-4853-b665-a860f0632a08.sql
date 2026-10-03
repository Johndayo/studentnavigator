CREATE TABLE public.institution_guides (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  university text NOT NULL,
  process_id text NOT NULL,
  title text NOT NULL,
  icon text NOT NULL DEFAULT 'FileText',
  category text NOT NULL DEFAULT 'clearance',
  deadline text,
  steps jsonb NOT NULL DEFAULT '[]'::jsonb,
  sort_order integer NOT NULL DEFAULT 0,
  status text NOT NULL DEFAULT 'draft',
  source text NOT NULL DEFAULT 'manual',
  updated_by uuid,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (university, process_id)
);
GRANT SELECT ON public.institution_guides TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.institution_guides TO authenticated;
GRANT ALL ON public.institution_guides TO service_role;
ALTER TABLE public.institution_guides ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can view published guides" ON public.institution_guides FOR SELECT
  USING (status = 'published' OR public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'moderator'));
CREATE POLICY "Staff can insert guides" ON public.institution_guides FOR INSERT TO authenticated
  WITH CHECK (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'moderator'));
CREATE POLICY "Staff can update guides" ON public.institution_guides FOR UPDATE TO authenticated
  USING (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'moderator'))
  WITH CHECK (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'moderator'));
CREATE POLICY "Staff can delete guides" ON public.institution_guides FOR DELETE TO authenticated
  USING (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'moderator'));
CREATE TRIGGER update_institution_guides_updated_at BEFORE UPDATE ON public.institution_guides
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE INDEX idx_institution_guides_uni ON public.institution_guides(university, status);

-- Staff can see pending crowd updates
CREATE POLICY "Staff can view all updates" ON public.crowd_updates FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'moderator'));

-- Admin team management helpers
CREATE OR REPLACE FUNCTION public.admin_set_role_by_email(_email text, _role app_role, _grant boolean)
RETURNS text LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE _uid uuid;
BEGIN
  IF NOT public.has_role(auth.uid(),'admin') THEN RAISE EXCEPTION 'Not allowed'; END IF;
  SELECT id INTO _uid FROM auth.users WHERE lower(email) = lower(trim(_email)) LIMIT 1;
  IF _uid IS NULL THEN RAISE EXCEPTION 'No account found with that email'; END IF;
  IF _grant THEN
    INSERT INTO public.user_roles(user_id, role) VALUES (_uid, _role) ON CONFLICT DO NOTHING;
  ELSE
    IF _uid = auth.uid() AND _role = 'admin' THEN RAISE EXCEPTION 'You cannot remove your own admin role'; END IF;
    DELETE FROM public.user_roles WHERE user_id = _uid AND role = _role;
  END IF;
  RETURN 'ok';
END $$;

CREATE OR REPLACE FUNCTION public.admin_list_staff()
RETURNS TABLE(user_id uuid, email text, role app_role) LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NOT public.has_role(auth.uid(),'admin') THEN RAISE EXCEPTION 'Not allowed'; END IF;
  RETURN QUERY SELECT r.user_id, u.email::text, r.role FROM public.user_roles r JOIN auth.users u ON u.id = r.user_id
    WHERE r.role IN ('admin','moderator') ORDER BY r.role, u.email;
END $$;

REVOKE EXECUTE ON FUNCTION public.admin_set_role_by_email(text, app_role, boolean) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.admin_list_staff() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.admin_set_role_by_email(text, app_role, boolean) TO authenticated;
GRANT EXECUTE ON FUNCTION public.admin_list_staff() TO authenticated;