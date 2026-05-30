-- Revoke EXECUTE on remaining SECURITY DEFINER functions from API roles
REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM anon, authenticated, public;

-- Make avatars bucket private to fix "Public Bucket Allows Listing"
UPDATE storage.buckets SET public = false WHERE id = 'avatars';
