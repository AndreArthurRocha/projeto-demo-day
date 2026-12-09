const SUPABASE_URL = 'SUA_URL_DO_PROJETO';
const SUPABASE_KEY = 'SUA_CHAVE_PUBLICAVEL';

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);