export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      agents: {
        Row: {
          capabilities: string
          created_at: string
          id: string
          is_published: boolean
          key_features: Json
          meta_description: string
          meta_title: string
          short_description: string
          slug: string
          tagline: string | null
          title: string
          updated_at: string
          use_cases: Json
        }
        Insert: {
          capabilities: string
          created_at?: string
          id?: string
          is_published?: boolean
          key_features?: Json
          meta_description: string
          meta_title: string
          short_description: string
          slug: string
          tagline?: string | null
          title: string
          updated_at?: string
          use_cases?: Json
        }
        Update: {
          capabilities?: string
          created_at?: string
          id?: string
          is_published?: boolean
          key_features?: Json
          meta_description?: string
          meta_title?: string
          short_description?: string
          slug?: string
          tagline?: string | null
          title?: string
          updated_at?: string
          use_cases?: Json
        }
        Relationships: []
      }
      authors: {
        Row: {
          author_slug: string
          bio: string | null
          created_at: string
          image_url: string | null
          name: string | null
          social_links: Json | null
          uuid: number
          website: string | null
        }
        Insert: {
          author_slug?: string
          bio?: string | null
          created_at?: string
          image_url?: string | null
          name?: string | null
          social_links?: Json | null
          uuid?: number
          website?: string | null
        }
        Update: {
          author_slug?: string
          bio?: string | null
          created_at?: string
          image_url?: string | null
          name?: string | null
          social_links?: Json | null
          uuid?: number
          website?: string | null
        }
        Relationships: []
      }
      blog_articles: {
        Row: {
          author_id: number | null
          canonical_link: string | null
          categories: Json | null
          cmsid: string | null
          created_at: string | null
          cta: string | null
          html_content: string | null
          image_url: string | null
          meta_description: string | null
          offer_mentioned: string | null
          outline: Json | null
          paa_questions: Json | null
          primary_keyword: string | null
          priority: number | null
          published_date: string | null
          published_url: string | null
          related_articles: Json | null
          secondary_keywords: string[] | null
          slug: string | null
          status: string
          tags: Json | null
          target_persona: string | null
          target_word_count: number | null
          title: string | null
          topic: string
          updated_at: string | null
          uuid: string
        }
        Insert: {
          author_id?: number | null
          canonical_link?: string | null
          categories?: Json | null
          cmsid?: string | null
          created_at?: string | null
          cta?: string | null
          html_content?: string | null
          image_url?: string | null
          meta_description?: string | null
          offer_mentioned?: string | null
          outline?: Json | null
          paa_questions?: Json | null
          primary_keyword?: string | null
          priority?: number | null
          published_date?: string | null
          published_url?: string | null
          related_articles?: Json | null
          secondary_keywords?: string[] | null
          slug?: string | null
          status?: string
          tags?: Json | null
          target_persona?: string | null
          target_word_count?: number | null
          title?: string | null
          topic: string
          updated_at?: string | null
          uuid?: string
        }
        Update: {
          author_id?: number | null
          canonical_link?: string | null
          categories?: Json | null
          cmsid?: string | null
          created_at?: string | null
          cta?: string | null
          html_content?: string | null
          image_url?: string | null
          meta_description?: string | null
          offer_mentioned?: string | null
          outline?: Json | null
          paa_questions?: Json | null
          primary_keyword?: string | null
          priority?: number | null
          published_date?: string | null
          published_url?: string | null
          related_articles?: Json | null
          secondary_keywords?: string[] | null
          slug?: string | null
          status?: string
          tags?: Json | null
          target_persona?: string | null
          target_word_count?: number | null
          title?: string | null
          topic?: string
          updated_at?: string | null
          uuid?: string
        }
        Relationships: [
          {
            foreignKeyName: "fk_blog_articles_author"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "authors"
            referencedColumns: ["uuid"]
          },
        ]
      }
      categories: {
        Row: {
          category_description: string | null
          category_name: string | null
          category_seo_title: string | null
          category_slug: string | null
          catid: number
          created_at: string
        }
        Insert: {
          category_description?: string | null
          category_name?: string | null
          category_seo_title?: string | null
          category_slug?: string | null
          catid?: number
          created_at?: string
        }
        Update: {
          category_description?: string | null
          category_name?: string | null
          category_seo_title?: string | null
          category_slug?: string | null
          catid?: number
          created_at?: string
        }
        Relationships: []
      }
      podcast_episodes: {
        Row: {
          alternate_url: string | null
          apple_podcasts_url: string | null
          article_id: string | null
          blog_article_id: string | null
          chapter_markers: Json | null
          created_at: string | null
          duration_formatted: string | null
          duration_seconds: number | null
          episode_number: number | null
          explicit: boolean | null
          google_drive_audio_url: string | null
          google_drive_transcript_url: string | null
          google_drive_video_url: string | null
          guest_approval_requested: string | null
          guests: Json | null
          keywords: Json | null
          media_url: string | null
          meta_description: string | null
          notes: string | null
          paa_answers: Json | null
          paa_questions: Json | null
          primary_keyword: string | null
          processing_errors: string | null
          processing_status: string | null
          published_at: string | null
          raw_data: Json | null
          riverside_export_url: string | null
          riverside_project_id: string | null
          scheduled_publish_at: string | null
          season_number: number | null
          secondary_keywords: Json | null
          seo_blueprint: Json | null
          seo_title: string | null
          share_url: string | null
          show_id: string | null
          show_notes: string | null
          social_asset_ids: string[] | null
          spotify_url: string | null
          status: string | null
          summary: string | null
          thumbnail_approved: boolean | null
          thumbnail_generated_at: string | null
          thumbnail_guest_selected_url: string | null
          thumbnail_host_selected_url: string | null
          thumbnail_options: Json | null
          title: string | null
          topics: Json | null
          transcript_cleaned: string | null
          transcript_raw: string | null
          transcript_raw_url: string | null
          transistor_embed_html: string | null
          transistor_episode_id: number | null
          transistor_share_url: string | null
          updated_at: string | null
          uuid: string
          youtube_thumbnail_url: string | null
          youtube_url: string | null
          youtube_video_id: string | null
        }
        Insert: {
          alternate_url?: string | null
          apple_podcasts_url?: string | null
          article_id?: string | null
          blog_article_id?: string | null
          chapter_markers?: Json | null
          created_at?: string | null
          duration_formatted?: string | null
          duration_seconds?: number | null
          episode_number?: number | null
          explicit?: boolean | null
          google_drive_audio_url?: string | null
          google_drive_transcript_url?: string | null
          google_drive_video_url?: string | null
          guest_approval_requested?: string | null
          guests?: Json | null
          keywords?: Json | null
          media_url?: string | null
          meta_description?: string | null
          notes?: string | null
          paa_answers?: Json | null
          paa_questions?: Json | null
          primary_keyword?: string | null
          processing_errors?: string | null
          processing_status?: string | null
          published_at?: string | null
          raw_data?: Json | null
          riverside_export_url?: string | null
          riverside_project_id?: string | null
          scheduled_publish_at?: string | null
          season_number?: number | null
          secondary_keywords?: Json | null
          seo_blueprint?: Json | null
          seo_title?: string | null
          share_url?: string | null
          show_id?: string | null
          show_notes?: string | null
          social_asset_ids?: string[] | null
          spotify_url?: string | null
          status?: string | null
          summary?: string | null
          thumbnail_approved?: boolean | null
          thumbnail_generated_at?: string | null
          thumbnail_guest_selected_url?: string | null
          thumbnail_host_selected_url?: string | null
          thumbnail_options?: Json | null
          title?: string | null
          topics?: Json | null
          transcript_cleaned?: string | null
          transcript_raw?: string | null
          transcript_raw_url?: string | null
          transistor_embed_html?: string | null
          transistor_episode_id?: number | null
          transistor_share_url?: string | null
          updated_at?: string | null
          uuid?: string
          youtube_thumbnail_url?: string | null
          youtube_url?: string | null
          youtube_video_id?: string | null
        }
        Update: {
          alternate_url?: string | null
          apple_podcasts_url?: string | null
          article_id?: string | null
          blog_article_id?: string | null
          chapter_markers?: Json | null
          created_at?: string | null
          duration_formatted?: string | null
          duration_seconds?: number | null
          episode_number?: number | null
          explicit?: boolean | null
          google_drive_audio_url?: string | null
          google_drive_transcript_url?: string | null
          google_drive_video_url?: string | null
          guest_approval_requested?: string | null
          guests?: Json | null
          keywords?: Json | null
          media_url?: string | null
          meta_description?: string | null
          notes?: string | null
          paa_answers?: Json | null
          paa_questions?: Json | null
          primary_keyword?: string | null
          processing_errors?: string | null
          processing_status?: string | null
          published_at?: string | null
          raw_data?: Json | null
          riverside_export_url?: string | null
          riverside_project_id?: string | null
          scheduled_publish_at?: string | null
          season_number?: number | null
          secondary_keywords?: Json | null
          seo_blueprint?: Json | null
          seo_title?: string | null
          share_url?: string | null
          show_id?: string | null
          show_notes?: string | null
          social_asset_ids?: string[] | null
          spotify_url?: string | null
          status?: string | null
          summary?: string | null
          thumbnail_approved?: boolean | null
          thumbnail_generated_at?: string | null
          thumbnail_guest_selected_url?: string | null
          thumbnail_host_selected_url?: string | null
          thumbnail_options?: Json | null
          title?: string | null
          topics?: Json | null
          transcript_cleaned?: string | null
          transcript_raw?: string | null
          transcript_raw_url?: string | null
          transistor_embed_html?: string | null
          transistor_episode_id?: number | null
          transistor_share_url?: string | null
          updated_at?: string | null
          uuid?: string
          youtube_thumbnail_url?: string | null
          youtube_url?: string | null
          youtube_video_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fk_podcast_blog_article"
            columns: ["blog_article_id"]
            isOneToOne: false
            referencedRelation: "blog_articles"
            referencedColumns: ["uuid"]
          },
        ]
      }
      podcast_people: {
        Row: {
          company: string | null
          created_at: string | null
          email: string
          episodes: Json | null
          first_name: string
          full_name: string | null
          last_name: string | null
          person_id: string
          phone: string | null
          photo_url: string | null
          podcast_role: string
          short_bio: string | null
          social_links: Json | null
          updated_at: string | null
        }
        Insert: {
          company?: string | null
          created_at?: string | null
          email: string
          episodes?: Json | null
          first_name: string
          full_name?: string | null
          last_name?: string | null
          person_id?: string
          phone?: string | null
          photo_url?: string | null
          podcast_role: string
          short_bio?: string | null
          social_links?: Json | null
          updated_at?: string | null
        }
        Update: {
          company?: string | null
          created_at?: string | null
          email?: string
          episodes?: Json | null
          first_name?: string
          full_name?: string | null
          last_name?: string | null
          person_id?: string
          phone?: string | null
          photo_url?: string | null
          podcast_role?: string
          short_bio?: string | null
          social_links?: Json | null
          updated_at?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      get_all_podcast_guests: { Args: never; Returns: Json }
      get_blog_articles_by_category_paginated: {
        Args: {
          category_query: string
          match_limit?: number
          match_offset?: number
        }
        Returns: {
          categories: Json
          meta_description: string
          published_date: string
          slug: string
          title: string
          total_count: number
          uuid: string
        }[]
      }
      get_unique_blog_categories: {
        Args: never
        Returns: {
          category: string
        }[]
      }
      insert_podcast_episode: {
        Args: {
          alternate_url: string
          audio_processing: boolean
          author: string
          created_at: string
          description: string
          duration_formatted: string
          duration_seconds: number
          email_notifications: string
          embed_html: string
          embed_html_dark: string
          episode_number: number
          explicit: boolean
          formatted_description: string
          formatted_published_at: string
          formatted_summary: string
          image_url: string
          keywords: string
          media_url: string
          published_at: string
          season_number: number
          share_url: string
          show_id: string
          slug: string
          status: string
          summary: string
          title: string
          transcript_url: string
          transcripts: Json
          transistor_episode_id: string
          type: string
          updated_at: string
          video_url: string
        }
        Returns: {
          id: string
        }[]
      }
      insert_podcast_episode_simple: {
        Args: {
          description: string
          duration_seconds: number
          episode_number: number
          explicit: boolean
          keywords: string[]
          media_url: string
          published_at: string
          raw_data: Json
          season_number: number
          share_url: string
          show_id: string
          status: string
          summary: string
          title: string
          transistor_episode_id: string
        }
        Returns: {
          id: string
        }[]
      }
      search_agents_trigram: {
        Args: {
          match_limit?: number
          match_offset?: number
          search_query: string
        }
        Returns: {
          id: string
          short_description: string
          similarity_score: number
          slug: string
          tagline: string
          title: string
        }[]
      }
      search_blog_articles_trigram: {
        Args: {
          match_limit?: number
          match_offset?: number
          search_query: string
        }
        Returns: {
          meta_description: string
          similarity_score: number
          slug: string
          title: string
          topic: string
          uuid: string
        }[]
      }
      show_limit: { Args: never; Returns: number }
      show_trgm: { Args: { "": string }; Returns: string[] }
      slugify: { Args: { value: string }; Returns: string }
      unaccent: { Args: { "": string }; Returns: string }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
