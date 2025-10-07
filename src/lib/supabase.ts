import { createClient } from '@supabase/supabase-js'
import { Database } from './types/supabase'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL!
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY!

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey)

// Auth helpers
export const signUp = async (email: string, password: string, fullName?: string) => {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
      },
    },
  })
  return { data, error }
}

export const signIn = async (email: string, password: string) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })
  return { data, error }
}

export const signOut = async () => {
  const { error } = await supabase.auth.signOut()
  return { error }
}

export const getCurrentUser = async () => {
  const { data: { user }, error } = await supabase.auth.getUser()
  return { user, error }
}

// Database helpers
export const getLeads = async () => {
  const { data, error } = await supabase
    .from('leads')
    .select(`
      *,
      companies (
        name,
        industry,
        size
      )
    `)
    .order('created_at', { ascending: false })
  
  return { data, error }
}

export const getDeals = async () => {
  const { data, error } = await supabase
    .from('deals')
    .select(`
      *,
      companies (
        name,
        industry
      )
    `)
    .order('created_at', { ascending: false })
  
  return { data, error }
}

export const getActivities = async () => {
  const { data, error } = await supabase
    .from('activities')
    .select('*')
    .order('scheduled_date', { ascending: false })
  
  return { data, error }
}

export const getRevenueTargets = async (userId?: string) => {
  let query = supabase
    .from('revenue_targets')
    .select('*')
  
  if (userId) {
    query = query.eq('user_id', userId)
  }
  
  const { data, error } = await query.order('year', { ascending: false }).order('month', { ascending: false })
  
  return { data, error }
}

export const createLead = async (lead: Partial<Database['public']['Tables']['leads']['Insert']>) => {
  const { data, error } = await supabase
    .from('leads')
    .insert(lead)
    .select()
    .single()
  
  return { data, error }
}

export const updateDeal = async (id: string, updates: Partial<Database['public']['Tables']['deals']['Update']>) => {
  const { data, error } = await supabase
    .from('deals')
    .update(updates)
    .eq('id', id)
    .select()
    .single()
  
  return { data, error }
}

export const createActivity = async (activity: Partial<Database['public']['Tables']['activities']['Insert']>) => {
  const { data, error } = await supabase
    .from('activities')
    .insert(activity)
    .select()
    .single()
  
  return { data, error }
}