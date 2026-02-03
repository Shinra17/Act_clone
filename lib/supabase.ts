import { createClient } from '@supabase/supabase-js';

// You get these from your Supabase Project Settings > API
const supabaseUrl = 'https://gddvjrdjdgerdihkipvp.supabase.co';
const supabaseKey = 'sb_publishable_rR08Ldj90ufiyCDn0fBKsw_L6bG7d8B';

export const supabase = createClient(supabaseUrl, supabaseKey);