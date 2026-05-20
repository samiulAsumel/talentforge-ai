export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          full_name: string | null
          avatar_url: string | null
          plan: 'free' | 'pro' | 'enterprise'
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['profiles']['Row'], 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['profiles']['Insert']>
      }
      resumes: {
        Row: {
          id: string
          user_id: string
          name: string
          content: string
          file_url: string | null
          ats_score: number | null
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['resumes']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['resumes']['Insert']>
      }
      analyses: {
        Row: {
          id: string
          user_id: string
          resume_id: string
          job_title: string
          job_description: string
          overall_score: number
          keyword_score: number
          format_score: number
          relevance_score: number
          analysis_data: Json
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['analyses']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['analyses']['Insert']>
      }
      applications: {
        Row: {
          id: string
          user_id: string
          company: string
          job_title: string
          status: 'saved' | 'applied' | 'screening' | 'interview' | 'offer' | 'rejected'
          job_url: string | null
          salary_range: string | null
          location: string | null
          notes: string | null
          applied_at: string | null
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['applications']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['applications']['Insert']>
      }
    }
  }
}
