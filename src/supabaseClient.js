import { createClient } from '@supabase/supabase-js'

// replace with your project values from Supabase → Settings → API
const supabaseUrl = "https://jkqumlicuxtvbcoshugd.supabase.co"
const supabaseAnonKey = "sb_publishable_gHfrosyq7LAtfE2VDMttFA_8sIUiXBZ"

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
