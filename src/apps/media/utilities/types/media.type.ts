import { SUPABASE_FILE_CATEGORIES } from '../constants';

export type SupabaseFileCategory =
  (typeof SUPABASE_FILE_CATEGORIES)[keyof typeof SUPABASE_FILE_CATEGORIES];
