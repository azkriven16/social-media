import { createClient } from "@supabase/supabase-js";

const supabaseURL = "https://iwfhzqobaepibhgdxxwt.supabase.co";

const supabaseAnonKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Iml3Zmh6cW9iYWVwaWJoZ2R4eHd0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ4MTAxNzEsImV4cCI6MjA4MDM4NjE3MX0.YOjlOCapWCYEqFNUZLdn5LpwSKzy101RS-ufmTWJgo0";

export const supabase = createClient(supabaseURL, supabaseAnonKey);
