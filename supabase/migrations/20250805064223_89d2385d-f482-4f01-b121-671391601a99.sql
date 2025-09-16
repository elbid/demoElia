-- Create a function to prevent multiple user registrations
CREATE OR REPLACE FUNCTION public.prevent_multiple_users()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  -- Check if any profiles already exist
  IF EXISTS (SELECT 1 FROM public.profiles LIMIT 1) THEN
    RAISE EXCEPTION 'Only one user account is allowed in this personal Mappy instance';
  END IF;
  
  RETURN NEW;
END;
$$;

-- Create trigger to prevent multiple user profile creation
CREATE TRIGGER prevent_multiple_users_trigger
  BEFORE INSERT ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.prevent_multiple_users();

-- Create a function to restrict auth user creation at database level
CREATE OR REPLACE FUNCTION public.prevent_multiple_auth_users()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  -- Check if any profiles already exist (indicating a user is already registered)
  IF EXISTS (SELECT 1 FROM public.profiles LIMIT 1) THEN
    RAISE EXCEPTION 'Only one user account is allowed in this personal Mappy instance';
  END IF;
  
  RETURN NEW;
END;
$$;

-- Create trigger on auth.users to prevent multiple auth user creation
CREATE TRIGGER prevent_multiple_auth_users_trigger
  BEFORE INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.prevent_multiple_auth_users();