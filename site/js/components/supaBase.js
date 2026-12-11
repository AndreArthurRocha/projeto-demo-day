import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const SUPABASE_URL = 'https://xcpbplrcmhvyiypvqsac.supabase.co'
const SUPABASE_KEY = 'sb_publishable_JPvbPIGBYm3Tu7Jcx-P6uA_rsEAnpHa'

export const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_KEY
)