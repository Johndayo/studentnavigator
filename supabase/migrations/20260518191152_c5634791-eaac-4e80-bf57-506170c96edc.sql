CREATE TABLE public.step_due_dates (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  process_id TEXT NOT NULL,
  step_id INTEGER NOT NULL,
  due_date DATE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE (user_id, process_id, step_id)
);

ALTER TABLE public.step_due_dates ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own step due dates"
ON public.step_due_dates FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own step due dates"
ON public.step_due_dates FOR INSERT
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own step due dates"
ON public.step_due_dates FOR UPDATE
USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own step due dates"
ON public.step_due_dates FOR DELETE
USING (auth.uid() = user_id);

CREATE TRIGGER update_step_due_dates_updated_at
BEFORE UPDATE ON public.step_due_dates
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE INDEX idx_step_due_dates_user ON public.step_due_dates(user_id, due_date);