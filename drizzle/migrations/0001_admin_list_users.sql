CREATE OR REPLACE FUNCTION public.admin_list_users()
RETURNS TABLE(user_id uuid, contact text, display_name text, university text, faculty text, department text, level text, stage text, created_at timestamptz, last_sign_in_at timestamptz, steps_done bigint, docs_checked bigint)
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  IF NOT (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'moderator')) THEN
    RAISE EXCEPTION 'Not authorized';
  END IF;
  RETURN QUERY
  SELECT u.id, coalesce(u.email, u.phone)::text, p.display_name, p.university, p.faculty, p.department, p.level, p.stage,
         u.created_at, u.last_sign_in_at,
         (SELECT count(*) FROM public.student_progress sp WHERE sp.user_id = u.id AND sp.completed),
         (SELECT count(*) FROM public.document_checks dc WHERE dc.user_id = u.id AND dc.checked)
  FROM auth.users u LEFT JOIN public.profiles p ON p.user_id = u.id
  ORDER BY u.created_at DESC;
END $$;
REVOKE EXECUTE ON FUNCTION public.admin_list_users() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.admin_list_users() TO authenticated;