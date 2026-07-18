/**
 * Script: lib/supabase/client.ts
 * Description: Browser-side Supabase client with SSR support
 * Project: Podcast Researcher
 * Author: MartinL
 * Created: 2026-02-09
 */

import { createBrowserClient } from '@supabase/ssr'

const SUPABASE_URL = 'https://odvhuaehmuiyiswtbspu.supabase.co'
const SUPABASE_ANON_KEY = 'sb_publishable_k5Unal5vTxOrgs5VvzbF6Q_gdOHiZWi'

export function createClient() {
  return createBrowserClient(SUPABASE_URL, SUPABASE_ANON_KEY)
}
