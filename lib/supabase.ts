
import { createClient } from "@supabase/supabase-js";

export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || "https://lkvsanlbwjcpogdccdtt.supabase.co" ,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || "sb_publishable_UgLBzs533NpG-BYeU4bdFw_8lffImZv "
);
