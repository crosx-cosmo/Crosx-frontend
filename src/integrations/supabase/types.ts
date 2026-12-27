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
    PostgrestVersion: "14.15"
  }
  public: {
    Tables: {
      activity_logs: {
        Row: {
          action: Database["public"]["Enums"]["activity_action"]
          activity_ref: string
          changes: Json | null
          created_at: string
          description: string | null
          error_code: string | null
          error_message: string | null
          id: string
          ip_address: unknown
          metadata: NonNullable<Json>
          new_values: Json | null
          old_values: Json | null
          request_id: string | null
          request_method: string | null
          request_path: string | null
          resource_id: string | null
          resource_ref: string | null
          resource_type: string
          session_id: string | null
          success: boolean
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: Database["public"]["Enums"]["activity_action"]
          activity_ref: string
          changes?: Json | null
          created_at?: string
          description?: string | null
          error_code?: string | null
          error_message?: string | null
          id?: string
          ip_address?: unknown
          metadata?: NonNullable<Json>
          new_values?: Json | null
          old_values?: Json | null
          request_id?: string | null
          request_method?: string | null
          request_path?: string | null
          resource_id?: string | null
          resource_ref?: string | null
          resource_type: string
          session_id?: string | null
          success?: boolean
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          action?: Database["public"]["Enums"]["activity_action"]
          activity_ref?: string
          changes?: Json | null
          created_at?: string
          description?: string | null
          error_code?: string | null
          error_message?: string | null
          id?: string
          ip_address?: unknown
          metadata?: NonNullable<Json>
          new_values?: Json | null
          old_values?: Json | null
          request_id?: string | null
          request_method?: string | null
          request_path?: string | null
          resource_id?: string | null
          resource_ref?: string | null
          resource_type?: string
          session_id?: string | null
          success?: boolean
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "activity_logs_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_audit_exports: {
        Row: {
          action_filter: Database["public"]["Enums"]["activity_action"][] | null
          checksum: string | null
          columns: NonNullable<Json>
          completed_at: string | null
          created_at: string
          date_from: string | null
          date_to: string | null
          expires_at: string | null
          export_ref: string
          failed_at: string | null
          failure_reason: string | null
          file_format: string
          file_name: string | null
          file_path: string | null
          file_size_bytes: number | null
          filters: NonNullable<Json>
          id: string
          ip_address: unknown
          metadata: NonNullable<Json>
          processing_started_at: string | null
          queued_at: string
          request_id: string | null
          requested_by: string | null
          resource_id: string | null
          resource_type: string
          status: Database["public"]["Enums"]["admin_audit_export_status"]
          total_records: number
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          action_filter?:
            | Database["public"]["Enums"]["activity_action"][]
            | null
          checksum?: string | null
          columns?: NonNullable<Json>
          completed_at?: string | null
          created_at?: string
          date_from?: string | null
          date_to?: string | null
          expires_at?: string | null
          export_ref: string
          failed_at?: string | null
          failure_reason?: string | null
          file_format?: string
          file_name?: string | null
          file_path?: string | null
          file_size_bytes?: number | null
          filters?: NonNullable<Json>
          id?: string
          ip_address?: unknown
          metadata?: NonNullable<Json>
          processing_started_at?: string | null
          queued_at?: string
          request_id?: string | null
          requested_by?: string | null
          resource_id?: string | null
          resource_type: string
          status?: Database["public"]["Enums"]["admin_audit_export_status"]
          total_records?: number
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          action_filter?:
            | Database["public"]["Enums"]["activity_action"][]
            | null
          checksum?: string | null
          columns?: NonNullable<Json>
          completed_at?: string | null
          created_at?: string
          date_from?: string | null
          date_to?: string | null
          expires_at?: string | null
          export_ref?: string
          failed_at?: string | null
          failure_reason?: string | null
          file_format?: string
          file_name?: string | null
          file_path?: string | null
          file_size_bytes?: number | null
          filters?: NonNullable<Json>
          id?: string
          ip_address?: unknown
          metadata?: NonNullable<Json>
          processing_started_at?: string | null
          queued_at?: string
          request_id?: string | null
          requested_by?: string | null
          resource_id?: string | null
          resource_type?: string
          status?: Database["public"]["Enums"]["admin_audit_export_status"]
          total_records?: number
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "admin_audit_exports_requested_by_fkey"
            columns: ["requested_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_audit_exports_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_data_retention_policies: {
        Row: {
          archive_after_days: number | null
          archive_enabled: boolean
          created_at: string
          created_by: string | null
          delete_after_days: number | null
          description: string | null
          id: string
          last_processed_at: string | null
          last_processed_records: number
          legal_hold_enabled: boolean
          metadata: NonNullable<Json>
          name: string
          next_processing_at: string | null
          policy_ref: string
          purge_enabled: boolean
          resource_type: string
          retention_days: number
          status: Database["public"]["Enums"]["data_retention_policy_status"]
          total_processed_records: number
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          archive_after_days?: number | null
          archive_enabled?: boolean
          created_at?: string
          created_by?: string | null
          delete_after_days?: number | null
          description?: string | null
          id?: string
          last_processed_at?: string | null
          last_processed_records?: number
          legal_hold_enabled?: boolean
          metadata?: NonNullable<Json>
          name: string
          next_processing_at?: string | null
          policy_ref: string
          purge_enabled?: boolean
          resource_type: string
          retention_days: number
          status?: Database["public"]["Enums"]["data_retention_policy_status"]
          total_processed_records?: number
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          archive_after_days?: number | null
          archive_enabled?: boolean
          created_at?: string
          created_by?: string | null
          delete_after_days?: number | null
          description?: string | null
          id?: string
          last_processed_at?: string | null
          last_processed_records?: number
          legal_hold_enabled?: boolean
          metadata?: NonNullable<Json>
          name?: string
          next_processing_at?: string | null
          policy_ref?: string
          purge_enabled?: boolean
          resource_type?: string
          retention_days?: number
          status?: Database["public"]["Enums"]["data_retention_policy_status"]
          total_processed_records?: number
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "admin_data_retention_policies_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_data_retention_policies_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_export_download_logs: {
        Row: {
          admin_user_id: string | null
          bytes_transferred: number | null
          city: string | null
          country_code: string | null
          created_at: string
          download_id: string | null
          export_id: string | null
          failure_reason: string | null
          id: string
          ip_address: unknown
          log_ref: string
          metadata: NonNullable<Json>
          region: string | null
          request_id: string | null
          response_status: number | null
          response_time_ms: number | null
          success: boolean
          token_expired: boolean
          token_revoked: boolean
          token_valid: boolean
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          admin_user_id?: string | null
          bytes_transferred?: number | null
          city?: string | null
          country_code?: string | null
          created_at?: string
          download_id?: string | null
          export_id?: string | null
          failure_reason?: string | null
          id?: string
          ip_address?: unknown
          log_ref: string
          metadata?: NonNullable<Json>
          region?: string | null
          request_id?: string | null
          response_status?: number | null
          response_time_ms?: number | null
          success?: boolean
          token_expired?: boolean
          token_revoked?: boolean
          token_valid?: boolean
          user_agent?: string | null
        }
        Update: {
          admin_user_id?: string | null
          bytes_transferred?: number | null
          city?: string | null
          country_code?: string | null
          created_at?: string
          download_id?: string | null
          export_id?: string | null
          failure_reason?: string | null
          id?: string
          ip_address?: unknown
          log_ref?: string
          metadata?: NonNullable<Json>
          region?: string | null
          request_id?: string | null
          response_status?: number | null
          response_time_ms?: number | null
          success?: boolean
          token_expired?: boolean
          token_revoked?: boolean
          token_valid?: boolean
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "admin_export_download_logs_admin_user_id_fkey"
            columns: ["admin_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_export_download_logs_download_id_fkey"
            columns: ["download_id"]
            isOneToOne: false
            referencedRelation: "admin_export_downloads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_export_download_logs_export_id_fkey"
            columns: ["export_id"]
            isOneToOne: false
            referencedRelation: "admin_audit_exports"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_export_downloads: {
        Row: {
          created_at: string
          download_count: number
          download_ref: string
          download_token_hash: string
          expires_at: string
          export_id: string
          first_downloaded_at: string | null
          id: string
          last_download_ip: unknown
          last_download_user_agent: string | null
          last_downloaded_at: string | null
          metadata: NonNullable<Json>
          requested_by: string | null
          revocation_reason: string | null
          revoked_at: string | null
          revoked_by: string | null
          status: Database["public"]["Enums"]["admin_export_download_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          download_count?: number
          download_ref: string
          download_token_hash: string
          expires_at: string
          export_id: string
          first_downloaded_at?: string | null
          id?: string
          last_download_ip?: unknown
          last_download_user_agent?: string | null
          last_downloaded_at?: string | null
          metadata?: NonNullable<Json>
          requested_by?: string | null
          revocation_reason?: string | null
          revoked_at?: string | null
          revoked_by?: string | null
          status?: Database["public"]["Enums"]["admin_export_download_status"]
          updated_at?: string
        }
        Update: {
          created_at?: string
          download_count?: number
          download_ref?: string
          download_token_hash?: string
          expires_at?: string
          export_id?: string
          first_downloaded_at?: string | null
          id?: string
          last_download_ip?: unknown
          last_download_user_agent?: string | null
          last_downloaded_at?: string | null
          metadata?: NonNullable<Json>
          requested_by?: string | null
          revocation_reason?: string | null
          revoked_at?: string | null
          revoked_by?: string | null
          status?: Database["public"]["Enums"]["admin_export_download_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "admin_export_downloads_export_id_fkey"
            columns: ["export_id"]
            isOneToOne: false
            referencedRelation: "admin_audit_exports"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_export_downloads_requested_by_fkey"
            columns: ["requested_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_export_downloads_revoked_by_fkey"
            columns: ["revoked_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_ip_block_events: {
        Row: {
          admin_user_id: string | null
          city: string | null
          country_code: string | null
          created_at: string
          description: string | null
          event_ref: string
          event_type: Database["public"]["Enums"]["admin_ip_block_event_type"]
          id: string
          ip_address: unknown
          ip_block_id: string | null
          metadata: NonNullable<Json>
          reason: string | null
          region: string | null
          request_id: string | null
          request_method: string | null
          request_path: string | null
          response_status: number | null
          session_id: string | null
          user_agent: string | null
          was_blocked: boolean
        }
        ComputedFields: never
        Insert: {
          admin_user_id?: string | null
          city?: string | null
          country_code?: string | null
          created_at?: string
          description?: string | null
          event_ref: string
          event_type: Database["public"]["Enums"]["admin_ip_block_event_type"]
          id?: string
          ip_address: unknown
          ip_block_id?: string | null
          metadata?: NonNullable<Json>
          reason?: string | null
          region?: string | null
          request_id?: string | null
          request_method?: string | null
          request_path?: string | null
          response_status?: number | null
          session_id?: string | null
          user_agent?: string | null
          was_blocked?: boolean
        }
        Update: {
          admin_user_id?: string | null
          city?: string | null
          country_code?: string | null
          created_at?: string
          description?: string | null
          event_ref?: string
          event_type?: Database["public"]["Enums"]["admin_ip_block_event_type"]
          id?: string
          ip_address?: unknown
          ip_block_id?: string | null
          metadata?: NonNullable<Json>
          reason?: string | null
          region?: string | null
          request_id?: string | null
          request_method?: string | null
          request_path?: string | null
          response_status?: number | null
          session_id?: string | null
          user_agent?: string | null
          was_blocked?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "admin_ip_block_events_admin_user_id_fkey"
            columns: ["admin_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_ip_block_events_ip_block_id_fkey"
            columns: ["ip_block_id"]
            isOneToOne: false
            referencedRelation: "admin_ip_blocks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_ip_block_events_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "admin_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_ip_blocks: {
        Row: {
          block_admin_login: boolean
          block_all: boolean
          block_api: boolean
          block_ref: string
          block_tracking: boolean
          created_at: string
          created_by: string | null
          description: string | null
          expires_at: string | null
          id: string
          ip_address: unknown
          metadata: NonNullable<Json>
          reason: string
          removal_reason: string | null
          removed_at: string | null
          removed_by: string | null
          status: Database["public"]["Enums"]["admin_ip_block_status"]
        }
        ComputedFields: never
        Insert: {
          block_admin_login?: boolean
          block_all?: boolean
          block_api?: boolean
          block_ref: string
          block_tracking?: boolean
          created_at?: string
          created_by?: string | null
          description?: string | null
          expires_at?: string | null
          id?: string
          ip_address: unknown
          metadata?: NonNullable<Json>
          reason: string
          removal_reason?: string | null
          removed_at?: string | null
          removed_by?: string | null
          status?: Database["public"]["Enums"]["admin_ip_block_status"]
        }
        Update: {
          block_admin_login?: boolean
          block_all?: boolean
          block_api?: boolean
          block_ref?: string
          block_tracking?: boolean
          created_at?: string
          created_by?: string | null
          description?: string | null
          expires_at?: string | null
          id?: string
          ip_address?: unknown
          metadata?: NonNullable<Json>
          reason?: string
          removal_reason?: string | null
          removed_at?: string | null
          removed_by?: string | null
          status?: Database["public"]["Enums"]["admin_ip_block_status"]
        }
        Relationships: [
          {
            foreignKeyName: "admin_ip_blocks_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_ip_blocks_removed_by_fkey"
            columns: ["removed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_job_dead_letter_actions: {
        Row: {
          action_ref: string
          action_type: Database["public"]["Enums"]["admin_job_dead_letter_action_type"]
          created_at: string
          dead_letter_id: string
          id: string
          metadata: NonNullable<Json>
          new_status:
            | Database["public"]["Enums"]["admin_job_dead_letter_status"]
            | null
          notes: string | null
          performed_by: string | null
          previous_status:
            | Database["public"]["Enums"]["admin_job_dead_letter_status"]
            | null
          reason: string | null
          resulting_job_id: string | null
        }
        ComputedFields: never
        Insert: {
          action_ref: string
          action_type: Database["public"]["Enums"]["admin_job_dead_letter_action_type"]
          created_at?: string
          dead_letter_id: string
          id?: string
          metadata?: NonNullable<Json>
          new_status?:
            | Database["public"]["Enums"]["admin_job_dead_letter_status"]
            | null
          notes?: string | null
          performed_by?: string | null
          previous_status?:
            | Database["public"]["Enums"]["admin_job_dead_letter_status"]
            | null
          reason?: string | null
          resulting_job_id?: string | null
        }
        Update: {
          action_ref?: string
          action_type?: Database["public"]["Enums"]["admin_job_dead_letter_action_type"]
          created_at?: string
          dead_letter_id?: string
          id?: string
          metadata?: NonNullable<Json>
          new_status?:
            | Database["public"]["Enums"]["admin_job_dead_letter_status"]
            | null
          notes?: string | null
          performed_by?: string | null
          previous_status?:
            | Database["public"]["Enums"]["admin_job_dead_letter_status"]
            | null
          reason?: string | null
          resulting_job_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "admin_job_dead_letter_actions_dead_letter_id_fkey"
            columns: ["dead_letter_id"]
            isOneToOne: false
            referencedRelation: "admin_job_dead_letters"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_dead_letter_actions_performed_by_fkey"
            columns: ["performed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_dead_letter_actions_resulting_job_id_fkey"
            columns: ["resulting_job_id"]
            isOneToOne: false
            referencedRelation: "admin_job_queue_items"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_job_dead_letters: {
        Row: {
          created_at: string
          dead_letter_ref: string
          discard_reason: string | null
          discarded_at: string | null
          discarded_by: string | null
          execution_id: string | null
          failed_at: string
          failure_code: string | null
          failure_message: string | null
          failure_stack_trace: string | null
          id: string
          job_id: string | null
          job_type: string
          last_attempt_id: string | null
          max_attempts: number
          metadata: NonNullable<Json>
          original_attempt_number: number
          original_payload: NonNullable<Json>
          original_priority: number
          queue_id: string | null
          requeued_at: string | null
          requeued_job_id: string | null
          resolution_note: string | null
          resolved_at: string | null
          resolved_by: string | null
          status: Database["public"]["Enums"]["admin_job_dead_letter_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          dead_letter_ref: string
          discard_reason?: string | null
          discarded_at?: string | null
          discarded_by?: string | null
          execution_id?: string | null
          failed_at?: string
          failure_code?: string | null
          failure_message?: string | null
          failure_stack_trace?: string | null
          id?: string
          job_id?: string | null
          job_type: string
          last_attempt_id?: string | null
          max_attempts?: number
          metadata?: NonNullable<Json>
          original_attempt_number?: number
          original_payload?: NonNullable<Json>
          original_priority?: number
          queue_id?: string | null
          requeued_at?: string | null
          requeued_job_id?: string | null
          resolution_note?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          status?: Database["public"]["Enums"]["admin_job_dead_letter_status"]
          updated_at?: string
        }
        Update: {
          created_at?: string
          dead_letter_ref?: string
          discard_reason?: string | null
          discarded_at?: string | null
          discarded_by?: string | null
          execution_id?: string | null
          failed_at?: string
          failure_code?: string | null
          failure_message?: string | null
          failure_stack_trace?: string | null
          id?: string
          job_id?: string | null
          job_type?: string
          last_attempt_id?: string | null
          max_attempts?: number
          metadata?: NonNullable<Json>
          original_attempt_number?: number
          original_payload?: NonNullable<Json>
          original_priority?: number
          queue_id?: string | null
          requeued_at?: string | null
          requeued_job_id?: string | null
          resolution_note?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          status?: Database["public"]["Enums"]["admin_job_dead_letter_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "admin_job_dead_letters_discarded_by_fkey"
            columns: ["discarded_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_dead_letters_execution_id_fkey"
            columns: ["execution_id"]
            isOneToOne: false
            referencedRelation: "admin_job_executions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_dead_letters_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "admin_job_queue_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_dead_letters_last_attempt_id_fkey"
            columns: ["last_attempt_id"]
            isOneToOne: false
            referencedRelation: "admin_job_queue_attempts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_dead_letters_queue_id_fkey"
            columns: ["queue_id"]
            isOneToOne: false
            referencedRelation: "admin_job_queues"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_dead_letters_requeued_job_id_fkey"
            columns: ["requeued_job_id"]
            isOneToOne: false
            referencedRelation: "admin_job_queue_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_dead_letters_resolved_by_fkey"
            columns: ["resolved_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_job_execution_logs: {
        Row: {
          attempt_number: number
          created_at: string
          duration_ms: number | null
          error_code: string | null
          error_message: string | null
          execution_id: string
          id: string
          level: Database["public"]["Enums"]["admin_job_log_level"]
          log_ref: string
          message: string
          metadata: NonNullable<Json>
          records_affected: number
          request_id: string | null
          resource_id: string | null
          resource_ref: string | null
          resource_type: string | null
          schedule_id: string | null
          stack_trace: string | null
          step: string | null
          worker_id: string | null
        }
        ComputedFields: never
        Insert: {
          attempt_number?: number
          created_at?: string
          duration_ms?: number | null
          error_code?: string | null
          error_message?: string | null
          execution_id: string
          id?: string
          level?: Database["public"]["Enums"]["admin_job_log_level"]
          log_ref: string
          message: string
          metadata?: NonNullable<Json>
          records_affected?: number
          request_id?: string | null
          resource_id?: string | null
          resource_ref?: string | null
          resource_type?: string | null
          schedule_id?: string | null
          stack_trace?: string | null
          step?: string | null
          worker_id?: string | null
        }
        Update: {
          attempt_number?: number
          created_at?: string
          duration_ms?: number | null
          error_code?: string | null
          error_message?: string | null
          execution_id?: string
          id?: string
          level?: Database["public"]["Enums"]["admin_job_log_level"]
          log_ref?: string
          message?: string
          metadata?: NonNullable<Json>
          records_affected?: number
          request_id?: string | null
          resource_id?: string | null
          resource_ref?: string | null
          resource_type?: string | null
          schedule_id?: string | null
          stack_trace?: string | null
          step?: string | null
          worker_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "admin_job_execution_logs_execution_id_fkey"
            columns: ["execution_id"]
            isOneToOne: false
            referencedRelation: "admin_job_executions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_execution_logs_schedule_id_fkey"
            columns: ["schedule_id"]
            isOneToOne: false
            referencedRelation: "admin_job_schedules"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_job_executions: {
        Row: {
          attempt_number: number
          cancelled_at: string | null
          completed_at: string | null
          created_at: string
          duration_ms: number | null
          error_code: string | null
          error_message: string | null
          execution_ref: string
          failed_at: string | null
          id: string
          job_type: string
          max_attempts: number
          metadata: NonNullable<Json>
          next_retry_at: string | null
          queued_at: string
          records_failed: number
          records_processed: number
          records_succeeded: number
          result_summary: NonNullable<Json>
          schedule_id: string | null
          started_at: string | null
          status: Database["public"]["Enums"]["admin_job_execution_status"]
          timeout_at: string | null
          trigger_type: string
          triggered_by: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attempt_number?: number
          cancelled_at?: string | null
          completed_at?: string | null
          created_at?: string
          duration_ms?: number | null
          error_code?: string | null
          error_message?: string | null
          execution_ref: string
          failed_at?: string | null
          id?: string
          job_type: string
          max_attempts?: number
          metadata?: NonNullable<Json>
          next_retry_at?: string | null
          queued_at?: string
          records_failed?: number
          records_processed?: number
          records_succeeded?: number
          result_summary?: NonNullable<Json>
          schedule_id?: string | null
          started_at?: string | null
          status?: Database["public"]["Enums"]["admin_job_execution_status"]
          timeout_at?: string | null
          trigger_type?: string
          triggered_by?: string | null
          updated_at?: string
        }
        Update: {
          attempt_number?: number
          cancelled_at?: string | null
          completed_at?: string | null
          created_at?: string
          duration_ms?: number | null
          error_code?: string | null
          error_message?: string | null
          execution_ref?: string
          failed_at?: string | null
          id?: string
          job_type?: string
          max_attempts?: number
          metadata?: NonNullable<Json>
          next_retry_at?: string | null
          queued_at?: string
          records_failed?: number
          records_processed?: number
          records_succeeded?: number
          result_summary?: NonNullable<Json>
          schedule_id?: string | null
          started_at?: string | null
          status?: Database["public"]["Enums"]["admin_job_execution_status"]
          timeout_at?: string | null
          trigger_type?: string
          triggered_by?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "admin_job_executions_schedule_id_fkey"
            columns: ["schedule_id"]
            isOneToOne: false
            referencedRelation: "admin_job_schedules"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_executions_triggered_by_fkey"
            columns: ["triggered_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_job_queue_alert_events: {
        Row: {
          alert_id: string
          created_at: string
          event_ref: string
          event_type: string
          id: string
          job_type: string | null
          message: string | null
          metadata: NonNullable<Json>
          metric_name: string | null
          metric_value: number | null
          operator: string | null
          queue_id: string | null
          resolution_reason: string | null
          resolved_at: string | null
          rule_id: string | null
          severity: Database["public"]["Enums"]["admin_job_queue_alert_severity"]
          threshold_value: number | null
          triggered_at: string
          worker_id: string | null
        }
        ComputedFields: never
        Insert: {
          alert_id: string
          created_at?: string
          event_ref: string
          event_type: string
          id?: string
          job_type?: string | null
          message?: string | null
          metadata?: NonNullable<Json>
          metric_name?: string | null
          metric_value?: number | null
          operator?: string | null
          queue_id?: string | null
          resolution_reason?: string | null
          resolved_at?: string | null
          rule_id?: string | null
          severity: Database["public"]["Enums"]["admin_job_queue_alert_severity"]
          threshold_value?: number | null
          triggered_at?: string
          worker_id?: string | null
        }
        Update: {
          alert_id?: string
          created_at?: string
          event_ref?: string
          event_type?: string
          id?: string
          job_type?: string | null
          message?: string | null
          metadata?: NonNullable<Json>
          metric_name?: string | null
          metric_value?: number | null
          operator?: string | null
          queue_id?: string | null
          resolution_reason?: string | null
          resolved_at?: string | null
          rule_id?: string | null
          severity?: Database["public"]["Enums"]["admin_job_queue_alert_severity"]
          threshold_value?: number | null
          triggered_at?: string
          worker_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "admin_job_queue_alert_events_alert_id_fkey"
            columns: ["alert_id"]
            isOneToOne: false
            referencedRelation: "admin_job_queue_alerts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_queue_alert_events_queue_id_fkey"
            columns: ["queue_id"]
            isOneToOne: false
            referencedRelation: "admin_job_queues"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_queue_alert_events_rule_id_fkey"
            columns: ["rule_id"]
            isOneToOne: false
            referencedRelation: "admin_job_queue_alert_rules"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_queue_alert_events_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "admin_job_workers"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_job_queue_alert_notification_delivery_failures: {
        Row: {
          alert_event_id: string | null
          alert_id: string | null
          attempt_number: number
          channel: string
          created_at: string
          error_code: string | null
          error_message: string | null
          failed_at: string
          failure_ref: string
          failure_type: string
          id: string
          is_retryable: boolean
          metadata: NonNullable<Json>
          next_retry_at: string | null
          notification_id: string | null
          notification_log_id: string | null
          provider_message_id: string | null
          provider_name: string | null
          queue_id: string | null
          request_payload: NonNullable<Json>
          resolution_note: string | null
          resolved: boolean
          resolved_at: string | null
          response_payload: NonNullable<Json>
          response_status: number | null
          response_time_ms: number | null
          retry_scheduled: boolean
          updated_at: string
          user_id: string | null
          worker_id: string | null
        }
        ComputedFields: never
        Insert: {
          alert_event_id?: string | null
          alert_id?: string | null
          attempt_number?: number
          channel: string
          created_at?: string
          error_code?: string | null
          error_message?: string | null
          failed_at?: string
          failure_ref: string
          failure_type: string
          id?: string
          is_retryable?: boolean
          metadata?: NonNullable<Json>
          next_retry_at?: string | null
          notification_id?: string | null
          notification_log_id?: string | null
          provider_message_id?: string | null
          provider_name?: string | null
          queue_id?: string | null
          request_payload?: NonNullable<Json>
          resolution_note?: string | null
          resolved?: boolean
          resolved_at?: string | null
          response_payload?: NonNullable<Json>
          response_status?: number | null
          response_time_ms?: number | null
          retry_scheduled?: boolean
          updated_at?: string
          user_id?: string | null
          worker_id?: string | null
        }
        Update: {
          alert_event_id?: string | null
          alert_id?: string | null
          attempt_number?: number
          channel?: string
          created_at?: string
          error_code?: string | null
          error_message?: string | null
          failed_at?: string
          failure_ref?: string
          failure_type?: string
          id?: string
          is_retryable?: boolean
          metadata?: NonNullable<Json>
          next_retry_at?: string | null
          notification_id?: string | null
          notification_log_id?: string | null
          provider_message_id?: string | null
          provider_name?: string | null
          queue_id?: string | null
          request_payload?: NonNullable<Json>
          resolution_note?: string | null
          resolved?: boolean
          resolved_at?: string | null
          response_payload?: NonNullable<Json>
          response_status?: number | null
          response_time_ms?: number | null
          retry_scheduled?: boolean
          updated_at?: string
          user_id?: string | null
          worker_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "admin_job_queue_alert_notification_del_notification_log_id_fkey"
            columns: ["notification_log_id"]
            isOneToOne: false
            referencedRelation: "admin_job_queue_alert_notification_logs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_queue_alert_notification_deliver_notification_id_fkey"
            columns: ["notification_id"]
            isOneToOne: false
            referencedRelation: "admin_job_queue_alert_notifications"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_queue_alert_notification_delivery_alert_event_id_fkey"
            columns: ["alert_event_id"]
            isOneToOne: false
            referencedRelation: "admin_job_queue_alert_events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_queue_alert_notification_delivery_fail_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "admin_job_workers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_queue_alert_notification_delivery_failu_alert_id_fkey"
            columns: ["alert_id"]
            isOneToOne: false
            referencedRelation: "admin_job_queue_alerts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_queue_alert_notification_delivery_failu_queue_id_fkey"
            columns: ["queue_id"]
            isOneToOne: false
            referencedRelation: "admin_job_queues"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_queue_alert_notification_delivery_failur_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_job_queue_alert_notification_delivery_retries: {
        Row: {
          alert_event_id: string | null
          alert_id: string | null
          attempt_number: number
          channel: string
          completed_at: string | null
          created_at: string
          duration_ms: number | null
          error_code: string | null
          error_message: string | null
          failed_at: string | null
          failure_id: string | null
          id: string
          max_attempts: number
          metadata: NonNullable<Json>
          next_retry_at: string | null
          notification_id: string | null
          queue_id: string | null
          response_status: number | null
          response_time_ms: number | null
          result: NonNullable<Json>
          retry_reason: string | null
          retry_ref: string
          scheduled_at: string
          started_at: string | null
          status: string
          updated_at: string
          user_id: string | null
          worker_id: string | null
          worker_id_text: string | null
        }
        ComputedFields: never
        Insert: {
          alert_event_id?: string | null
          alert_id?: string | null
          attempt_number: number
          channel: string
          completed_at?: string | null
          created_at?: string
          duration_ms?: number | null
          error_code?: string | null
          error_message?: string | null
          failed_at?: string | null
          failure_id?: string | null
          id?: string
          max_attempts?: number
          metadata?: NonNullable<Json>
          next_retry_at?: string | null
          notification_id?: string | null
          queue_id?: string | null
          response_status?: number | null
          response_time_ms?: number | null
          result?: NonNullable<Json>
          retry_reason?: string | null
          retry_ref: string
          scheduled_at?: string
          started_at?: string | null
          status?: string
          updated_at?: string
          user_id?: string | null
          worker_id?: string | null
          worker_id_text?: string | null
        }
        Update: {
          alert_event_id?: string | null
          alert_id?: string | null
          attempt_number?: number
          channel?: string
          completed_at?: string | null
          created_at?: string
          duration_ms?: number | null
          error_code?: string | null
          error_message?: string | null
          failed_at?: string | null
          failure_id?: string | null
          id?: string
          max_attempts?: number
          metadata?: NonNullable<Json>
          next_retry_at?: string | null
          notification_id?: string | null
          queue_id?: string | null
          response_status?: number | null
          response_time_ms?: number | null
          result?: NonNullable<Json>
          retry_reason?: string | null
          retry_ref?: string
          scheduled_at?: string
          started_at?: string | null
          status?: string
          updated_at?: string
          user_id?: string | null
          worker_id?: string | null
          worker_id_text?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "admin_job_queue_alert_notification_delive_notification_id_fkey1"
            columns: ["notification_id"]
            isOneToOne: false
            referencedRelation: "admin_job_queue_alert_notifications"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_queue_alert_notification_deliver_alert_event_id_fkey1"
            columns: ["alert_event_id"]
            isOneToOne: false
            referencedRelation: "admin_job_queue_alert_events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_queue_alert_notification_delivery_ret_failure_id_fkey"
            columns: ["failure_id"]
            isOneToOne: false
            referencedRelation: "admin_job_queue_alert_notification_delivery_failures"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_queue_alert_notification_delivery_retr_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "admin_job_workers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_queue_alert_notification_delivery_retri_alert_id_fkey"
            columns: ["alert_id"]
            isOneToOne: false
            referencedRelation: "admin_job_queue_alerts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_queue_alert_notification_delivery_retri_queue_id_fkey"
            columns: ["queue_id"]
            isOneToOne: false
            referencedRelation: "admin_job_queues"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_queue_alert_notification_delivery_retrie_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_job_queue_alert_notification_delivery_stats: {
        Row: {
          average_response_time_ms: number | null
          channel: string
          created_at: string
          failed_attempts: number
          failure_rate: number | null
          id: string
          max_response_time_ms: number | null
          metadata: NonNullable<Json>
          min_response_time_ms: number | null
          notifications_cancelled: number
          notifications_delivered: number
          notifications_failed: number
          notifications_processing: number
          notifications_queued: number
          notifications_retrying: number
          notifications_sent: number
          period: string
          period_end: string
          period_start: string
          queue_id: string | null
          retry_rate: number | null
          stats_ref: string
          success_rate: number | null
          successful_attempts: number
          total_attempts: number
          total_delivery_time_ms: number
          updated_at: string
          user_id: string | null
          worker_id: string | null
        }
        ComputedFields: never
        Insert: {
          average_response_time_ms?: number | null
          channel: string
          created_at?: string
          failed_attempts?: number
          failure_rate?: number | null
          id?: string
          max_response_time_ms?: number | null
          metadata?: NonNullable<Json>
          min_response_time_ms?: number | null
          notifications_cancelled?: number
          notifications_delivered?: number
          notifications_failed?: number
          notifications_processing?: number
          notifications_queued?: number
          notifications_retrying?: number
          notifications_sent?: number
          period: string
          period_end: string
          period_start: string
          queue_id?: string | null
          retry_rate?: number | null
          stats_ref: string
          success_rate?: number | null
          successful_attempts?: number
          total_attempts?: number
          total_delivery_time_ms?: number
          updated_at?: string
          user_id?: string | null
          worker_id?: string | null
        }
        Update: {
          average_response_time_ms?: number | null
          channel?: string
          created_at?: string
          failed_attempts?: number
          failure_rate?: number | null
          id?: string
          max_response_time_ms?: number | null
          metadata?: NonNullable<Json>
          min_response_time_ms?: number | null
          notifications_cancelled?: number
          notifications_delivered?: number
          notifications_failed?: number
          notifications_processing?: number
          notifications_queued?: number
          notifications_retrying?: number
          notifications_sent?: number
          period?: string
          period_end?: string
          period_start?: string
          queue_id?: string | null
          retry_rate?: number | null
          stats_ref?: string
          success_rate?: number | null
          successful_attempts?: number
          total_attempts?: number
          total_delivery_time_ms?: number
          updated_at?: string
          user_id?: string | null
          worker_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "admin_job_queue_alert_notification_delivery_stat_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "admin_job_workers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_queue_alert_notification_delivery_stats_queue_id_fkey"
            columns: ["queue_id"]
            isOneToOne: false
            referencedRelation: "admin_job_queues"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_queue_alert_notification_delivery_stats_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_job_queue_alert_notification_digest_items: {
        Row: {
          alert_event_id: string | null
          alert_id: string | null
          alert_type: string | null
          created_at: string
          digest_id: string
          event_count: number
          first_triggered_at: string | null
          id: string
          item_ref: string
          job_type: string | null
          last_triggered_at: string | null
          metadata: NonNullable<Json>
          notification_id: string | null
          queue_id: string | null
          severity: Database["public"]["Enums"]["admin_job_queue_alert_severity"]
          summary: string | null
          updated_at: string
          worker_id: string | null
        }
        ComputedFields: never
        Insert: {
          alert_event_id?: string | null
          alert_id?: string | null
          alert_type?: string | null
          created_at?: string
          digest_id: string
          event_count?: number
          first_triggered_at?: string | null
          id?: string
          item_ref: string
          job_type?: string | null
          last_triggered_at?: string | null
          metadata?: NonNullable<Json>
          notification_id?: string | null
          queue_id?: string | null
          severity: Database["public"]["Enums"]["admin_job_queue_alert_severity"]
          summary?: string | null
          updated_at?: string
          worker_id?: string | null
        }
        Update: {
          alert_event_id?: string | null
          alert_id?: string | null
          alert_type?: string | null
          created_at?: string
          digest_id?: string
          event_count?: number
          first_triggered_at?: string | null
          id?: string
          item_ref?: string
          job_type?: string | null
          last_triggered_at?: string | null
          metadata?: NonNullable<Json>
          notification_id?: string | null
          queue_id?: string | null
          severity?: Database["public"]["Enums"]["admin_job_queue_alert_severity"]
          summary?: string | null
          updated_at?: string
          worker_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "admin_job_queue_alert_notification_digest__notification_id_fkey"
            columns: ["notification_id"]
            isOneToOne: false
            referencedRelation: "admin_job_queue_alert_notifications"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_queue_alert_notification_digest_i_alert_event_id_fkey"
            columns: ["alert_event_id"]
            isOneToOne: false
            referencedRelation: "admin_job_queue_alert_events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_queue_alert_notification_digest_items_alert_id_fkey"
            columns: ["alert_id"]
            isOneToOne: false
            referencedRelation: "admin_job_queue_alerts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_queue_alert_notification_digest_items_digest_id_fkey"
            columns: ["digest_id"]
            isOneToOne: false
            referencedRelation: "admin_job_queue_alert_notification_digests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_queue_alert_notification_digest_items_queue_id_fkey"
            columns: ["queue_id"]
            isOneToOne: false
            referencedRelation: "admin_job_queues"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_queue_alert_notification_digest_items_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "admin_job_workers"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_job_queue_alert_notification_digest_run_logs: {
        Row: {
          alerts_processed: number
          created_at: string
          digest_id: string | null
          duration_ms: number | null
          error_code: string | null
          error_message: string | null
          id: string
          items_created: number
          level: string
          log_ref: string
          message: string
          metadata: NonNullable<Json>
          notifications_processed: number
          run_id: string
          schedule_id: string | null
          step: string | null
        }
        ComputedFields: never
        Insert: {
          alerts_processed?: number
          created_at?: string
          digest_id?: string | null
          duration_ms?: number | null
          error_code?: string | null
          error_message?: string | null
          id?: string
          items_created?: number
          level?: string
          log_ref: string
          message: string
          metadata?: NonNullable<Json>
          notifications_processed?: number
          run_id: string
          schedule_id?: string | null
          step?: string | null
        }
        Update: {
          alerts_processed?: number
          created_at?: string
          digest_id?: string | null
          duration_ms?: number | null
          error_code?: string | null
          error_message?: string | null
          id?: string
          items_created?: number
          level?: string
          log_ref?: string
          message?: string
          metadata?: NonNullable<Json>
          notifications_processed?: number
          run_id?: string
          schedule_id?: string | null
          step?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "admin_job_queue_alert_notification_digest_run__schedule_id_fkey"
            columns: ["schedule_id"]
            isOneToOne: false
            referencedRelation: "admin_job_queue_alert_notification_digest_schedules"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_queue_alert_notification_digest_run_lo_digest_id_fkey"
            columns: ["digest_id"]
            isOneToOne: false
            referencedRelation: "admin_job_queue_alert_notification_digests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_queue_alert_notification_digest_run_logs_run_id_fkey"
            columns: ["run_id"]
            isOneToOne: false
            referencedRelation: "admin_job_queue_alert_notification_digest_runs"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_job_queue_alert_notification_digest_runs: {
        Row: {
          alerts_collected: number
          completed_at: string | null
          created_at: string
          digest_created: boolean
          digest_id: string | null
          duration_ms: number | null
          error_code: string | null
          error_message: string | null
          failed_at: string | null
          id: string
          items_created: number
          metadata: NonNullable<Json>
          notifications_collected: number
          period_end: string
          period_start: string
          result_summary: NonNullable<Json>
          run_ref: string
          schedule_id: string
          started_at: string | null
          status: string
          trigger_type: string
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          alerts_collected?: number
          completed_at?: string | null
          created_at?: string
          digest_created?: boolean
          digest_id?: string | null
          duration_ms?: number | null
          error_code?: string | null
          error_message?: string | null
          failed_at?: string | null
          id?: string
          items_created?: number
          metadata?: NonNullable<Json>
          notifications_collected?: number
          period_end: string
          period_start: string
          result_summary?: NonNullable<Json>
          run_ref: string
          schedule_id: string
          started_at?: string | null
          status?: string
          trigger_type?: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          alerts_collected?: number
          completed_at?: string | null
          created_at?: string
          digest_created?: boolean
          digest_id?: string | null
          duration_ms?: number | null
          error_code?: string | null
          error_message?: string | null
          failed_at?: string | null
          id?: string
          items_created?: number
          metadata?: NonNullable<Json>
          notifications_collected?: number
          period_end?: string
          period_start?: string
          result_summary?: NonNullable<Json>
          run_ref?: string
          schedule_id?: string
          started_at?: string | null
          status?: string
          trigger_type?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "admin_job_queue_alert_notification_digest_runs_digest_id_fkey"
            columns: ["digest_id"]
            isOneToOne: false
            referencedRelation: "admin_job_queue_alert_notification_digests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_queue_alert_notification_digest_runs_schedule_id_fkey"
            columns: ["schedule_id"]
            isOneToOne: false
            referencedRelation: "admin_job_queue_alert_notification_digest_schedules"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_queue_alert_notification_digest_runs_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_job_queue_alert_notification_digest_schedules: {
        Row: {
          alert_type: string | null
          channel: string
          created_at: string
          created_by: string | null
          description: string | null
          enabled: boolean
          failure_count: number
          id: string
          interval_minutes: number
          job_type: string | null
          last_digest_id: string | null
          last_failure_at: string | null
          last_run_at: string | null
          last_success_at: string | null
          metadata: NonNullable<Json>
          name: string
          next_run_at: string | null
          queue_id: string | null
          run_count: number
          schedule_ref: string
          severity:
            | Database["public"]["Enums"]["admin_job_queue_alert_severity"]
            | null
          status: string
          success_count: number
          timezone: string
          updated_at: string
          updated_by: string | null
          user_id: string
          worker_id: string | null
        }
        ComputedFields: never
        Insert: {
          alert_type?: string | null
          channel: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          enabled?: boolean
          failure_count?: number
          id?: string
          interval_minutes?: number
          job_type?: string | null
          last_digest_id?: string | null
          last_failure_at?: string | null
          last_run_at?: string | null
          last_success_at?: string | null
          metadata?: NonNullable<Json>
          name: string
          next_run_at?: string | null
          queue_id?: string | null
          run_count?: number
          schedule_ref: string
          severity?:
            | Database["public"]["Enums"]["admin_job_queue_alert_severity"]
            | null
          status?: string
          success_count?: number
          timezone?: string
          updated_at?: string
          updated_by?: string | null
          user_id: string
          worker_id?: string | null
        }
        Update: {
          alert_type?: string | null
          channel?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          enabled?: boolean
          failure_count?: number
          id?: string
          interval_minutes?: number
          job_type?: string | null
          last_digest_id?: string | null
          last_failure_at?: string | null
          last_run_at?: string | null
          last_success_at?: string | null
          metadata?: NonNullable<Json>
          name?: string
          next_run_at?: string | null
          queue_id?: string | null
          run_count?: number
          schedule_ref?: string
          severity?:
            | Database["public"]["Enums"]["admin_job_queue_alert_severity"]
            | null
          status?: string
          success_count?: number
          timezone?: string
          updated_at?: string
          updated_by?: string | null
          user_id?: string
          worker_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "admin_job_queue_alert_notification_digest_s_last_digest_id_fkey"
            columns: ["last_digest_id"]
            isOneToOne: false
            referencedRelation: "admin_job_queue_alert_notification_digests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_queue_alert_notification_digest_sched_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_queue_alert_notification_digest_sched_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_queue_alert_notification_digest_schedu_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "admin_job_workers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_queue_alert_notification_digest_schedul_queue_id_fkey"
            columns: ["queue_id"]
            isOneToOne: false
            referencedRelation: "admin_job_queues"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_queue_alert_notification_digest_schedule_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_job_queue_alert_notification_digests: {
        Row: {
          alert_count: number
          channel: string
          created_at: string
          critical_count: number
          delivered_at: string | null
          digest_ref: string
          error_code: string | null
          error_message: string | null
          failed_at: string | null
          id: string
          info_count: number
          message: string | null
          metadata: NonNullable<Json>
          notification_count: number
          payload: NonNullable<Json>
          period_end: string
          period_start: string
          processing_started_at: string | null
          provider_message_id: string | null
          provider_name: string | null
          queued_at: string
          sent_at: string | null
          status: string
          subject: string | null
          updated_at: string
          user_id: string
          warning_count: number
        }
        ComputedFields: never
        Insert: {
          alert_count?: number
          channel: string
          created_at?: string
          critical_count?: number
          delivered_at?: string | null
          digest_ref: string
          error_code?: string | null
          error_message?: string | null
          failed_at?: string | null
          id?: string
          info_count?: number
          message?: string | null
          metadata?: NonNullable<Json>
          notification_count?: number
          payload?: NonNullable<Json>
          period_end: string
          period_start: string
          processing_started_at?: string | null
          provider_message_id?: string | null
          provider_name?: string | null
          queued_at?: string
          sent_at?: string | null
          status?: string
          subject?: string | null
          updated_at?: string
          user_id: string
          warning_count?: number
        }
        Update: {
          alert_count?: number
          channel?: string
          created_at?: string
          critical_count?: number
          delivered_at?: string | null
          digest_ref?: string
          error_code?: string | null
          error_message?: string | null
          failed_at?: string | null
          id?: string
          info_count?: number
          message?: string | null
          metadata?: NonNullable<Json>
          notification_count?: number
          payload?: NonNullable<Json>
          period_end?: string
          period_start?: string
          processing_started_at?: string | null
          provider_message_id?: string | null
          provider_name?: string | null
          queued_at?: string
          sent_at?: string | null
          status?: string
          subject?: string | null
          updated_at?: string
          user_id?: string
          warning_count?: number
        }
        Relationships: [
          {
            foreignKeyName: "admin_job_queue_alert_notification_digests_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_job_queue_alert_notification_logs: {
        Row: {
          alert_event_id: string | null
          alert_id: string | null
          attempt_number: number
          channel: string
          created_at: string
          error_code: string | null
          error_message: string | null
          id: string
          log_ref: string
          metadata: NonNullable<Json>
          notification_id: string
          provider_message_id: string | null
          provider_name: string | null
          recipient_user_id: string | null
          request_id: string | null
          request_payload: NonNullable<Json>
          response_payload: NonNullable<Json>
          response_status: number | null
          response_time_ms: number | null
          status: string
        }
        ComputedFields: never
        Insert: {
          alert_event_id?: string | null
          alert_id?: string | null
          attempt_number?: number
          channel: string
          created_at?: string
          error_code?: string | null
          error_message?: string | null
          id?: string
          log_ref: string
          metadata?: NonNullable<Json>
          notification_id: string
          provider_message_id?: string | null
          provider_name?: string | null
          recipient_user_id?: string | null
          request_id?: string | null
          request_payload?: NonNullable<Json>
          response_payload?: NonNullable<Json>
          response_status?: number | null
          response_time_ms?: number | null
          status: string
        }
        Update: {
          alert_event_id?: string | null
          alert_id?: string | null
          attempt_number?: number
          channel?: string
          created_at?: string
          error_code?: string | null
          error_message?: string | null
          id?: string
          log_ref?: string
          metadata?: NonNullable<Json>
          notification_id?: string
          provider_message_id?: string | null
          provider_name?: string | null
          recipient_user_id?: string | null
          request_id?: string | null
          request_payload?: NonNullable<Json>
          response_payload?: NonNullable<Json>
          response_status?: number | null
          response_time_ms?: number | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "admin_job_queue_alert_notification_logs_alert_event_id_fkey"
            columns: ["alert_event_id"]
            isOneToOne: false
            referencedRelation: "admin_job_queue_alert_events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_queue_alert_notification_logs_alert_id_fkey"
            columns: ["alert_id"]
            isOneToOne: false
            referencedRelation: "admin_job_queue_alerts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_queue_alert_notification_logs_notification_id_fkey"
            columns: ["notification_id"]
            isOneToOne: false
            referencedRelation: "admin_job_queue_alert_notifications"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_queue_alert_notification_logs_recipient_user_id_fkey"
            columns: ["recipient_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_job_queue_alert_notification_preferences: {
        Row: {
          alert_type: string | null
          channel: string
          cooldown_seconds: number
          created_at: string
          digest_interval_minutes: number | null
          digest_notifications: boolean
          enabled: boolean
          id: string
          instant_notifications: boolean
          job_type: string | null
          metadata: NonNullable<Json>
          preference_ref: string
          queue_id: string | null
          quiet_hours_enabled: boolean
          quiet_hours_end: string | null
          quiet_hours_start: string | null
          severity:
            | Database["public"]["Enums"]["admin_job_queue_alert_severity"]
            | null
          updated_at: string
          user_id: string
          worker_id: string | null
        }
        ComputedFields: never
        Insert: {
          alert_type?: string | null
          channel: string
          cooldown_seconds?: number
          created_at?: string
          digest_interval_minutes?: number | null
          digest_notifications?: boolean
          enabled?: boolean
          id?: string
          instant_notifications?: boolean
          job_type?: string | null
          metadata?: NonNullable<Json>
          preference_ref: string
          queue_id?: string | null
          quiet_hours_enabled?: boolean
          quiet_hours_end?: string | null
          quiet_hours_start?: string | null
          severity?:
            | Database["public"]["Enums"]["admin_job_queue_alert_severity"]
            | null
          updated_at?: string
          user_id: string
          worker_id?: string | null
        }
        Update: {
          alert_type?: string | null
          channel?: string
          cooldown_seconds?: number
          created_at?: string
          digest_interval_minutes?: number | null
          digest_notifications?: boolean
          enabled?: boolean
          id?: string
          instant_notifications?: boolean
          job_type?: string | null
          metadata?: NonNullable<Json>
          preference_ref?: string
          queue_id?: string | null
          quiet_hours_enabled?: boolean
          quiet_hours_end?: string | null
          quiet_hours_start?: string | null
          severity?:
            | Database["public"]["Enums"]["admin_job_queue_alert_severity"]
            | null
          updated_at?: string
          user_id?: string
          worker_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "admin_job_queue_alert_notification_preferences_queue_id_fkey"
            columns: ["queue_id"]
            isOneToOne: false
            referencedRelation: "admin_job_queues"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_queue_alert_notification_preferences_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_queue_alert_notification_preferences_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "admin_job_workers"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_job_queue_alert_notifications: {
        Row: {
          alert_event_id: string | null
          alert_id: string
          attempt_number: number
          channel: string
          created_at: string
          delivered_at: string | null
          error_code: string | null
          error_message: string | null
          failed_at: string | null
          id: string
          max_attempts: number
          message: string | null
          metadata: NonNullable<Json>
          next_retry_at: string | null
          notification_ref: string
          processing_started_at: string | null
          provider_message_id: string | null
          provider_name: string | null
          queue_id: string | null
          queued_at: string
          recipient_user_id: string | null
          rule_id: string | null
          sent_at: string | null
          status: string
          subject: string | null
          updated_at: string
          worker_id: string | null
        }
        ComputedFields: never
        Insert: {
          alert_event_id?: string | null
          alert_id: string
          attempt_number?: number
          channel: string
          created_at?: string
          delivered_at?: string | null
          error_code?: string | null
          error_message?: string | null
          failed_at?: string | null
          id?: string
          max_attempts?: number
          message?: string | null
          metadata?: NonNullable<Json>
          next_retry_at?: string | null
          notification_ref: string
          processing_started_at?: string | null
          provider_message_id?: string | null
          provider_name?: string | null
          queue_id?: string | null
          queued_at?: string
          recipient_user_id?: string | null
          rule_id?: string | null
          sent_at?: string | null
          status?: string
          subject?: string | null
          updated_at?: string
          worker_id?: string | null
        }
        Update: {
          alert_event_id?: string | null
          alert_id?: string
          attempt_number?: number
          channel?: string
          created_at?: string
          delivered_at?: string | null
          error_code?: string | null
          error_message?: string | null
          failed_at?: string | null
          id?: string
          max_attempts?: number
          message?: string | null
          metadata?: NonNullable<Json>
          next_retry_at?: string | null
          notification_ref?: string
          processing_started_at?: string | null
          provider_message_id?: string | null
          provider_name?: string | null
          queue_id?: string | null
          queued_at?: string
          recipient_user_id?: string | null
          rule_id?: string | null
          sent_at?: string | null
          status?: string
          subject?: string | null
          updated_at?: string
          worker_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "admin_job_queue_alert_notifications_alert_event_id_fkey"
            columns: ["alert_event_id"]
            isOneToOne: false
            referencedRelation: "admin_job_queue_alert_events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_queue_alert_notifications_alert_id_fkey"
            columns: ["alert_id"]
            isOneToOne: false
            referencedRelation: "admin_job_queue_alerts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_queue_alert_notifications_queue_id_fkey"
            columns: ["queue_id"]
            isOneToOne: false
            referencedRelation: "admin_job_queues"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_queue_alert_notifications_recipient_user_id_fkey"
            columns: ["recipient_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_queue_alert_notifications_rule_id_fkey"
            columns: ["rule_id"]
            isOneToOne: false
            referencedRelation: "admin_job_queue_alert_rules"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_queue_alert_notifications_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "admin_job_workers"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_job_queue_alert_rules: {
        Row: {
          alert_type: string
          auto_resolve: boolean
          consecutive_failures_required: number
          cooldown_seconds: number
          created_at: string
          created_by: string | null
          description: string | null
          enabled: boolean
          evaluation_window_seconds: number
          id: string
          job_type: string | null
          last_evaluated_at: string | null
          last_resolved_at: string | null
          last_triggered_at: string | null
          metadata: NonNullable<Json>
          metric_name: string
          name: string
          operator: string
          queue_id: string | null
          rule_ref: string
          severity: Database["public"]["Enums"]["admin_job_queue_alert_severity"]
          status: Database["public"]["Enums"]["admin_job_queue_alert_rule_status"]
          threshold_value: number
          trigger_count: number
          updated_at: string
          updated_by: string | null
          worker_id: string | null
        }
        ComputedFields: never
        Insert: {
          alert_type: string
          auto_resolve?: boolean
          consecutive_failures_required?: number
          cooldown_seconds?: number
          created_at?: string
          created_by?: string | null
          description?: string | null
          enabled?: boolean
          evaluation_window_seconds?: number
          id?: string
          job_type?: string | null
          last_evaluated_at?: string | null
          last_resolved_at?: string | null
          last_triggered_at?: string | null
          metadata?: NonNullable<Json>
          metric_name: string
          name: string
          operator: string
          queue_id?: string | null
          rule_ref: string
          severity?: Database["public"]["Enums"]["admin_job_queue_alert_severity"]
          status?: Database["public"]["Enums"]["admin_job_queue_alert_rule_status"]
          threshold_value: number
          trigger_count?: number
          updated_at?: string
          updated_by?: string | null
          worker_id?: string | null
        }
        Update: {
          alert_type?: string
          auto_resolve?: boolean
          consecutive_failures_required?: number
          cooldown_seconds?: number
          created_at?: string
          created_by?: string | null
          description?: string | null
          enabled?: boolean
          evaluation_window_seconds?: number
          id?: string
          job_type?: string | null
          last_evaluated_at?: string | null
          last_resolved_at?: string | null
          last_triggered_at?: string | null
          metadata?: NonNullable<Json>
          metric_name?: string
          name?: string
          operator?: string
          queue_id?: string | null
          rule_ref?: string
          severity?: Database["public"]["Enums"]["admin_job_queue_alert_severity"]
          status?: Database["public"]["Enums"]["admin_job_queue_alert_rule_status"]
          threshold_value?: number
          trigger_count?: number
          updated_at?: string
          updated_by?: string | null
          worker_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "admin_job_queue_alert_rules_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_queue_alert_rules_queue_id_fkey"
            columns: ["queue_id"]
            isOneToOne: false
            referencedRelation: "admin_job_queues"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_queue_alert_rules_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_queue_alert_rules_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "admin_job_workers"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_job_queue_alerts: {
        Row: {
          acknowledged_at: string | null
          acknowledged_by: string | null
          actual_value: number | null
          alert_ref: string
          alert_type: string
          created_at: string
          dismissed_at: string | null
          dismissed_by: string | null
          id: string
          job_type: string | null
          message: string | null
          metadata: NonNullable<Json>
          queue_id: string | null
          resolution_note: string | null
          resolved_at: string | null
          resolved_by: string | null
          severity: Database["public"]["Enums"]["admin_job_queue_alert_severity"]
          status: Database["public"]["Enums"]["admin_job_queue_alert_status"]
          threshold_unit: string | null
          threshold_value: number | null
          title: string
          triggered_at: string
          updated_at: string
          worker_id: string | null
        }
        ComputedFields: never
        Insert: {
          acknowledged_at?: string | null
          acknowledged_by?: string | null
          actual_value?: number | null
          alert_ref: string
          alert_type: string
          created_at?: string
          dismissed_at?: string | null
          dismissed_by?: string | null
          id?: string
          job_type?: string | null
          message?: string | null
          metadata?: NonNullable<Json>
          queue_id?: string | null
          resolution_note?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          severity?: Database["public"]["Enums"]["admin_job_queue_alert_severity"]
          status?: Database["public"]["Enums"]["admin_job_queue_alert_status"]
          threshold_unit?: string | null
          threshold_value?: number | null
          title: string
          triggered_at?: string
          updated_at?: string
          worker_id?: string | null
        }
        Update: {
          acknowledged_at?: string | null
          acknowledged_by?: string | null
          actual_value?: number | null
          alert_ref?: string
          alert_type?: string
          created_at?: string
          dismissed_at?: string | null
          dismissed_by?: string | null
          id?: string
          job_type?: string | null
          message?: string | null
          metadata?: NonNullable<Json>
          queue_id?: string | null
          resolution_note?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          severity?: Database["public"]["Enums"]["admin_job_queue_alert_severity"]
          status?: Database["public"]["Enums"]["admin_job_queue_alert_status"]
          threshold_unit?: string | null
          threshold_value?: number | null
          title?: string
          triggered_at?: string
          updated_at?: string
          worker_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "admin_job_queue_alerts_acknowledged_by_fkey"
            columns: ["acknowledged_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_queue_alerts_dismissed_by_fkey"
            columns: ["dismissed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_queue_alerts_queue_id_fkey"
            columns: ["queue_id"]
            isOneToOne: false
            referencedRelation: "admin_job_queues"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_queue_alerts_resolved_by_fkey"
            columns: ["resolved_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_queue_alerts_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "admin_job_workers"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_job_queue_attempts: {
        Row: {
          attempt_number: number
          attempt_ref: string
          cancelled_at: string | null
          completed_at: string | null
          created_at: string
          duration_ms: number | null
          error_code: string | null
          error_message: string | null
          execution_id: string | null
          failed_at: string | null
          id: string
          job_id: string
          metadata: NonNullable<Json>
          queue_id: string | null
          records_failed: number
          records_processed: number
          records_succeeded: number
          result: NonNullable<Json>
          stack_trace: string | null
          started_at: string
          status: Database["public"]["Enums"]["admin_job_queue_attempt_status"]
          timeout_at: string | null
          worker_id: string | null
        }
        ComputedFields: never
        Insert: {
          attempt_number: number
          attempt_ref: string
          cancelled_at?: string | null
          completed_at?: string | null
          created_at?: string
          duration_ms?: number | null
          error_code?: string | null
          error_message?: string | null
          execution_id?: string | null
          failed_at?: string | null
          id?: string
          job_id: string
          metadata?: NonNullable<Json>
          queue_id?: string | null
          records_failed?: number
          records_processed?: number
          records_succeeded?: number
          result?: NonNullable<Json>
          stack_trace?: string | null
          started_at?: string
          status?: Database["public"]["Enums"]["admin_job_queue_attempt_status"]
          timeout_at?: string | null
          worker_id?: string | null
        }
        Update: {
          attempt_number?: number
          attempt_ref?: string
          cancelled_at?: string | null
          completed_at?: string | null
          created_at?: string
          duration_ms?: number | null
          error_code?: string | null
          error_message?: string | null
          execution_id?: string | null
          failed_at?: string | null
          id?: string
          job_id?: string
          metadata?: NonNullable<Json>
          queue_id?: string | null
          records_failed?: number
          records_processed?: number
          records_succeeded?: number
          result?: NonNullable<Json>
          stack_trace?: string | null
          started_at?: string
          status?: Database["public"]["Enums"]["admin_job_queue_attempt_status"]
          timeout_at?: string | null
          worker_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "admin_job_queue_attempts_execution_id_fkey"
            columns: ["execution_id"]
            isOneToOne: false
            referencedRelation: "admin_job_executions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_queue_attempts_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "admin_job_queue_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_queue_attempts_queue_id_fkey"
            columns: ["queue_id"]
            isOneToOne: false
            referencedRelation: "admin_job_queues"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_job_queue_items: {
        Row: {
          attempt_number: number
          available_at: string
          cancelled_at: string | null
          completed_at: string | null
          created_at: string
          error_code: string | null
          error_message: string | null
          execution_id: string | null
          failed_at: string | null
          id: string
          idempotency_key: string | null
          job_ref: string
          job_type: string
          lock_expires_at: string | null
          locked_at: string | null
          max_attempts: number
          metadata: NonNullable<Json>
          next_retry_at: string | null
          payload: NonNullable<Json>
          priority: number
          queue_id: string
          queued_at: string
          result: NonNullable<Json>
          retry_delay_seconds: number
          started_at: string | null
          status: Database["public"]["Enums"]["admin_job_queue_item_status"]
          updated_at: string
          worker_id: string | null
        }
        ComputedFields: never
        Insert: {
          attempt_number?: number
          available_at?: string
          cancelled_at?: string | null
          completed_at?: string | null
          created_at?: string
          error_code?: string | null
          error_message?: string | null
          execution_id?: string | null
          failed_at?: string | null
          id?: string
          idempotency_key?: string | null
          job_ref: string
          job_type: string
          lock_expires_at?: string | null
          locked_at?: string | null
          max_attempts?: number
          metadata?: NonNullable<Json>
          next_retry_at?: string | null
          payload?: NonNullable<Json>
          priority?: number
          queue_id: string
          queued_at?: string
          result?: NonNullable<Json>
          retry_delay_seconds?: number
          started_at?: string | null
          status?: Database["public"]["Enums"]["admin_job_queue_item_status"]
          updated_at?: string
          worker_id?: string | null
        }
        Update: {
          attempt_number?: number
          available_at?: string
          cancelled_at?: string | null
          completed_at?: string | null
          created_at?: string
          error_code?: string | null
          error_message?: string | null
          execution_id?: string | null
          failed_at?: string | null
          id?: string
          idempotency_key?: string | null
          job_ref?: string
          job_type?: string
          lock_expires_at?: string | null
          locked_at?: string | null
          max_attempts?: number
          metadata?: NonNullable<Json>
          next_retry_at?: string | null
          payload?: NonNullable<Json>
          priority?: number
          queue_id?: string
          queued_at?: string
          result?: NonNullable<Json>
          retry_delay_seconds?: number
          started_at?: string | null
          status?: Database["public"]["Enums"]["admin_job_queue_item_status"]
          updated_at?: string
          worker_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "admin_job_queue_items_execution_id_fkey"
            columns: ["execution_id"]
            isOneToOne: false
            referencedRelation: "admin_job_executions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_queue_items_queue_id_fkey"
            columns: ["queue_id"]
            isOneToOne: false
            referencedRelation: "admin_job_queues"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_job_queue_metrics: {
        Row: {
          average_processing_time_ms: number | null
          average_queue_depth: number | null
          average_wait_time_ms: number | null
          created_at: string
          ending_queue_depth: number
          failure_rate_percent: number | null
          id: string
          jobs_cancelled: number
          jobs_completed: number
          jobs_dead_lettered: number
          jobs_failed: number
          jobs_queued: number
          jobs_retried: number
          jobs_started: number
          max_processing_time_ms: number | null
          max_wait_time_ms: number | null
          metadata: NonNullable<Json>
          metric_ref: string
          min_processing_time_ms: number | null
          min_wait_time_ms: number | null
          peak_queue_depth: number
          period: Database["public"]["Enums"]["admin_job_queue_metric_period"]
          period_end: string
          period_start: string
          queue_id: string
          retry_rate_percent: number | null
          success_rate_percent: number | null
          throughput_per_hour: number | null
          throughput_per_minute: number | null
          total_processing_time_ms: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          average_processing_time_ms?: number | null
          average_queue_depth?: number | null
          average_wait_time_ms?: number | null
          created_at?: string
          ending_queue_depth?: number
          failure_rate_percent?: number | null
          id?: string
          jobs_cancelled?: number
          jobs_completed?: number
          jobs_dead_lettered?: number
          jobs_failed?: number
          jobs_queued?: number
          jobs_retried?: number
          jobs_started?: number
          max_processing_time_ms?: number | null
          max_wait_time_ms?: number | null
          metadata?: NonNullable<Json>
          metric_ref: string
          min_processing_time_ms?: number | null
          min_wait_time_ms?: number | null
          peak_queue_depth?: number
          period: Database["public"]["Enums"]["admin_job_queue_metric_period"]
          period_end: string
          period_start: string
          queue_id: string
          retry_rate_percent?: number | null
          success_rate_percent?: number | null
          throughput_per_hour?: number | null
          throughput_per_minute?: number | null
          total_processing_time_ms?: number
          updated_at?: string
        }
        Update: {
          average_processing_time_ms?: number | null
          average_queue_depth?: number | null
          average_wait_time_ms?: number | null
          created_at?: string
          ending_queue_depth?: number
          failure_rate_percent?: number | null
          id?: string
          jobs_cancelled?: number
          jobs_completed?: number
          jobs_dead_lettered?: number
          jobs_failed?: number
          jobs_queued?: number
          jobs_retried?: number
          jobs_started?: number
          max_processing_time_ms?: number | null
          max_wait_time_ms?: number | null
          metadata?: NonNullable<Json>
          metric_ref?: string
          min_processing_time_ms?: number | null
          min_wait_time_ms?: number | null
          peak_queue_depth?: number
          period?: Database["public"]["Enums"]["admin_job_queue_metric_period"]
          period_end?: string
          period_start?: string
          queue_id?: string
          retry_rate_percent?: number | null
          success_rate_percent?: number | null
          throughput_per_hour?: number | null
          throughput_per_minute?: number | null
          total_processing_time_ms?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "admin_job_queue_metrics_queue_id_fkey"
            columns: ["queue_id"]
            isOneToOne: false
            referencedRelation: "admin_job_queues"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_job_queues: {
        Row: {
          completed_count: number
          concurrency: number
          created_at: string
          created_by: string | null
          delayed_count: number
          description: string | null
          failed_count: number
          id: string
          last_failure_at: string | null
          last_processed_at: string | null
          last_success_at: string | null
          max_attempts: number
          metadata: NonNullable<Json>
          name: string
          pending_count: number
          processing_count: number
          queue_key: string
          queue_ref: string
          retry_delay_seconds: number
          status: Database["public"]["Enums"]["admin_job_queue_status"]
          updated_at: string
          updated_by: string | null
          visibility_timeout_seconds: number
        }
        ComputedFields: never
        Insert: {
          completed_count?: number
          concurrency?: number
          created_at?: string
          created_by?: string | null
          delayed_count?: number
          description?: string | null
          failed_count?: number
          id?: string
          last_failure_at?: string | null
          last_processed_at?: string | null
          last_success_at?: string | null
          max_attempts?: number
          metadata?: NonNullable<Json>
          name: string
          pending_count?: number
          processing_count?: number
          queue_key: string
          queue_ref: string
          retry_delay_seconds?: number
          status?: Database["public"]["Enums"]["admin_job_queue_status"]
          updated_at?: string
          updated_by?: string | null
          visibility_timeout_seconds?: number
        }
        Update: {
          completed_count?: number
          concurrency?: number
          created_at?: string
          created_by?: string | null
          delayed_count?: number
          description?: string | null
          failed_count?: number
          id?: string
          last_failure_at?: string | null
          last_processed_at?: string | null
          last_success_at?: string | null
          max_attempts?: number
          metadata?: NonNullable<Json>
          name?: string
          pending_count?: number
          processing_count?: number
          queue_key?: string
          queue_ref?: string
          retry_delay_seconds?: number
          status?: Database["public"]["Enums"]["admin_job_queue_status"]
          updated_at?: string
          updated_by?: string | null
          visibility_timeout_seconds?: number
        }
        Relationships: [
          {
            foreignKeyName: "admin_job_queues_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_queues_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_job_schedules: {
        Row: {
          created_at: string
          created_by: string | null
          cron_expression: string
          description: string | null
          enabled: boolean
          failure_count: number
          id: string
          job_type: string
          last_execution_id: string | null
          last_failure_at: string | null
          last_run_at: string | null
          last_success_at: string | null
          max_retries: number
          max_runtime_seconds: number
          metadata: NonNullable<Json>
          name: string
          next_run_at: string | null
          retry_delay_seconds: number
          run_count: number
          schedule_ref: string
          status: Database["public"]["Enums"]["admin_job_schedule_status"]
          success_count: number
          timezone: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          cron_expression: string
          description?: string | null
          enabled?: boolean
          failure_count?: number
          id?: string
          job_type: string
          last_execution_id?: string | null
          last_failure_at?: string | null
          last_run_at?: string | null
          last_success_at?: string | null
          max_retries?: number
          max_runtime_seconds?: number
          metadata?: NonNullable<Json>
          name: string
          next_run_at?: string | null
          retry_delay_seconds?: number
          run_count?: number
          schedule_ref: string
          status?: Database["public"]["Enums"]["admin_job_schedule_status"]
          success_count?: number
          timezone?: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          cron_expression?: string
          description?: string | null
          enabled?: boolean
          failure_count?: number
          id?: string
          job_type?: string
          last_execution_id?: string | null
          last_failure_at?: string | null
          last_run_at?: string | null
          last_success_at?: string | null
          max_retries?: number
          max_runtime_seconds?: number
          metadata?: NonNullable<Json>
          name?: string
          next_run_at?: string | null
          retry_delay_seconds?: number
          run_count?: number
          schedule_ref?: string
          status?: Database["public"]["Enums"]["admin_job_schedule_status"]
          success_count?: number
          timezone?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "admin_job_schedules_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_schedules_last_execution_id_fkey"
            columns: ["last_execution_id"]
            isOneToOne: false
            referencedRelation: "admin_retention_executions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_schedules_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_job_worker_assignment_logs: {
        Row: {
          action: Database["public"]["Enums"]["admin_job_worker_assignment_action"]
          assignment_id: string | null
          created_at: string
          id: string
          log_ref: string
          metadata: NonNullable<Json>
          new_active: boolean | null
          new_max_concurrency: number | null
          new_priority: number | null
          notes: string | null
          performed_by: string | null
          previous_active: boolean | null
          previous_max_concurrency: number | null
          previous_priority: number | null
          queue_id: string | null
          reason: string | null
          worker_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: Database["public"]["Enums"]["admin_job_worker_assignment_action"]
          assignment_id?: string | null
          created_at?: string
          id?: string
          log_ref: string
          metadata?: NonNullable<Json>
          new_active?: boolean | null
          new_max_concurrency?: number | null
          new_priority?: number | null
          notes?: string | null
          performed_by?: string | null
          previous_active?: boolean | null
          previous_max_concurrency?: number | null
          previous_priority?: number | null
          queue_id?: string | null
          reason?: string | null
          worker_id?: string | null
        }
        Update: {
          action?: Database["public"]["Enums"]["admin_job_worker_assignment_action"]
          assignment_id?: string | null
          created_at?: string
          id?: string
          log_ref?: string
          metadata?: NonNullable<Json>
          new_active?: boolean | null
          new_max_concurrency?: number | null
          new_priority?: number | null
          notes?: string | null
          performed_by?: string | null
          previous_active?: boolean | null
          previous_max_concurrency?: number | null
          previous_priority?: number | null
          queue_id?: string | null
          reason?: string | null
          worker_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "admin_job_worker_assignment_logs_assignment_id_fkey"
            columns: ["assignment_id"]
            isOneToOne: false
            referencedRelation: "admin_job_worker_assignments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_worker_assignment_logs_performed_by_fkey"
            columns: ["performed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_worker_assignment_logs_queue_id_fkey"
            columns: ["queue_id"]
            isOneToOne: false
            referencedRelation: "admin_job_queues"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_worker_assignment_logs_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "admin_job_workers"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_job_worker_assignments: {
        Row: {
          assigned_at: string
          assigned_by: string | null
          assignment_ref: string
          created_at: string
          id: string
          is_active: boolean
          max_concurrency: number | null
          metadata: NonNullable<Json>
          priority: number
          queue_id: string
          revocation_reason: string | null
          revoked_at: string | null
          revoked_by: string | null
          updated_at: string
          worker_id: string
        }
        ComputedFields: never
        Insert: {
          assigned_at?: string
          assigned_by?: string | null
          assignment_ref: string
          created_at?: string
          id?: string
          is_active?: boolean
          max_concurrency?: number | null
          metadata?: NonNullable<Json>
          priority?: number
          queue_id: string
          revocation_reason?: string | null
          revoked_at?: string | null
          revoked_by?: string | null
          updated_at?: string
          worker_id: string
        }
        Update: {
          assigned_at?: string
          assigned_by?: string | null
          assignment_ref?: string
          created_at?: string
          id?: string
          is_active?: boolean
          max_concurrency?: number | null
          metadata?: NonNullable<Json>
          priority?: number
          queue_id?: string
          revocation_reason?: string | null
          revoked_at?: string | null
          revoked_by?: string | null
          updated_at?: string
          worker_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "admin_job_worker_assignments_assigned_by_fkey"
            columns: ["assigned_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_worker_assignments_queue_id_fkey"
            columns: ["queue_id"]
            isOneToOne: false
            referencedRelation: "admin_job_queues"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_worker_assignments_revoked_by_fkey"
            columns: ["revoked_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_worker_assignments_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "admin_job_workers"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_job_worker_heartbeats: {
        Row: {
          active_jobs: number
          application_version: string | null
          availability_zone: string | null
          cpu_usage_percent: number | null
          created_at: string
          health_status: Database["public"]["Enums"]["admin_job_worker_health_status"]
          heartbeat_at: string
          heartbeat_ref: string
          hostname: string | null
          id: string
          memory_usage_bytes: number | null
          memory_usage_percent: number | null
          metadata: NonNullable<Json>
          process_id: number | null
          queue_depth: number
          region: string | null
          response_time_ms: number | null
          runtime_version: string | null
          uptime_seconds: number | null
          worker_id: string
          worker_ref: string
        }
        ComputedFields: never
        Insert: {
          active_jobs?: number
          application_version?: string | null
          availability_zone?: string | null
          cpu_usage_percent?: number | null
          created_at?: string
          health_status?: Database["public"]["Enums"]["admin_job_worker_health_status"]
          heartbeat_at?: string
          heartbeat_ref: string
          hostname?: string | null
          id?: string
          memory_usage_bytes?: number | null
          memory_usage_percent?: number | null
          metadata?: NonNullable<Json>
          process_id?: number | null
          queue_depth?: number
          region?: string | null
          response_time_ms?: number | null
          runtime_version?: string | null
          uptime_seconds?: number | null
          worker_id: string
          worker_ref: string
        }
        Update: {
          active_jobs?: number
          application_version?: string | null
          availability_zone?: string | null
          cpu_usage_percent?: number | null
          created_at?: string
          health_status?: Database["public"]["Enums"]["admin_job_worker_health_status"]
          heartbeat_at?: string
          heartbeat_ref?: string
          hostname?: string | null
          id?: string
          memory_usage_bytes?: number | null
          memory_usage_percent?: number | null
          metadata?: NonNullable<Json>
          process_id?: number | null
          queue_depth?: number
          region?: string | null
          response_time_ms?: number | null
          runtime_version?: string | null
          uptime_seconds?: number | null
          worker_id?: string
          worker_ref?: string
        }
        Relationships: [
          {
            foreignKeyName: "admin_job_worker_heartbeats_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "admin_job_workers"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_job_worker_metrics: {
        Row: {
          average_cpu_usage_percent: number | null
          average_duration_ms: number | null
          average_memory_usage_percent: number | null
          created_at: string
          heartbeat_count: number
          id: string
          job_type: string | null
          jobs_cancelled: number
          jobs_completed: number
          jobs_failed: number
          jobs_received: number
          jobs_retried: number
          jobs_started: number
          jobs_timed_out: number
          max_duration_ms: number | null
          metadata: NonNullable<Json>
          metric_ref: string
          min_duration_ms: number | null
          peak_cpu_usage_percent: number | null
          peak_memory_usage_percent: number | null
          period: Database["public"]["Enums"]["admin_job_worker_metric_period"]
          period_end: string
          period_start: string
          queue_id: string | null
          records_processed: number
          total_processing_time_ms: number
          unhealthy_heartbeat_count: number
          updated_at: string
          worker_id: string
        }
        ComputedFields: never
        Insert: {
          average_cpu_usage_percent?: number | null
          average_duration_ms?: number | null
          average_memory_usage_percent?: number | null
          created_at?: string
          heartbeat_count?: number
          id?: string
          job_type?: string | null
          jobs_cancelled?: number
          jobs_completed?: number
          jobs_failed?: number
          jobs_received?: number
          jobs_retried?: number
          jobs_started?: number
          jobs_timed_out?: number
          max_duration_ms?: number | null
          metadata?: NonNullable<Json>
          metric_ref: string
          min_duration_ms?: number | null
          peak_cpu_usage_percent?: number | null
          peak_memory_usage_percent?: number | null
          period: Database["public"]["Enums"]["admin_job_worker_metric_period"]
          period_end: string
          period_start: string
          queue_id?: string | null
          records_processed?: number
          total_processing_time_ms?: number
          unhealthy_heartbeat_count?: number
          updated_at?: string
          worker_id: string
        }
        Update: {
          average_cpu_usage_percent?: number | null
          average_duration_ms?: number | null
          average_memory_usage_percent?: number | null
          created_at?: string
          heartbeat_count?: number
          id?: string
          job_type?: string | null
          jobs_cancelled?: number
          jobs_completed?: number
          jobs_failed?: number
          jobs_received?: number
          jobs_retried?: number
          jobs_started?: number
          jobs_timed_out?: number
          max_duration_ms?: number | null
          metadata?: NonNullable<Json>
          metric_ref?: string
          min_duration_ms?: number | null
          peak_cpu_usage_percent?: number | null
          peak_memory_usage_percent?: number | null
          period?: Database["public"]["Enums"]["admin_job_worker_metric_period"]
          period_end?: string
          period_start?: string
          queue_id?: string | null
          records_processed?: number
          total_processing_time_ms?: number
          unhealthy_heartbeat_count?: number
          updated_at?: string
          worker_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "admin_job_worker_metrics_queue_id_fkey"
            columns: ["queue_id"]
            isOneToOne: false
            referencedRelation: "admin_job_queues"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_worker_metrics_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "admin_job_workers"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_job_workers: {
        Row: {
          active_jobs: number
          application_version: string | null
          availability_zone: string | null
          concurrency: number
          created_at: string
          description: string | null
          disable_reason: string | null
          disabled_at: string | null
          disabled_by: string | null
          draining_started_at: string | null
          environment: string
          heartbeat_interval_seconds: number
          hostname: string | null
          id: string
          jobs_failed: number
          jobs_processed: number
          jobs_succeeded: number
          jobs_timed_out: number
          last_heartbeat_at: string | null
          last_job_completed_at: string | null
          last_job_started_at: string | null
          metadata: NonNullable<Json>
          name: string
          process_id: number | null
          queue_ids: string[]
          region: string | null
          registered_by: string | null
          runtime: string | null
          runtime_version: string | null
          started_at: string | null
          status: Database["public"]["Enums"]["admin_job_worker_status"]
          stopped_at: string | null
          supported_job_types: string[]
          total_processing_time_ms: number
          updated_at: string
          worker_id: string
          worker_ref: string
        }
        ComputedFields: never
        Insert: {
          active_jobs?: number
          application_version?: string | null
          availability_zone?: string | null
          concurrency?: number
          created_at?: string
          description?: string | null
          disable_reason?: string | null
          disabled_at?: string | null
          disabled_by?: string | null
          draining_started_at?: string | null
          environment?: string
          heartbeat_interval_seconds?: number
          hostname?: string | null
          id?: string
          jobs_failed?: number
          jobs_processed?: number
          jobs_succeeded?: number
          jobs_timed_out?: number
          last_heartbeat_at?: string | null
          last_job_completed_at?: string | null
          last_job_started_at?: string | null
          metadata?: NonNullable<Json>
          name: string
          process_id?: number | null
          queue_ids?: string[]
          region?: string | null
          registered_by?: string | null
          runtime?: string | null
          runtime_version?: string | null
          started_at?: string | null
          status?: Database["public"]["Enums"]["admin_job_worker_status"]
          stopped_at?: string | null
          supported_job_types?: string[]
          total_processing_time_ms?: number
          updated_at?: string
          worker_id: string
          worker_ref: string
        }
        Update: {
          active_jobs?: number
          application_version?: string | null
          availability_zone?: string | null
          concurrency?: number
          created_at?: string
          description?: string | null
          disable_reason?: string | null
          disabled_at?: string | null
          disabled_by?: string | null
          draining_started_at?: string | null
          environment?: string
          heartbeat_interval_seconds?: number
          hostname?: string | null
          id?: string
          jobs_failed?: number
          jobs_processed?: number
          jobs_succeeded?: number
          jobs_timed_out?: number
          last_heartbeat_at?: string | null
          last_job_completed_at?: string | null
          last_job_started_at?: string | null
          metadata?: NonNullable<Json>
          name?: string
          process_id?: number | null
          queue_ids?: string[]
          region?: string | null
          registered_by?: string | null
          runtime?: string | null
          runtime_version?: string | null
          started_at?: string | null
          status?: Database["public"]["Enums"]["admin_job_worker_status"]
          stopped_at?: string | null
          supported_job_types?: string[]
          total_processing_time_ms?: number
          updated_at?: string
          worker_id?: string
          worker_ref?: string
        }
        Relationships: [
          {
            foreignKeyName: "admin_job_workers_disabled_by_fkey"
            columns: ["disabled_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_job_workers_registered_by_fkey"
            columns: ["registered_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_login_attempts: {
        Row: {
          admin_user_id: string | null
          attempt_ref: string
          city: string | null
          country_code: string | null
          created_at: string
          device_id: string | null
          device_name: string | null
          email: string | null
          error_code: string | null
          failure_reason: string | null
          id: string
          ip_address: unknown
          metadata: NonNullable<Json>
          region: string | null
          request_id: string | null
          session_id: string | null
          status: Database["public"]["Enums"]["admin_login_attempt_status"]
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          admin_user_id?: string | null
          attempt_ref: string
          city?: string | null
          country_code?: string | null
          created_at?: string
          device_id?: string | null
          device_name?: string | null
          email?: string | null
          error_code?: string | null
          failure_reason?: string | null
          id?: string
          ip_address?: unknown
          metadata?: NonNullable<Json>
          region?: string | null
          request_id?: string | null
          session_id?: string | null
          status: Database["public"]["Enums"]["admin_login_attempt_status"]
          user_agent?: string | null
        }
        Update: {
          admin_user_id?: string | null
          attempt_ref?: string
          city?: string | null
          country_code?: string | null
          created_at?: string
          device_id?: string | null
          device_name?: string | null
          email?: string | null
          error_code?: string | null
          failure_reason?: string | null
          id?: string
          ip_address?: unknown
          metadata?: NonNullable<Json>
          region?: string | null
          request_id?: string | null
          session_id?: string | null
          status?: Database["public"]["Enums"]["admin_login_attempt_status"]
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "admin_login_attempts_admin_user_id_fkey"
            columns: ["admin_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_login_attempts_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "admin_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_permissions: {
        Row: {
          action: string
          created_at: string
          description: string | null
          id: string
          is_system: boolean
          name: string
          permission_key: string
          resource: string
          status: Database["public"]["Enums"]["admin_permission_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          description?: string | null
          id?: string
          is_system?: boolean
          name: string
          permission_key: string
          resource: string
          status?: Database["public"]["Enums"]["admin_permission_status"]
          updated_at?: string
        }
        Update: {
          action?: string
          created_at?: string
          description?: string | null
          id?: string
          is_system?: boolean
          name?: string
          permission_key?: string
          resource?: string
          status?: Database["public"]["Enums"]["admin_permission_status"]
          updated_at?: string
        }
        Relationships: []
      }
      admin_retention_execution_logs: {
        Row: {
          action: Database["public"]["Enums"]["admin_retention_log_action"]
          created_at: string
          error_code: string | null
          error_message: string | null
          execution_id: string
          id: string
          log_ref: string
          metadata: NonNullable<Json>
          policy_id: string | null
          reason: string | null
          record_count: number
          resource_id: string | null
          resource_ref: string | null
          resource_type: string
          success: boolean
        }
        ComputedFields: never
        Insert: {
          action: Database["public"]["Enums"]["admin_retention_log_action"]
          created_at?: string
          error_code?: string | null
          error_message?: string | null
          execution_id: string
          id?: string
          log_ref: string
          metadata?: NonNullable<Json>
          policy_id?: string | null
          reason?: string | null
          record_count?: number
          resource_id?: string | null
          resource_ref?: string | null
          resource_type: string
          success?: boolean
        }
        Update: {
          action?: Database["public"]["Enums"]["admin_retention_log_action"]
          created_at?: string
          error_code?: string | null
          error_message?: string | null
          execution_id?: string
          id?: string
          log_ref?: string
          metadata?: NonNullable<Json>
          policy_id?: string | null
          reason?: string | null
          record_count?: number
          resource_id?: string | null
          resource_ref?: string | null
          resource_type?: string
          success?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "admin_retention_execution_logs_execution_id_fkey"
            columns: ["execution_id"]
            isOneToOne: false
            referencedRelation: "admin_retention_executions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_retention_execution_logs_policy_id_fkey"
            columns: ["policy_id"]
            isOneToOne: false
            referencedRelation: "admin_data_retention_policies"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_retention_executions: {
        Row: {
          archived_records: number
          cancelled_at: string | null
          completed_at: string | null
          created_at: string
          deleted_records: number
          error_code: string | null
          error_message: string | null
          execution_config: NonNullable<Json>
          execution_ref: string
          failed_at: string | null
          failed_records: number
          id: string
          metadata: NonNullable<Json>
          policy_id: string
          result_summary: NonNullable<Json>
          scanned_records: number
          skipped_records: number
          started_at: string | null
          status: Database["public"]["Enums"]["admin_retention_execution_status"]
          trigger_type: string
          triggered_by: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          archived_records?: number
          cancelled_at?: string | null
          completed_at?: string | null
          created_at?: string
          deleted_records?: number
          error_code?: string | null
          error_message?: string | null
          execution_config?: NonNullable<Json>
          execution_ref: string
          failed_at?: string | null
          failed_records?: number
          id?: string
          metadata?: NonNullable<Json>
          policy_id: string
          result_summary?: NonNullable<Json>
          scanned_records?: number
          skipped_records?: number
          started_at?: string | null
          status?: Database["public"]["Enums"]["admin_retention_execution_status"]
          trigger_type?: string
          triggered_by?: string | null
          updated_at?: string
        }
        Update: {
          archived_records?: number
          cancelled_at?: string | null
          completed_at?: string | null
          created_at?: string
          deleted_records?: number
          error_code?: string | null
          error_message?: string | null
          execution_config?: NonNullable<Json>
          execution_ref?: string
          failed_at?: string | null
          failed_records?: number
          id?: string
          metadata?: NonNullable<Json>
          policy_id?: string
          result_summary?: NonNullable<Json>
          scanned_records?: number
          skipped_records?: number
          started_at?: string | null
          status?: Database["public"]["Enums"]["admin_retention_execution_status"]
          trigger_type?: string
          triggered_by?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "admin_retention_executions_policy_id_fkey"
            columns: ["policy_id"]
            isOneToOne: false
            referencedRelation: "admin_data_retention_policies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_retention_executions_triggered_by_fkey"
            columns: ["triggered_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_role_assignments: {
        Row: {
          admin_user_id: string
          assigned_at: string
          assigned_by: string | null
          created_at: string
          expires_at: string | null
          id: string
          is_active: boolean
          metadata: NonNullable<Json>
          revocation_reason: string | null
          revoked_at: string | null
          revoked_by: string | null
          role_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          admin_user_id: string
          assigned_at?: string
          assigned_by?: string | null
          created_at?: string
          expires_at?: string | null
          id?: string
          is_active?: boolean
          metadata?: NonNullable<Json>
          revocation_reason?: string | null
          revoked_at?: string | null
          revoked_by?: string | null
          role_id: string
          updated_at?: string
        }
        Update: {
          admin_user_id?: string
          assigned_at?: string
          assigned_by?: string | null
          created_at?: string
          expires_at?: string | null
          id?: string
          is_active?: boolean
          metadata?: NonNullable<Json>
          revocation_reason?: string | null
          revoked_at?: string | null
          revoked_by?: string | null
          role_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "admin_role_assignments_admin_user_id_fkey"
            columns: ["admin_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_role_assignments_assigned_by_fkey"
            columns: ["assigned_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_role_assignments_revoked_by_fkey"
            columns: ["revoked_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_role_assignments_role_id_fkey"
            columns: ["role_id"]
            isOneToOne: false
            referencedRelation: "admin_roles"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_role_permissions: {
        Row: {
          created_at: string
          granted_at: string
          granted_by: string | null
          id: string
          metadata: NonNullable<Json>
          permission_id: string
          role_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          granted_at?: string
          granted_by?: string | null
          id?: string
          metadata?: NonNullable<Json>
          permission_id: string
          role_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          granted_at?: string
          granted_by?: string | null
          id?: string
          metadata?: NonNullable<Json>
          permission_id?: string
          role_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "admin_role_permissions_granted_by_fkey"
            columns: ["granted_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_role_permissions_permission_id_fkey"
            columns: ["permission_id"]
            isOneToOne: false
            referencedRelation: "admin_permissions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_role_permissions_role_id_fkey"
            columns: ["role_id"]
            isOneToOne: false
            referencedRelation: "admin_roles"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_roles: {
        Row: {
          created_at: string
          created_by: string | null
          description: string | null
          id: string
          is_system: boolean
          name: string
          permissions: NonNullable<Json>
          role_key: string
          status: Database["public"]["Enums"]["admin_role_status"]
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          is_system?: boolean
          name: string
          permissions?: NonNullable<Json>
          role_key: string
          status?: Database["public"]["Enums"]["admin_role_status"]
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          is_system?: boolean
          name?: string
          permissions?: NonNullable<Json>
          role_key?: string
          status?: Database["public"]["Enums"]["admin_role_status"]
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "admin_roles_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_roles_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_security_event_actions: {
        Row: {
          action_ref: string
          action_type: Database["public"]["Enums"]["security_action_type"]
          created_at: string
          id: string
          metadata: NonNullable<Json>
          notes: string | null
          performed_by: string | null
          reason: string | null
          security_event_id: string
          target_session_id: string | null
          target_user_id: string | null
        }
        ComputedFields: never
        Insert: {
          action_ref: string
          action_type: Database["public"]["Enums"]["security_action_type"]
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          notes?: string | null
          performed_by?: string | null
          reason?: string | null
          security_event_id: string
          target_session_id?: string | null
          target_user_id?: string | null
        }
        Update: {
          action_ref?: string
          action_type?: Database["public"]["Enums"]["security_action_type"]
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          notes?: string | null
          performed_by?: string | null
          reason?: string | null
          security_event_id?: string
          target_session_id?: string | null
          target_user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "admin_security_event_actions_performed_by_fkey"
            columns: ["performed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_security_event_actions_security_event_id_fkey"
            columns: ["security_event_id"]
            isOneToOne: false
            referencedRelation: "admin_security_events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_security_event_actions_target_session_id_fkey"
            columns: ["target_session_id"]
            isOneToOne: false
            referencedRelation: "admin_sessions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_security_event_actions_target_user_id_fkey"
            columns: ["target_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_security_events: {
        Row: {
          admin_user_id: string | null
          affected_user_id: string | null
          assigned_to: string | null
          city: string | null
          country_code: string | null
          created_at: string
          description: string | null
          device_id: string | null
          device_name: string | null
          event_ref: string
          event_type: string
          id: string
          ip_address: unknown
          metadata: NonNullable<Json>
          region: string | null
          request_id: string | null
          resolution_note: string | null
          resolved_at: string | null
          resolved_by: string | null
          session_id: string | null
          severity: Database["public"]["Enums"]["security_event_severity"]
          status: Database["public"]["Enums"]["security_event_status"]
          title: string
          updated_at: string
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          admin_user_id?: string | null
          affected_user_id?: string | null
          assigned_to?: string | null
          city?: string | null
          country_code?: string | null
          created_at?: string
          description?: string | null
          device_id?: string | null
          device_name?: string | null
          event_ref: string
          event_type: string
          id?: string
          ip_address?: unknown
          metadata?: NonNullable<Json>
          region?: string | null
          request_id?: string | null
          resolution_note?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          session_id?: string | null
          severity?: Database["public"]["Enums"]["security_event_severity"]
          status?: Database["public"]["Enums"]["security_event_status"]
          title: string
          updated_at?: string
          user_agent?: string | null
        }
        Update: {
          admin_user_id?: string | null
          affected_user_id?: string | null
          assigned_to?: string | null
          city?: string | null
          country_code?: string | null
          created_at?: string
          description?: string | null
          device_id?: string | null
          device_name?: string | null
          event_ref?: string
          event_type?: string
          id?: string
          ip_address?: unknown
          metadata?: NonNullable<Json>
          region?: string | null
          request_id?: string | null
          resolution_note?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          session_id?: string | null
          severity?: Database["public"]["Enums"]["security_event_severity"]
          status?: Database["public"]["Enums"]["security_event_status"]
          title?: string
          updated_at?: string
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "admin_security_events_admin_user_id_fkey"
            columns: ["admin_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_security_events_affected_user_id_fkey"
            columns: ["affected_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_security_events_assigned_to_fkey"
            columns: ["assigned_to"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_security_events_resolved_by_fkey"
            columns: ["resolved_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_security_events_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "admin_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_sessions: {
        Row: {
          admin_user_id: string
          city: string | null
          country_code: string | null
          created_at: string
          device_id: string | null
          device_name: string | null
          expires_at: string
          id: string
          ip_address: unknown
          last_activity_at: string
          metadata: NonNullable<Json>
          region: string | null
          revocation_reason: string | null
          revoked_at: string | null
          revoked_by: string | null
          session_ref: string
          session_token_hash: string
          status: Database["public"]["Enums"]["admin_session_status"]
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          admin_user_id: string
          city?: string | null
          country_code?: string | null
          created_at?: string
          device_id?: string | null
          device_name?: string | null
          expires_at: string
          id?: string
          ip_address?: unknown
          last_activity_at?: string
          metadata?: NonNullable<Json>
          region?: string | null
          revocation_reason?: string | null
          revoked_at?: string | null
          revoked_by?: string | null
          session_ref: string
          session_token_hash: string
          status?: Database["public"]["Enums"]["admin_session_status"]
          user_agent?: string | null
        }
        Update: {
          admin_user_id?: string
          city?: string | null
          country_code?: string | null
          created_at?: string
          device_id?: string | null
          device_name?: string | null
          expires_at?: string
          id?: string
          ip_address?: unknown
          last_activity_at?: string
          metadata?: NonNullable<Json>
          region?: string | null
          revocation_reason?: string | null
          revoked_at?: string | null
          revoked_by?: string | null
          session_ref?: string
          session_token_hash?: string
          status?: Database["public"]["Enums"]["admin_session_status"]
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "admin_sessions_admin_user_id_fkey"
            columns: ["admin_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_sessions_revoked_by_fkey"
            columns: ["revoked_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      advertiser_accounts: {
        Row: {
          account_ref: string
          account_status: string
          active_campaigns: number
          address: string | null
          advertiser_id: string
          available_credit: number
          billing_email: string | null
          business_type: string | null
          city: string | null
          company_name: string | null
          country: string
          created_at: string
          credit_limit: number
          currency: string
          display_name: string | null
          email: string | null
          finance_email: string | null
          gst_number: string | null
          id: string
          industry: string | null
          legal_name: string | null
          logo_url: string | null
          metadata: NonNullable<Json>
          notes: string | null
          outstanding_amount: number
          pan_number: string | null
          phone: string | null
          pincode: string | null
          state: string | null
          support_email: string | null
          timezone: string
          total_campaigns: number
          total_spend: number
          updated_at: string
          verification_note: string | null
          verified: boolean
          verified_at: string | null
          verified_by: string | null
          website: string | null
        }
        ComputedFields: never
        Insert: {
          account_ref: string
          account_status?: string
          active_campaigns?: number
          address?: string | null
          advertiser_id: string
          available_credit?: number
          billing_email?: string | null
          business_type?: string | null
          city?: string | null
          company_name?: string | null
          country?: string
          created_at?: string
          credit_limit?: number
          currency?: string
          display_name?: string | null
          email?: string | null
          finance_email?: string | null
          gst_number?: string | null
          id?: string
          industry?: string | null
          legal_name?: string | null
          logo_url?: string | null
          metadata?: NonNullable<Json>
          notes?: string | null
          outstanding_amount?: number
          pan_number?: string | null
          phone?: string | null
          pincode?: string | null
          state?: string | null
          support_email?: string | null
          timezone?: string
          total_campaigns?: number
          total_spend?: number
          updated_at?: string
          verification_note?: string | null
          verified?: boolean
          verified_at?: string | null
          verified_by?: string | null
          website?: string | null
        }
        Update: {
          account_ref?: string
          account_status?: string
          active_campaigns?: number
          address?: string | null
          advertiser_id?: string
          available_credit?: number
          billing_email?: string | null
          business_type?: string | null
          city?: string | null
          company_name?: string | null
          country?: string
          created_at?: string
          credit_limit?: number
          currency?: string
          display_name?: string | null
          email?: string | null
          finance_email?: string | null
          gst_number?: string | null
          id?: string
          industry?: string | null
          legal_name?: string | null
          logo_url?: string | null
          metadata?: NonNullable<Json>
          notes?: string | null
          outstanding_amount?: number
          pan_number?: string | null
          phone?: string | null
          pincode?: string | null
          state?: string | null
          support_email?: string | null
          timezone?: string
          total_campaigns?: number
          total_spend?: number
          updated_at?: string
          verification_note?: string | null
          verified?: boolean
          verified_at?: string | null
          verified_by?: string | null
          website?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "advertiser_accounts_advertiser_id_fkey"
            columns: ["advertiser_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "advertiser_accounts_verified_by_fkey"
            columns: ["verified_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      advertiser_billing: {
        Row: {
          address_line1: string | null
          address_line2: string | null
          adjustment_amount: number
          advertiser_id: string
          amount_due: number | null
          amount_paid: number
          billing_period_end: string | null
          billing_period_start: string | null
          billing_ref: string
          campaign_id: string | null
          city: string | null
          company_name: string | null
          country: string | null
          created_at: string
          currency: string
          due_date: string | null
          email: string | null
          gst_number: string | null
          id: string
          invoice_date: string
          invoice_file_name: string | null
          invoice_file_path: string | null
          invoice_number: string | null
          legal_name: string | null
          metadata: NonNullable<Json>
          notes: string | null
          paid_at: string | null
          payment_reference: string | null
          phone: string | null
          pincode: string | null
          state: string | null
          status: Database["public"]["Enums"]["advertiser_billing_status"]
          subtotal: number
          tax_amount: number
          total_amount: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address_line1?: string | null
          address_line2?: string | null
          adjustment_amount?: number
          advertiser_id: string
          amount_due?: never
          amount_paid?: number
          billing_period_end?: string | null
          billing_period_start?: string | null
          billing_ref: string
          campaign_id?: string | null
          city?: string | null
          company_name?: string | null
          country?: string | null
          created_at?: string
          currency?: string
          due_date?: string | null
          email?: string | null
          gst_number?: string | null
          id?: string
          invoice_date?: string
          invoice_file_name?: string | null
          invoice_file_path?: string | null
          invoice_number?: string | null
          legal_name?: string | null
          metadata?: NonNullable<Json>
          notes?: string | null
          paid_at?: string | null
          payment_reference?: string | null
          phone?: string | null
          pincode?: string | null
          state?: string | null
          status?: Database["public"]["Enums"]["advertiser_billing_status"]
          subtotal?: number
          tax_amount?: number
          total_amount?: never
          updated_at?: string
        }
        Update: {
          address_line1?: string | null
          address_line2?: string | null
          adjustment_amount?: number
          advertiser_id?: string
          amount_due?: never
          amount_paid?: number
          billing_period_end?: string | null
          billing_period_start?: string | null
          billing_ref?: string
          campaign_id?: string | null
          city?: string | null
          company_name?: string | null
          country?: string | null
          created_at?: string
          currency?: string
          due_date?: string | null
          email?: string | null
          gst_number?: string | null
          id?: string
          invoice_date?: string
          invoice_file_name?: string | null
          invoice_file_path?: string | null
          invoice_number?: string | null
          legal_name?: string | null
          metadata?: NonNullable<Json>
          notes?: string | null
          paid_at?: string | null
          payment_reference?: string | null
          phone?: string | null
          pincode?: string | null
          state?: string | null
          status?: Database["public"]["Enums"]["advertiser_billing_status"]
          subtotal?: number
          tax_amount?: number
          total_amount?: never
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "advertiser_billing_advertiser_id_fkey"
            columns: ["advertiser_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "advertiser_billing_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      advertiser_campaign_assets: {
        Row: {
          advertiser_id: string
          approved_at: string | null
          approved_by: string | null
          asset_name: string
          asset_ref: string
          asset_type: string
          asset_url: string | null
          campaign_id: string | null
          created_at: string
          description: string | null
          file_name: string | null
          file_path: string | null
          file_size_bytes: number | null
          id: string
          is_primary: boolean
          metadata: NonNullable<Json>
          mime_type: string | null
          rejection_reason: string | null
          request_id: string | null
          status: string
          updated_at: string
          uploaded_by: string | null
        }
        ComputedFields: never
        Insert: {
          advertiser_id: string
          approved_at?: string | null
          approved_by?: string | null
          asset_name: string
          asset_ref: string
          asset_type: string
          asset_url?: string | null
          campaign_id?: string | null
          created_at?: string
          description?: string | null
          file_name?: string | null
          file_path?: string | null
          file_size_bytes?: number | null
          id?: string
          is_primary?: boolean
          metadata?: NonNullable<Json>
          mime_type?: string | null
          rejection_reason?: string | null
          request_id?: string | null
          status?: string
          updated_at?: string
          uploaded_by?: string | null
        }
        Update: {
          advertiser_id?: string
          approved_at?: string | null
          approved_by?: string | null
          asset_name?: string
          asset_ref?: string
          asset_type?: string
          asset_url?: string | null
          campaign_id?: string | null
          created_at?: string
          description?: string | null
          file_name?: string | null
          file_path?: string | null
          file_size_bytes?: number | null
          id?: string
          is_primary?: boolean
          metadata?: NonNullable<Json>
          mime_type?: string | null
          rejection_reason?: string | null
          request_id?: string | null
          status?: string
          updated_at?: string
          uploaded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "advertiser_campaign_assets_advertiser_id_fkey"
            columns: ["advertiser_id"]
            isOneToOne: false
            referencedRelation: "advertiser_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "advertiser_campaign_assets_approved_by_fkey"
            columns: ["approved_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "advertiser_campaign_assets_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "advertiser_campaign_assets_request_id_fkey"
            columns: ["request_id"]
            isOneToOne: false
            referencedRelation: "advertiser_campaign_requests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "advertiser_campaign_assets_uploaded_by_fkey"
            columns: ["uploaded_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      advertiser_campaign_creative_performance: {
        Row: {
          advertiser_id: string
          advertiser_spend: number
          approval_rate: number | null
          approved_conversions: number
          campaign_id: string
          clicks: number
          conversion_rate: number | null
          conversions: number
          cpa: number | null
          cpc: number | null
          created_at: string
          creative_id: string
          ctr: number | null
          id: string
          impressions: number
          metadata: NonNullable<Json>
          performance_ref: string
          period: string
          period_end: string
          period_start: string
          publisher_payout: number
          rejected_conversions: number
          revenue: number
          roi: number | null
          unique_clicks: number
          updated_at: string
          variant_id: string | null
        }
        ComputedFields: never
        Insert: {
          advertiser_id: string
          advertiser_spend?: number
          approval_rate?: number | null
          approved_conversions?: number
          campaign_id: string
          clicks?: number
          conversion_rate?: number | null
          conversions?: number
          cpa?: number | null
          cpc?: number | null
          created_at?: string
          creative_id: string
          ctr?: number | null
          id?: string
          impressions?: number
          metadata?: NonNullable<Json>
          performance_ref: string
          period: string
          period_end: string
          period_start: string
          publisher_payout?: number
          rejected_conversions?: number
          revenue?: number
          roi?: number | null
          unique_clicks?: number
          updated_at?: string
          variant_id?: string | null
        }
        Update: {
          advertiser_id?: string
          advertiser_spend?: number
          approval_rate?: number | null
          approved_conversions?: number
          campaign_id?: string
          clicks?: number
          conversion_rate?: number | null
          conversions?: number
          cpa?: number | null
          cpc?: number | null
          created_at?: string
          creative_id?: string
          ctr?: number | null
          id?: string
          impressions?: number
          metadata?: NonNullable<Json>
          performance_ref?: string
          period?: string
          period_end?: string
          period_start?: string
          publisher_payout?: number
          rejected_conversions?: number
          revenue?: number
          roi?: number | null
          unique_clicks?: number
          updated_at?: string
          variant_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "advertiser_campaign_creative_performance_advertiser_id_fkey"
            columns: ["advertiser_id"]
            isOneToOne: false
            referencedRelation: "advertiser_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "advertiser_campaign_creative_performance_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "advertiser_campaign_creative_performance_creative_id_fkey"
            columns: ["creative_id"]
            isOneToOne: false
            referencedRelation: "advertiser_campaign_creatives"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "advertiser_campaign_creative_performance_variant_id_fkey"
            columns: ["variant_id"]
            isOneToOne: false
            referencedRelation: "advertiser_campaign_creative_variants"
            referencedColumns: ["id"]
          },
        ]
      }
      advertiser_campaign_creative_variants: {
        Row: {
          advertiser_id: string
          approval_status: string
          approved_at: string | null
          call_to_action: string | null
          campaign_id: string
          clicks: number
          conversion_rate: number | null
          conversions: number
          created_at: string
          creative_id: string
          description: string | null
          destination_url: string | null
          expires_at: string | null
          file_name: string | null
          file_path: string | null
          file_size_bytes: number | null
          headline: string | null
          height: number | null
          id: string
          impressions: number
          is_active: boolean
          is_control: boolean
          metadata: NonNullable<Json>
          mime_type: string | null
          notes: string | null
          preview_url: string | null
          rejection_reason: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          starts_at: string | null
          status: string
          updated_at: string
          uploaded_by: string | null
          variant_name: string
          variant_ref: string
          version: number
          width: number | null
        }
        ComputedFields: never
        Insert: {
          advertiser_id: string
          approval_status?: string
          approved_at?: string | null
          call_to_action?: string | null
          campaign_id: string
          clicks?: number
          conversion_rate?: number | null
          conversions?: number
          created_at?: string
          creative_id: string
          description?: string | null
          destination_url?: string | null
          expires_at?: string | null
          file_name?: string | null
          file_path?: string | null
          file_size_bytes?: number | null
          headline?: string | null
          height?: number | null
          id?: string
          impressions?: number
          is_active?: boolean
          is_control?: boolean
          metadata?: NonNullable<Json>
          mime_type?: string | null
          notes?: string | null
          preview_url?: string | null
          rejection_reason?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          starts_at?: string | null
          status?: string
          updated_at?: string
          uploaded_by?: string | null
          variant_name: string
          variant_ref: string
          version?: number
          width?: number | null
        }
        Update: {
          advertiser_id?: string
          approval_status?: string
          approved_at?: string | null
          call_to_action?: string | null
          campaign_id?: string
          clicks?: number
          conversion_rate?: number | null
          conversions?: number
          created_at?: string
          creative_id?: string
          description?: string | null
          destination_url?: string | null
          expires_at?: string | null
          file_name?: string | null
          file_path?: string | null
          file_size_bytes?: number | null
          headline?: string | null
          height?: number | null
          id?: string
          impressions?: number
          is_active?: boolean
          is_control?: boolean
          metadata?: NonNullable<Json>
          mime_type?: string | null
          notes?: string | null
          preview_url?: string | null
          rejection_reason?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          starts_at?: string | null
          status?: string
          updated_at?: string
          uploaded_by?: string | null
          variant_name?: string
          variant_ref?: string
          version?: number
          width?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "advertiser_campaign_creative_variants_advertiser_id_fkey"
            columns: ["advertiser_id"]
            isOneToOne: false
            referencedRelation: "advertiser_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "advertiser_campaign_creative_variants_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "advertiser_campaign_creative_variants_creative_id_fkey"
            columns: ["creative_id"]
            isOneToOne: false
            referencedRelation: "advertiser_campaign_creatives"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "advertiser_campaign_creative_variants_reviewed_by_fkey"
            columns: ["reviewed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "advertiser_campaign_creative_variants_uploaded_by_fkey"
            columns: ["uploaded_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      advertiser_campaign_creatives: {
        Row: {
          advertiser_id: string
          approval_status: string
          approved_at: string | null
          asset_id: string | null
          call_to_action: string | null
          campaign_id: string
          created_at: string
          creative_ref: string
          creative_type: string
          description: string | null
          destination_url: string | null
          expires_at: string | null
          file_name: string | null
          file_path: string | null
          file_size_bytes: number | null
          headline: string | null
          height: number | null
          id: string
          is_active: boolean
          is_primary: boolean
          metadata: NonNullable<Json>
          mime_type: string | null
          name: string
          notes: string | null
          preview_url: string | null
          rejection_reason: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          starts_at: string | null
          status: string
          updated_at: string
          uploaded_by: string | null
          version: number
          width: number | null
        }
        ComputedFields: never
        Insert: {
          advertiser_id: string
          approval_status?: string
          approved_at?: string | null
          asset_id?: string | null
          call_to_action?: string | null
          campaign_id: string
          created_at?: string
          creative_ref: string
          creative_type?: string
          description?: string | null
          destination_url?: string | null
          expires_at?: string | null
          file_name?: string | null
          file_path?: string | null
          file_size_bytes?: number | null
          headline?: string | null
          height?: number | null
          id?: string
          is_active?: boolean
          is_primary?: boolean
          metadata?: NonNullable<Json>
          mime_type?: string | null
          name: string
          notes?: string | null
          preview_url?: string | null
          rejection_reason?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          starts_at?: string | null
          status?: string
          updated_at?: string
          uploaded_by?: string | null
          version?: number
          width?: number | null
        }
        Update: {
          advertiser_id?: string
          approval_status?: string
          approved_at?: string | null
          asset_id?: string | null
          call_to_action?: string | null
          campaign_id?: string
          created_at?: string
          creative_ref?: string
          creative_type?: string
          description?: string | null
          destination_url?: string | null
          expires_at?: string | null
          file_name?: string | null
          file_path?: string | null
          file_size_bytes?: number | null
          headline?: string | null
          height?: number | null
          id?: string
          is_active?: boolean
          is_primary?: boolean
          metadata?: NonNullable<Json>
          mime_type?: string | null
          name?: string
          notes?: string | null
          preview_url?: string | null
          rejection_reason?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          starts_at?: string | null
          status?: string
          updated_at?: string
          uploaded_by?: string | null
          version?: number
          width?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "advertiser_campaign_creatives_advertiser_id_fkey"
            columns: ["advertiser_id"]
            isOneToOne: false
            referencedRelation: "advertiser_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "advertiser_campaign_creatives_asset_id_fkey"
            columns: ["asset_id"]
            isOneToOne: false
            referencedRelation: "advertiser_campaign_assets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "advertiser_campaign_creatives_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "advertiser_campaign_creatives_reviewed_by_fkey"
            columns: ["reviewed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "advertiser_campaign_creatives_uploaded_by_fkey"
            columns: ["uploaded_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      advertiser_campaign_requests: {
        Row: {
          advertiser_id: string
          campaign_id: string | null
          campaign_name: string
          category: string | null
          created_at: string
          currency: string
          daily_cap: number | null
          description: string | null
          end_date: string | null
          geo_countries: string[]
          geo_states: string[]
          id: string
          kpi: string | null
          landing_page_url: string | null
          logo_url: string | null
          metadata: NonNullable<Json>
          monthly_cap: number | null
          payout_type: Database["public"]["Enums"]["campaign_payout_type"]
          proposed_payout: number | null
          rejection_reason: string | null
          request_ref: string
          request_type: string
          requested_by: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          reviewer_note: string | null
          start_date: string | null
          status: string
          submission_note: string | null
          submitted_at: string
          terms_conditions: string | null
          tracking_domain: string | null
          updated_at: string
          vertical: string | null
        }
        ComputedFields: never
        Insert: {
          advertiser_id: string
          campaign_id?: string | null
          campaign_name: string
          category?: string | null
          created_at?: string
          currency?: string
          daily_cap?: number | null
          description?: string | null
          end_date?: string | null
          geo_countries?: string[]
          geo_states?: string[]
          id?: string
          kpi?: string | null
          landing_page_url?: string | null
          logo_url?: string | null
          metadata?: NonNullable<Json>
          monthly_cap?: number | null
          payout_type?: Database["public"]["Enums"]["campaign_payout_type"]
          proposed_payout?: number | null
          rejection_reason?: string | null
          request_ref: string
          request_type?: string
          requested_by?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          reviewer_note?: string | null
          start_date?: string | null
          status?: string
          submission_note?: string | null
          submitted_at?: string
          terms_conditions?: string | null
          tracking_domain?: string | null
          updated_at?: string
          vertical?: string | null
        }
        Update: {
          advertiser_id?: string
          campaign_id?: string | null
          campaign_name?: string
          category?: string | null
          created_at?: string
          currency?: string
          daily_cap?: number | null
          description?: string | null
          end_date?: string | null
          geo_countries?: string[]
          geo_states?: string[]
          id?: string
          kpi?: string | null
          landing_page_url?: string | null
          logo_url?: string | null
          metadata?: NonNullable<Json>
          monthly_cap?: number | null
          payout_type?: Database["public"]["Enums"]["campaign_payout_type"]
          proposed_payout?: number | null
          rejection_reason?: string | null
          request_ref?: string
          request_type?: string
          requested_by?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          reviewer_note?: string | null
          start_date?: string | null
          status?: string
          submission_note?: string | null
          submitted_at?: string
          terms_conditions?: string | null
          tracking_domain?: string | null
          updated_at?: string
          vertical?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "advertiser_campaign_requests_advertiser_id_fkey"
            columns: ["advertiser_id"]
            isOneToOne: false
            referencedRelation: "advertiser_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "advertiser_campaign_requests_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "advertiser_campaign_requests_requested_by_fkey"
            columns: ["requested_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "advertiser_campaign_requests_reviewed_by_fkey"
            columns: ["reviewed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      advertiser_contacts: {
        Row: {
          advertiser_id: string
          alternate_phone: string | null
          contact_ref: string
          contact_type: string
          created_at: string
          department: string | null
          designation: string | null
          email: string
          full_name: string
          id: string
          is_active: boolean
          is_billing_contact: boolean
          is_primary: boolean
          is_technical_contact: boolean
          metadata: NonNullable<Json>
          notes: string | null
          phone: string | null
          updated_at: string
          verified: boolean
          verified_at: string | null
          whatsapp_number: string | null
        }
        ComputedFields: never
        Insert: {
          advertiser_id: string
          alternate_phone?: string | null
          contact_ref: string
          contact_type?: string
          created_at?: string
          department?: string | null
          designation?: string | null
          email: string
          full_name: string
          id?: string
          is_active?: boolean
          is_billing_contact?: boolean
          is_primary?: boolean
          is_technical_contact?: boolean
          metadata?: NonNullable<Json>
          notes?: string | null
          phone?: string | null
          updated_at?: string
          verified?: boolean
          verified_at?: string | null
          whatsapp_number?: string | null
        }
        Update: {
          advertiser_id?: string
          alternate_phone?: string | null
          contact_ref?: string
          contact_type?: string
          created_at?: string
          department?: string | null
          designation?: string | null
          email?: string
          full_name?: string
          id?: string
          is_active?: boolean
          is_billing_contact?: boolean
          is_primary?: boolean
          is_technical_contact?: boolean
          metadata?: NonNullable<Json>
          notes?: string | null
          phone?: string | null
          updated_at?: string
          verified?: boolean
          verified_at?: string | null
          whatsapp_number?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "advertiser_contacts_advertiser_id_fkey"
            columns: ["advertiser_id"]
            isOneToOne: false
            referencedRelation: "advertiser_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      advertiser_documents: {
        Row: {
          advertiser_id: string
          created_at: string
          document_name: string
          document_number: string | null
          document_ref: string
          document_type: string
          expiry_date: string | null
          file_name: string | null
          file_path: string
          file_size_bytes: number | null
          id: string
          issue_date: string | null
          metadata: NonNullable<Json>
          mime_type: string | null
          notes: string | null
          rejection_reason: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          updated_at: string
          uploaded_by: string | null
        }
        ComputedFields: never
        Insert: {
          advertiser_id: string
          created_at?: string
          document_name: string
          document_number?: string | null
          document_ref: string
          document_type: string
          expiry_date?: string | null
          file_name?: string | null
          file_path: string
          file_size_bytes?: number | null
          id?: string
          issue_date?: string | null
          metadata?: NonNullable<Json>
          mime_type?: string | null
          notes?: string | null
          rejection_reason?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          updated_at?: string
          uploaded_by?: string | null
        }
        Update: {
          advertiser_id?: string
          created_at?: string
          document_name?: string
          document_number?: string | null
          document_ref?: string
          document_type?: string
          expiry_date?: string | null
          file_name?: string | null
          file_path?: string
          file_size_bytes?: number | null
          id?: string
          issue_date?: string | null
          metadata?: NonNullable<Json>
          mime_type?: string | null
          notes?: string | null
          rejection_reason?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          updated_at?: string
          uploaded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "advertiser_documents_advertiser_id_fkey"
            columns: ["advertiser_id"]
            isOneToOne: false
            referencedRelation: "advertiser_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "advertiser_documents_reviewed_by_fkey"
            columns: ["reviewed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "advertiser_documents_uploaded_by_fkey"
            columns: ["uploaded_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      advertiser_payments: {
        Row: {
          advertiser_id: string
          amount: number
          billing_id: string | null
          campaign_id: string | null
          completed_at: string | null
          created_at: string
          currency: string
          failure_reason: string | null
          id: string
          metadata: NonNullable<Json>
          net_amount: number | null
          notes: string | null
          payment_method: Database["public"]["Enums"]["advertiser_payment_method"]
          payment_ref: string
          payment_reference: string | null
          processed_at: string | null
          processed_by: string | null
          processing_fee: number
          provider_name: string | null
          provider_transaction_id: string | null
          refund_reason: string | null
          refunded_at: string | null
          status: Database["public"]["Enums"]["advertiser_payment_status"]
          tax_amount: number
          updated_at: string
          utr_number: string | null
        }
        ComputedFields: never
        Insert: {
          advertiser_id: string
          amount: number
          billing_id?: string | null
          campaign_id?: string | null
          completed_at?: string | null
          created_at?: string
          currency?: string
          failure_reason?: string | null
          id?: string
          metadata?: NonNullable<Json>
          net_amount?: never
          notes?: string | null
          payment_method: Database["public"]["Enums"]["advertiser_payment_method"]
          payment_ref: string
          payment_reference?: string | null
          processed_at?: string | null
          processed_by?: string | null
          processing_fee?: number
          provider_name?: string | null
          provider_transaction_id?: string | null
          refund_reason?: string | null
          refunded_at?: string | null
          status?: Database["public"]["Enums"]["advertiser_payment_status"]
          tax_amount?: number
          updated_at?: string
          utr_number?: string | null
        }
        Update: {
          advertiser_id?: string
          amount?: number
          billing_id?: string | null
          campaign_id?: string | null
          completed_at?: string | null
          created_at?: string
          currency?: string
          failure_reason?: string | null
          id?: string
          metadata?: NonNullable<Json>
          net_amount?: never
          notes?: string | null
          payment_method?: Database["public"]["Enums"]["advertiser_payment_method"]
          payment_ref?: string
          payment_reference?: string | null
          processed_at?: string | null
          processed_by?: string | null
          processing_fee?: number
          provider_name?: string | null
          provider_transaction_id?: string | null
          refund_reason?: string | null
          refunded_at?: string | null
          status?: Database["public"]["Enums"]["advertiser_payment_status"]
          tax_amount?: number
          updated_at?: string
          utr_number?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "advertiser_payments_advertiser_id_fkey"
            columns: ["advertiser_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "advertiser_payments_billing_id_fkey"
            columns: ["billing_id"]
            isOneToOne: false
            referencedRelation: "advertiser_billing"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "advertiser_payments_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "advertiser_payments_processed_by_fkey"
            columns: ["processed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      api_key_usage_logs: {
        Row: {
          api_key_id: string | null
          country_code: string | null
          created_at: string
          endpoint: string
          error_code: string | null
          error_message: string | null
          http_status: number | null
          id: string
          ip_address: unknown
          metadata: NonNullable<Json>
          method: string
          origin: string | null
          query_parameters: NonNullable<Json>
          request_id: string | null
          request_path: string | null
          response_time_ms: number | null
          status: Database["public"]["Enums"]["api_request_status"]
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          api_key_id?: string | null
          country_code?: string | null
          created_at?: string
          endpoint: string
          error_code?: string | null
          error_message?: string | null
          http_status?: number | null
          id?: string
          ip_address?: unknown
          metadata?: NonNullable<Json>
          method: string
          origin?: string | null
          query_parameters?: NonNullable<Json>
          request_id?: string | null
          request_path?: string | null
          response_time_ms?: number | null
          status?: Database["public"]["Enums"]["api_request_status"]
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          api_key_id?: string | null
          country_code?: string | null
          created_at?: string
          endpoint?: string
          error_code?: string | null
          error_message?: string | null
          http_status?: number | null
          id?: string
          ip_address?: unknown
          metadata?: NonNullable<Json>
          method?: string
          origin?: string | null
          query_parameters?: NonNullable<Json>
          request_id?: string | null
          request_path?: string | null
          response_time_ms?: number | null
          status?: Database["public"]["Enums"]["api_request_status"]
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "api_key_usage_logs_api_key_id_fkey"
            columns: ["api_key_id"]
            isOneToOne: false
            referencedRelation: "api_keys"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "api_key_usage_logs_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      api_keys: {
        Row: {
          allowed_ips: unknown[]
          allowed_origins: string[]
          created_at: string
          description: string | null
          expires_at: string | null
          id: string
          key_hash: string
          key_prefix: string
          key_ref: string
          last_used_at: string | null
          last_used_ip: unknown
          metadata: NonNullable<Json>
          name: string
          revocation_reason: string | null
          revoked_at: string | null
          revoked_by: string | null
          scopes: Database["public"]["Enums"]["api_key_scope"][]
          status: Database["public"]["Enums"]["api_key_status"]
          updated_at: string
          usage_count: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          allowed_ips?: unknown[]
          allowed_origins?: string[]
          created_at?: string
          description?: string | null
          expires_at?: string | null
          id?: string
          key_hash: string
          key_prefix: string
          key_ref: string
          last_used_at?: string | null
          last_used_ip?: unknown
          metadata?: NonNullable<Json>
          name: string
          revocation_reason?: string | null
          revoked_at?: string | null
          revoked_by?: string | null
          scopes?: Database["public"]["Enums"]["api_key_scope"][]
          status?: Database["public"]["Enums"]["api_key_status"]
          updated_at?: string
          usage_count?: number
          user_id: string
        }
        Update: {
          allowed_ips?: unknown[]
          allowed_origins?: string[]
          created_at?: string
          description?: string | null
          expires_at?: string | null
          id?: string
          key_hash?: string
          key_prefix?: string
          key_ref?: string
          last_used_at?: string | null
          last_used_ip?: unknown
          metadata?: NonNullable<Json>
          name?: string
          revocation_reason?: string | null
          revoked_at?: string | null
          revoked_by?: string | null
          scopes?: Database["public"]["Enums"]["api_key_scope"][]
          status?: Database["public"]["Enums"]["api_key_status"]
          updated_at?: string
          usage_count?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "api_keys_revoked_by_fkey"
            columns: ["revoked_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "api_keys_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      campaign_approvals: {
        Row: {
          campaign_id: string
          created_at: string
          id: string
          requested_by: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          reviewer_note: string | null
          status: Database["public"]["Enums"]["campaign_approval_status"]
          submission_note: string | null
          submitted_at: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          created_at?: string
          id?: string
          requested_by?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          reviewer_note?: string | null
          status?: Database["public"]["Enums"]["campaign_approval_status"]
          submission_note?: string | null
          submitted_at?: string
          updated_at?: string
        }
        Update: {
          campaign_id?: string
          created_at?: string
          id?: string
          requested_by?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          reviewer_note?: string | null
          status?: Database["public"]["Enums"]["campaign_approval_status"]
          submission_note?: string | null
          submitted_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "campaign_approvals_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "campaign_approvals_requested_by_fkey"
            columns: ["requested_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "campaign_approvals_reviewed_by_fkey"
            columns: ["reviewed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      campaign_cap_action_history: {
        Row: {
          action_id: string
          action_type: string
          campaign_id: string
          change_source: string
          changed_at: string
          changed_by: string | null
          created_at: string
          history_ref: string
          id: string
          ip_address: unknown
          metadata: NonNullable<Json>
          new_status: string | null
          notes: string | null
          previous_status: string | null
          publisher_id: string | null
          reason: string | null
          request_id: string | null
          trigger_type: string
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          action_id: string
          action_type: string
          campaign_id: string
          change_source?: string
          changed_at?: string
          changed_by?: string | null
          created_at?: string
          history_ref: string
          id?: string
          ip_address?: unknown
          metadata?: NonNullable<Json>
          new_status?: string | null
          notes?: string | null
          previous_status?: string | null
          publisher_id?: string | null
          reason?: string | null
          request_id?: string | null
          trigger_type: string
          user_agent?: string | null
        }
        Update: {
          action_id?: string
          action_type?: string
          campaign_id?: string
          change_source?: string
          changed_at?: string
          changed_by?: string | null
          created_at?: string
          history_ref?: string
          id?: string
          ip_address?: unknown
          metadata?: NonNullable<Json>
          new_status?: string | null
          notes?: string | null
          previous_status?: string | null
          publisher_id?: string | null
          reason?: string | null
          request_id?: string | null
          trigger_type?: string
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "campaign_cap_action_history_action_id_fkey"
            columns: ["action_id"]
            isOneToOne: false
            referencedRelation: "campaign_cap_actions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "campaign_cap_action_history_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "campaign_cap_action_history_changed_by_fkey"
            columns: ["changed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "campaign_cap_action_history_publisher_id_fkey"
            columns: ["publisher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      campaign_cap_actions: {
        Row: {
          action_ref: string
          action_status: string
          action_type: string
          campaign_cap_usage_id: string | null
          campaign_id: string
          completed_at: string | null
          created_at: string
          executed_at: string
          id: string
          metadata: NonNullable<Json>
          publisher_cap_id: string | null
          publisher_cap_usage_id: string | null
          publisher_id: string | null
          reason: string | null
          trigger_type: string
        }
        ComputedFields: never
        Insert: {
          action_ref: string
          action_status?: string
          action_type: string
          campaign_cap_usage_id?: string | null
          campaign_id: string
          completed_at?: string | null
          created_at?: string
          executed_at?: string
          id?: string
          metadata?: NonNullable<Json>
          publisher_cap_id?: string | null
          publisher_cap_usage_id?: string | null
          publisher_id?: string | null
          reason?: string | null
          trigger_type: string
        }
        Update: {
          action_ref?: string
          action_status?: string
          action_type?: string
          campaign_cap_usage_id?: string | null
          campaign_id?: string
          completed_at?: string | null
          created_at?: string
          executed_at?: string
          id?: string
          metadata?: NonNullable<Json>
          publisher_cap_id?: string | null
          publisher_cap_usage_id?: string | null
          publisher_id?: string | null
          reason?: string | null
          trigger_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "campaign_cap_actions_campaign_cap_usage_id_fkey"
            columns: ["campaign_cap_usage_id"]
            isOneToOne: false
            referencedRelation: "campaign_cap_usage"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "campaign_cap_actions_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "campaign_cap_actions_publisher_cap_id_fkey"
            columns: ["publisher_cap_id"]
            isOneToOne: false
            referencedRelation: "campaign_publisher_caps"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "campaign_cap_actions_publisher_cap_usage_id_fkey"
            columns: ["publisher_cap_usage_id"]
            isOneToOne: false
            referencedRelation: "campaign_publisher_cap_usage"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "campaign_cap_actions_publisher_id_fkey"
            columns: ["publisher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      campaign_cap_events: {
        Row: {
          campaign_id: string
          conversion_id: string | null
          created_at: string
          currency: string
          event_ref: string
          event_type: string
          event_value: number
          id: string
          metadata: NonNullable<Json>
          occurred_at: string
          publisher_id: string | null
          reference_id: string | null
          source: string
          tracking_link_id: string | null
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          conversion_id?: string | null
          created_at?: string
          currency?: string
          event_ref: string
          event_type: string
          event_value?: number
          id?: string
          metadata?: NonNullable<Json>
          occurred_at?: string
          publisher_id?: string | null
          reference_id?: string | null
          source?: string
          tracking_link_id?: string | null
        }
        Update: {
          campaign_id?: string
          conversion_id?: string | null
          created_at?: string
          currency?: string
          event_ref?: string
          event_type?: string
          event_value?: number
          id?: string
          metadata?: NonNullable<Json>
          occurred_at?: string
          publisher_id?: string | null
          reference_id?: string | null
          source?: string
          tracking_link_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "campaign_cap_events_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "campaign_cap_events_conversion_id_fkey"
            columns: ["conversion_id"]
            isOneToOne: false
            referencedRelation: "conversions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "campaign_cap_events_publisher_id_fkey"
            columns: ["publisher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "campaign_cap_events_tracking_link_id_fkey"
            columns: ["tracking_link_id"]
            isOneToOne: false
            referencedRelation: "tracking_links"
            referencedColumns: ["id"]
          },
        ]
      }
      campaign_cap_usage: {
        Row: {
          approved_conversion_count: number
          campaign_id: string
          click_cap: number | null
          click_count: number
          conversion_cap: number | null
          conversion_count: number
          created_at: string
          currency: string
          id: string
          lead_count: number
          metadata: NonNullable<Json>
          payout_amount: number
          payout_cap: number | null
          period_end: string | null
          period_start: string
          period_type: string
          rejected_conversion_count: number
          revenue_amount: number
          updated_at: string
          usage_ref: string
        }
        ComputedFields: never
        Insert: {
          approved_conversion_count?: number
          campaign_id: string
          click_cap?: number | null
          click_count?: number
          conversion_cap?: number | null
          conversion_count?: number
          created_at?: string
          currency?: string
          id?: string
          lead_count?: number
          metadata?: NonNullable<Json>
          payout_amount?: number
          payout_cap?: number | null
          period_end?: string | null
          period_start: string
          period_type: string
          rejected_conversion_count?: number
          revenue_amount?: number
          updated_at?: string
          usage_ref: string
        }
        Update: {
          approved_conversion_count?: number
          campaign_id?: string
          click_cap?: number | null
          click_count?: number
          conversion_cap?: number | null
          conversion_count?: number
          created_at?: string
          currency?: string
          id?: string
          lead_count?: number
          metadata?: NonNullable<Json>
          payout_amount?: number
          payout_cap?: number | null
          period_end?: string | null
          period_start?: string
          period_type?: string
          rejected_conversion_count?: number
          revenue_amount?: number
          updated_at?: string
          usage_ref?: string
        }
        Relationships: [
          {
            foreignKeyName: "campaign_cap_usage_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      campaign_conversion_events: {
        Row: {
          attribution_window_hours: number
          campaign_id: string
          created_at: string
          created_by: string | null
          currency: string
          description: string | null
          duplicate_window_hours: number
          event_key: string
          event_name: string
          event_ref: string
          event_type: string | null
          id: string
          is_billable: boolean
          is_primary: boolean
          metadata: NonNullable<Json>
          payout: number | null
          requires_approval: boolean
          revenue: number | null
          sort_order: number
          status: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          attribution_window_hours?: number
          campaign_id: string
          created_at?: string
          created_by?: string | null
          currency?: string
          description?: string | null
          duplicate_window_hours?: number
          event_key: string
          event_name: string
          event_ref: string
          event_type?: string | null
          id?: string
          is_billable?: boolean
          is_primary?: boolean
          metadata?: NonNullable<Json>
          payout?: number | null
          requires_approval?: boolean
          revenue?: number | null
          sort_order?: number
          status?: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          attribution_window_hours?: number
          campaign_id?: string
          created_at?: string
          created_by?: string | null
          currency?: string
          description?: string | null
          duplicate_window_hours?: number
          event_key?: string
          event_name?: string
          event_ref?: string
          event_type?: string | null
          id?: string
          is_billable?: boolean
          is_primary?: boolean
          metadata?: NonNullable<Json>
          payout?: number | null
          requires_approval?: boolean
          revenue?: number | null
          sort_order?: number
          status?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "campaign_conversion_events_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "campaign_conversion_events_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "campaign_conversion_events_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      campaign_landing_pages: {
        Row: {
          campaign_id: string
          created_at: string
          id: string
          is_default: boolean
          landing_page_ref: string
          metadata: NonNullable<Json>
          name: string
          slug: string | null
          sort_order: number
          status: string
          tracking_parameters: NonNullable<Json>
          updated_at: string
          url: string
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          created_at?: string
          id?: string
          is_default?: boolean
          landing_page_ref: string
          metadata?: NonNullable<Json>
          name: string
          slug?: string | null
          sort_order?: number
          status?: string
          tracking_parameters?: NonNullable<Json>
          updated_at?: string
          url: string
        }
        Update: {
          campaign_id?: string
          created_at?: string
          id?: string
          is_default?: boolean
          landing_page_ref?: string
          metadata?: NonNullable<Json>
          name?: string
          slug?: string | null
          sort_order?: number
          status?: string
          tracking_parameters?: NonNullable<Json>
          updated_at?: string
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "campaign_landing_pages_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      campaign_publisher_cap_override_history: {
        Row: {
          campaign_id: string
          change_source: string
          change_type: string
          changed_at: string
          changed_by: string | null
          created_at: string
          history_ref: string
          id: string
          metadata: NonNullable<Json>
          new_click_cap: number | null
          new_conversion_cap: number | null
          new_lead_cap: number | null
          new_payout_cap: number | null
          new_revenue_cap: number | null
          new_status: string | null
          override_id: string
          previous_click_cap: number | null
          previous_conversion_cap: number | null
          previous_lead_cap: number | null
          previous_payout_cap: number | null
          previous_revenue_cap: number | null
          previous_status: string | null
          publisher_id: string
          reason: string | null
          request_id: string | null
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          change_source?: string
          change_type: string
          changed_at?: string
          changed_by?: string | null
          created_at?: string
          history_ref: string
          id?: string
          metadata?: NonNullable<Json>
          new_click_cap?: number | null
          new_conversion_cap?: number | null
          new_lead_cap?: number | null
          new_payout_cap?: number | null
          new_revenue_cap?: number | null
          new_status?: string | null
          override_id: string
          previous_click_cap?: number | null
          previous_conversion_cap?: number | null
          previous_lead_cap?: number | null
          previous_payout_cap?: number | null
          previous_revenue_cap?: number | null
          previous_status?: string | null
          publisher_id: string
          reason?: string | null
          request_id?: string | null
        }
        Update: {
          campaign_id?: string
          change_source?: string
          change_type?: string
          changed_at?: string
          changed_by?: string | null
          created_at?: string
          history_ref?: string
          id?: string
          metadata?: NonNullable<Json>
          new_click_cap?: number | null
          new_conversion_cap?: number | null
          new_lead_cap?: number | null
          new_payout_cap?: number | null
          new_revenue_cap?: number | null
          new_status?: string | null
          override_id?: string
          previous_click_cap?: number | null
          previous_conversion_cap?: number | null
          previous_lead_cap?: number | null
          previous_payout_cap?: number | null
          previous_revenue_cap?: number | null
          previous_status?: string | null
          publisher_id?: string
          reason?: string | null
          request_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "campaign_publisher_cap_override_history_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "campaign_publisher_cap_override_history_changed_by_fkey"
            columns: ["changed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "campaign_publisher_cap_override_history_override_id_fkey"
            columns: ["override_id"]
            isOneToOne: false
            referencedRelation: "campaign_publisher_cap_overrides"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "campaign_publisher_cap_override_history_publisher_id_fkey"
            columns: ["publisher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      campaign_publisher_cap_overrides: {
        Row: {
          campaign_id: string
          click_cap: number | null
          conversion_cap: number | null
          created_at: string
          created_by: string | null
          currency: string
          ends_at: string | null
          id: string
          lead_cap: number | null
          metadata: NonNullable<Json>
          override_reason: string
          override_ref: string
          payout_cap: number | null
          period_type: string
          publisher_id: string
          revenue_cap: number | null
          starts_at: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          click_cap?: number | null
          conversion_cap?: number | null
          created_at?: string
          created_by?: string | null
          currency?: string
          ends_at?: string | null
          id?: string
          lead_cap?: number | null
          metadata?: NonNullable<Json>
          override_reason: string
          override_ref: string
          payout_cap?: number | null
          period_type?: string
          publisher_id: string
          revenue_cap?: number | null
          starts_at?: string
          status?: string
          updated_at?: string
        }
        Update: {
          campaign_id?: string
          click_cap?: number | null
          conversion_cap?: number | null
          created_at?: string
          created_by?: string | null
          currency?: string
          ends_at?: string | null
          id?: string
          lead_cap?: number | null
          metadata?: NonNullable<Json>
          override_reason?: string
          override_ref?: string
          payout_cap?: number | null
          period_type?: string
          publisher_id?: string
          revenue_cap?: number | null
          starts_at?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "campaign_publisher_cap_overrides_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "campaign_publisher_cap_overrides_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "campaign_publisher_cap_overrides_publisher_id_fkey"
            columns: ["publisher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      campaign_publisher_cap_usage: {
        Row: {
          approved_conversion_count: number
          campaign_id: string
          cap_id: string
          click_count: number
          conversion_count: number
          created_at: string
          currency: string
          id: string
          lead_count: number
          metadata: NonNullable<Json>
          payout_amount: number
          period_end: string | null
          period_start: string
          period_type: string
          publisher_id: string
          rejected_conversion_count: number
          revenue_amount: number
          updated_at: string
          usage_ref: string
        }
        ComputedFields: never
        Insert: {
          approved_conversion_count?: number
          campaign_id: string
          cap_id: string
          click_count?: number
          conversion_count?: number
          created_at?: string
          currency?: string
          id?: string
          lead_count?: number
          metadata?: NonNullable<Json>
          payout_amount?: number
          period_end?: string | null
          period_start: string
          period_type: string
          publisher_id: string
          rejected_conversion_count?: number
          revenue_amount?: number
          updated_at?: string
          usage_ref: string
        }
        Update: {
          approved_conversion_count?: number
          campaign_id?: string
          cap_id?: string
          click_count?: number
          conversion_count?: number
          created_at?: string
          currency?: string
          id?: string
          lead_count?: number
          metadata?: NonNullable<Json>
          payout_amount?: number
          period_end?: string | null
          period_start?: string
          period_type?: string
          publisher_id?: string
          rejected_conversion_count?: number
          revenue_amount?: number
          updated_at?: string
          usage_ref?: string
        }
        Relationships: [
          {
            foreignKeyName: "campaign_publisher_cap_usage_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "campaign_publisher_cap_usage_cap_id_fkey"
            columns: ["cap_id"]
            isOneToOne: false
            referencedRelation: "campaign_publisher_caps"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "campaign_publisher_cap_usage_publisher_id_fkey"
            columns: ["publisher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      campaign_publisher_caps: {
        Row: {
          action_on_cap: string
          campaign_id: string
          cap_ref: string
          click_cap: number | null
          conversion_cap: number | null
          created_at: string
          currency: string
          ends_at: string | null
          id: string
          lead_cap: number | null
          metadata: NonNullable<Json>
          payout_cap: number | null
          period_type: string
          publisher_id: string
          revenue_cap: number | null
          starts_at: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          action_on_cap?: string
          campaign_id: string
          cap_ref: string
          click_cap?: number | null
          conversion_cap?: number | null
          created_at?: string
          currency?: string
          ends_at?: string | null
          id?: string
          lead_cap?: number | null
          metadata?: NonNullable<Json>
          payout_cap?: number | null
          period_type?: string
          publisher_id: string
          revenue_cap?: number | null
          starts_at?: string
          status?: string
          updated_at?: string
        }
        Update: {
          action_on_cap?: string
          campaign_id?: string
          cap_ref?: string
          click_cap?: number | null
          conversion_cap?: number | null
          created_at?: string
          currency?: string
          ends_at?: string | null
          id?: string
          lead_cap?: number | null
          metadata?: NonNullable<Json>
          payout_cap?: number | null
          period_type?: string
          publisher_id?: string
          revenue_cap?: number | null
          starts_at?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "campaign_publisher_caps_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "campaign_publisher_caps_publisher_id_fkey"
            columns: ["publisher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      campaign_publishers: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          campaign_id: string
          created_at: string
          daily_cap: number | null
          id: string
          monthly_cap: number | null
          note: string | null
          payout: number | null
          publisher_id: string
          rejection_reason: string | null
          requested_by: string | null
          revoked_at: string | null
          status: Database["public"]["Enums"]["campaign_publisher_status"]
          suspended_at: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          campaign_id: string
          created_at?: string
          daily_cap?: number | null
          id?: string
          monthly_cap?: number | null
          note?: string | null
          payout?: number | null
          publisher_id: string
          rejection_reason?: string | null
          requested_by?: string | null
          revoked_at?: string | null
          status?: Database["public"]["Enums"]["campaign_publisher_status"]
          suspended_at?: string | null
          updated_at?: string
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          campaign_id?: string
          created_at?: string
          daily_cap?: number | null
          id?: string
          monthly_cap?: number | null
          note?: string | null
          payout?: number | null
          publisher_id?: string
          rejection_reason?: string | null
          requested_by?: string | null
          revoked_at?: string | null
          status?: Database["public"]["Enums"]["campaign_publisher_status"]
          suspended_at?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "campaign_publishers_approved_by_fkey"
            columns: ["approved_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "campaign_publishers_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "campaign_publishers_publisher_id_fkey"
            columns: ["publisher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "campaign_publishers_requested_by_fkey"
            columns: ["requested_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      campaigns: {
        Row: {
          advertiser_id: string | null
          advertiser_parameters: NonNullable<Json>
          approved_at: string | null
          approved_by: string | null
          campaign_ref: string
          category: string | null
          created_at: string
          created_by: string | null
          crosx_parameters: NonNullable<Json>
          currency: string
          daily_cap: number | null
          description: string | null
          end_date: string | null
          expected_deduction_ratio: number | null
          geo_countries: string[]
          geo_states: string[]
          id: string
          is_featured: boolean
          is_public: boolean
          kpi: string | null
          landing_page_url: string | null
          logo_url: string | null
          monthly_cap: number | null
          name: string
          offer_number: number
          payout: number
          payout_type: Database["public"]["Enums"]["campaign_payout_type"]
          rejection_reason: string | null
          start_date: string | null
          status: Database["public"]["Enums"]["campaign_status"]
          terms_conditions: string | null
          tracking_domain: string | null
          updated_at: string
          vertical: string | null
        }
        ComputedFields: never
        Insert: {
          advertiser_id?: string | null
          advertiser_parameters?: NonNullable<Json>
          approved_at?: string | null
          approved_by?: string | null
          campaign_ref: string
          category?: string | null
          created_at?: string
          created_by?: string | null
          crosx_parameters?: NonNullable<Json>
          currency?: string
          daily_cap?: number | null
          description?: string | null
          end_date?: string | null
          expected_deduction_ratio?: number | null
          geo_countries?: string[]
          geo_states?: string[]
          id?: string
          is_featured?: boolean
          is_public?: boolean
          kpi?: string | null
          landing_page_url?: string | null
          logo_url?: string | null
          monthly_cap?: number | null
          name: string
          offer_number?: number
          payout?: number
          payout_type?: Database["public"]["Enums"]["campaign_payout_type"]
          rejection_reason?: string | null
          start_date?: string | null
          status?: Database["public"]["Enums"]["campaign_status"]
          terms_conditions?: string | null
          tracking_domain?: string | null
          updated_at?: string
          vertical?: string | null
        }
        Update: {
          advertiser_id?: string | null
          advertiser_parameters?: NonNullable<Json>
          approved_at?: string | null
          approved_by?: string | null
          campaign_ref?: string
          category?: string | null
          created_at?: string
          created_by?: string | null
          crosx_parameters?: NonNullable<Json>
          currency?: string
          daily_cap?: number | null
          description?: string | null
          end_date?: string | null
          expected_deduction_ratio?: number | null
          geo_countries?: string[]
          geo_states?: string[]
          id?: string
          is_featured?: boolean
          is_public?: boolean
          kpi?: string | null
          landing_page_url?: string | null
          logo_url?: string | null
          monthly_cap?: number | null
          name?: string
          offer_number?: number
          payout?: number
          payout_type?: Database["public"]["Enums"]["campaign_payout_type"]
          rejection_reason?: string | null
          start_date?: string | null
          status?: Database["public"]["Enums"]["campaign_status"]
          terms_conditions?: string | null
          tracking_domain?: string | null
          updated_at?: string
          vertical?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "campaigns_advertiser_id_fkey"
            columns: ["advertiser_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "campaigns_approved_by_fkey"
            columns: ["approved_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "campaigns_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      clicks: {
        Row: {
          browser: string | null
          browser_version: string | null
          campaign_id: string
          city: string | null
          click_id: string
          clicked_at: string
          country_code: string | null
          country_name: string | null
          created_at: string
          destination_url: string | null
          device_brand: string | null
          device_model: string | null
          device_type: string | null
          fraud_score: number | null
          id: string
          ip_address: unknown
          is_bot: boolean
          is_unique: boolean
          os: string | null
          os_version: string | null
          publisher_id: string
          referer: string | null
          region: string | null
          status: Database["public"]["Enums"]["click_status"]
          sub1: string | null
          sub10: string | null
          sub2: string | null
          sub3: string | null
          sub4: string | null
          sub5: string | null
          sub6: string | null
          sub7: string | null
          sub8: string | null
          sub9: string | null
          tracking_link_id: string
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          browser?: string | null
          browser_version?: string | null
          campaign_id: string
          city?: string | null
          click_id: string
          clicked_at?: string
          country_code?: string | null
          country_name?: string | null
          created_at?: string
          destination_url?: string | null
          device_brand?: string | null
          device_model?: string | null
          device_type?: string | null
          fraud_score?: number | null
          id?: string
          ip_address?: unknown
          is_bot?: boolean
          is_unique?: boolean
          os?: string | null
          os_version?: string | null
          publisher_id: string
          referer?: string | null
          region?: string | null
          status?: Database["public"]["Enums"]["click_status"]
          sub1?: string | null
          sub10?: string | null
          sub2?: string | null
          sub3?: string | null
          sub4?: string | null
          sub5?: string | null
          sub6?: string | null
          sub7?: string | null
          sub8?: string | null
          sub9?: string | null
          tracking_link_id: string
          user_agent?: string | null
        }
        Update: {
          browser?: string | null
          browser_version?: string | null
          campaign_id?: string
          city?: string | null
          click_id?: string
          clicked_at?: string
          country_code?: string | null
          country_name?: string | null
          created_at?: string
          destination_url?: string | null
          device_brand?: string | null
          device_model?: string | null
          device_type?: string | null
          fraud_score?: number | null
          id?: string
          ip_address?: unknown
          is_bot?: boolean
          is_unique?: boolean
          os?: string | null
          os_version?: string | null
          publisher_id?: string
          referer?: string | null
          region?: string | null
          status?: Database["public"]["Enums"]["click_status"]
          sub1?: string | null
          sub10?: string | null
          sub2?: string | null
          sub3?: string | null
          sub4?: string | null
          sub5?: string | null
          sub6?: string | null
          sub7?: string | null
          sub8?: string | null
          sub9?: string | null
          tracking_link_id?: string
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "clicks_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "clicks_publisher_id_fkey"
            columns: ["publisher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "clicks_tracking_link_id_fkey"
            columns: ["tracking_link_id"]
            isOneToOne: false
            referencedRelation: "tracking_links"
            referencedColumns: ["id"]
          },
        ]
      }
      conversion_adjustment_history: {
        Row: {
          adjustment_id: string
          campaign_id: string
          change_source: string
          change_type: string
          changed_at: string
          changed_by: string | null
          conversion_id: string
          created_at: string
          currency: string
          history_ref: string
          id: string
          ip_address: unknown
          metadata: NonNullable<Json>
          new_amount: number | null
          new_payout: number | null
          new_revenue: number | null
          new_status: string | null
          notes: string | null
          previous_amount: number | null
          previous_payout: number | null
          previous_revenue: number | null
          previous_status: string | null
          publisher_id: string | null
          reason: string | null
          request_id: string | null
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          adjustment_id: string
          campaign_id: string
          change_source?: string
          change_type: string
          changed_at?: string
          changed_by?: string | null
          conversion_id: string
          created_at?: string
          currency?: string
          history_ref: string
          id?: string
          ip_address?: unknown
          metadata?: NonNullable<Json>
          new_amount?: number | null
          new_payout?: number | null
          new_revenue?: number | null
          new_status?: string | null
          notes?: string | null
          previous_amount?: number | null
          previous_payout?: number | null
          previous_revenue?: number | null
          previous_status?: string | null
          publisher_id?: string | null
          reason?: string | null
          request_id?: string | null
          user_agent?: string | null
        }
        Update: {
          adjustment_id?: string
          campaign_id?: string
          change_source?: string
          change_type?: string
          changed_at?: string
          changed_by?: string | null
          conversion_id?: string
          created_at?: string
          currency?: string
          history_ref?: string
          id?: string
          ip_address?: unknown
          metadata?: NonNullable<Json>
          new_amount?: number | null
          new_payout?: number | null
          new_revenue?: number | null
          new_status?: string | null
          notes?: string | null
          previous_amount?: number | null
          previous_payout?: number | null
          previous_revenue?: number | null
          previous_status?: string | null
          publisher_id?: string | null
          reason?: string | null
          request_id?: string | null
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "conversion_adjustment_history_adjustment_id_fkey"
            columns: ["adjustment_id"]
            isOneToOne: false
            referencedRelation: "conversion_adjustments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversion_adjustment_history_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversion_adjustment_history_changed_by_fkey"
            columns: ["changed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversion_adjustment_history_conversion_id_fkey"
            columns: ["conversion_id"]
            isOneToOne: false
            referencedRelation: "conversions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversion_adjustment_history_publisher_id_fkey"
            columns: ["publisher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      conversion_adjustments: {
        Row: {
          adjusted_payout: number | null
          adjusted_revenue: number | null
          adjustment_ref: string
          adjustment_status: string
          adjustment_type: string
          amount: number
          applied_at: string | null
          applied_by: string | null
          approved_at: string | null
          approved_by: string | null
          campaign_id: string
          conversion_id: string
          created_at: string
          currency: string
          id: string
          metadata: NonNullable<Json>
          notes: string | null
          previous_payout: number | null
          previous_revenue: number | null
          publisher_id: string | null
          reason: string
          reference_id: string | null
          reference_type: string | null
          rejected_at: string | null
          rejection_reason: string | null
          requested_at: string
          requested_by: string | null
          source: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          adjusted_payout?: number | null
          adjusted_revenue?: number | null
          adjustment_ref: string
          adjustment_status?: string
          adjustment_type: string
          amount: number
          applied_at?: string | null
          applied_by?: string | null
          approved_at?: string | null
          approved_by?: string | null
          campaign_id: string
          conversion_id: string
          created_at?: string
          currency?: string
          id?: string
          metadata?: NonNullable<Json>
          notes?: string | null
          previous_payout?: number | null
          previous_revenue?: number | null
          publisher_id?: string | null
          reason: string
          reference_id?: string | null
          reference_type?: string | null
          rejected_at?: string | null
          rejection_reason?: string | null
          requested_at?: string
          requested_by?: string | null
          source?: string
          updated_at?: string
        }
        Update: {
          adjusted_payout?: number | null
          adjusted_revenue?: number | null
          adjustment_ref?: string
          adjustment_status?: string
          adjustment_type?: string
          amount?: number
          applied_at?: string | null
          applied_by?: string | null
          approved_at?: string | null
          approved_by?: string | null
          campaign_id?: string
          conversion_id?: string
          created_at?: string
          currency?: string
          id?: string
          metadata?: NonNullable<Json>
          notes?: string | null
          previous_payout?: number | null
          previous_revenue?: number | null
          publisher_id?: string | null
          reason?: string
          reference_id?: string | null
          reference_type?: string | null
          rejected_at?: string | null
          rejection_reason?: string | null
          requested_at?: string
          requested_by?: string | null
          source?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "conversion_adjustments_applied_by_fkey"
            columns: ["applied_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversion_adjustments_approved_by_fkey"
            columns: ["approved_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversion_adjustments_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversion_adjustments_conversion_id_fkey"
            columns: ["conversion_id"]
            isOneToOne: false
            referencedRelation: "conversions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversion_adjustments_publisher_id_fkey"
            columns: ["publisher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversion_adjustments_requested_by_fkey"
            columns: ["requested_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      conversion_attributions: {
        Row: {
          attributed_at: string
          attributed_payout: number
          attributed_revenue: number
          attribution_ref: string
          attribution_status: string
          attribution_type: string
          attribution_weight: number
          attribution_window_hours: number | null
          campaign_id: string
          click_at: string | null
          click_id: string | null
          click_record_id: string | null
          conversion_id: string
          converted_at: string | null
          created_at: string
          currency: string
          id: string
          is_primary: boolean
          metadata: NonNullable<Json>
          publisher_id: string | null
          tracking_link_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attributed_at?: string
          attributed_payout?: number
          attributed_revenue?: number
          attribution_ref: string
          attribution_status?: string
          attribution_type?: string
          attribution_weight?: number
          attribution_window_hours?: number | null
          campaign_id: string
          click_at?: string | null
          click_id?: string | null
          click_record_id?: string | null
          conversion_id: string
          converted_at?: string | null
          created_at?: string
          currency?: string
          id?: string
          is_primary?: boolean
          metadata?: NonNullable<Json>
          publisher_id?: string | null
          tracking_link_id?: string | null
          updated_at?: string
        }
        Update: {
          attributed_at?: string
          attributed_payout?: number
          attributed_revenue?: number
          attribution_ref?: string
          attribution_status?: string
          attribution_type?: string
          attribution_weight?: number
          attribution_window_hours?: number | null
          campaign_id?: string
          click_at?: string | null
          click_id?: string | null
          click_record_id?: string | null
          conversion_id?: string
          converted_at?: string | null
          created_at?: string
          currency?: string
          id?: string
          is_primary?: boolean
          metadata?: NonNullable<Json>
          publisher_id?: string | null
          tracking_link_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "conversion_attributions_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversion_attributions_click_record_id_fkey"
            columns: ["click_record_id"]
            isOneToOne: false
            referencedRelation: "clicks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversion_attributions_conversion_id_fkey"
            columns: ["conversion_id"]
            isOneToOne: false
            referencedRelation: "conversions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversion_attributions_publisher_id_fkey"
            columns: ["publisher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversion_attributions_tracking_link_id_fkey"
            columns: ["tracking_link_id"]
            isOneToOne: false
            referencedRelation: "tracking_links"
            referencedColumns: ["id"]
          },
        ]
      }
      conversion_dispute_actions: {
        Row: {
          action_ref: string
          action_source: string
          action_status: string
          action_type: string
          campaign_id: string
          completed_at: string | null
          conversion_id: string
          created_at: string
          dispute_id: string
          error_code: string | null
          error_message: string | null
          executed_at: string
          id: string
          ip_address: unknown
          metadata: NonNullable<Json>
          new_dispute_status: string | null
          notes: string | null
          performed_by: string | null
          previous_dispute_status: string | null
          publisher_id: string | null
          reason: string | null
          request_id: string | null
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          action_ref: string
          action_source?: string
          action_status?: string
          action_type: string
          campaign_id: string
          completed_at?: string | null
          conversion_id: string
          created_at?: string
          dispute_id: string
          error_code?: string | null
          error_message?: string | null
          executed_at?: string
          id?: string
          ip_address?: unknown
          metadata?: NonNullable<Json>
          new_dispute_status?: string | null
          notes?: string | null
          performed_by?: string | null
          previous_dispute_status?: string | null
          publisher_id?: string | null
          reason?: string | null
          request_id?: string | null
          user_agent?: string | null
        }
        Update: {
          action_ref?: string
          action_source?: string
          action_status?: string
          action_type?: string
          campaign_id?: string
          completed_at?: string | null
          conversion_id?: string
          created_at?: string
          dispute_id?: string
          error_code?: string | null
          error_message?: string | null
          executed_at?: string
          id?: string
          ip_address?: unknown
          metadata?: NonNullable<Json>
          new_dispute_status?: string | null
          notes?: string | null
          performed_by?: string | null
          previous_dispute_status?: string | null
          publisher_id?: string | null
          reason?: string | null
          request_id?: string | null
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "conversion_dispute_actions_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversion_dispute_actions_conversion_id_fkey"
            columns: ["conversion_id"]
            isOneToOne: false
            referencedRelation: "conversions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversion_dispute_actions_dispute_id_fkey"
            columns: ["dispute_id"]
            isOneToOne: false
            referencedRelation: "conversion_disputes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversion_dispute_actions_performed_by_fkey"
            columns: ["performed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversion_dispute_actions_publisher_id_fkey"
            columns: ["publisher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      conversion_dispute_attachments: {
        Row: {
          attachment_ref: string
          attachment_type: string
          campaign_id: string
          conversion_id: string
          created_at: string
          description: string | null
          dispute_id: string
          file_hash: string | null
          file_name: string
          file_size_bytes: number | null
          id: string
          message_id: string | null
          metadata: NonNullable<Json>
          mime_type: string | null
          storage_bucket: string
          storage_path: string
          uploaded_by: string | null
        }
        ComputedFields: never
        Insert: {
          attachment_ref: string
          attachment_type?: string
          campaign_id: string
          conversion_id: string
          created_at?: string
          description?: string | null
          dispute_id: string
          file_hash?: string | null
          file_name: string
          file_size_bytes?: number | null
          id?: string
          message_id?: string | null
          metadata?: NonNullable<Json>
          mime_type?: string | null
          storage_bucket?: string
          storage_path: string
          uploaded_by?: string | null
        }
        Update: {
          attachment_ref?: string
          attachment_type?: string
          campaign_id?: string
          conversion_id?: string
          created_at?: string
          description?: string | null
          dispute_id?: string
          file_hash?: string | null
          file_name?: string
          file_size_bytes?: number | null
          id?: string
          message_id?: string | null
          metadata?: NonNullable<Json>
          mime_type?: string | null
          storage_bucket?: string
          storage_path?: string
          uploaded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "conversion_dispute_attachments_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversion_dispute_attachments_conversion_id_fkey"
            columns: ["conversion_id"]
            isOneToOne: false
            referencedRelation: "conversions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversion_dispute_attachments_dispute_id_fkey"
            columns: ["dispute_id"]
            isOneToOne: false
            referencedRelation: "conversion_disputes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversion_dispute_attachments_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "conversion_dispute_messages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversion_dispute_attachments_uploaded_by_fkey"
            columns: ["uploaded_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      conversion_dispute_history: {
        Row: {
          campaign_id: string
          change_source: string
          change_type: string
          changed_at: string
          changed_by: string | null
          conversion_id: string
          created_at: string
          dispute_id: string
          history_ref: string
          id: string
          ip_address: unknown
          metadata: NonNullable<Json>
          new_assignee: string | null
          new_priority: string | null
          new_status: string | null
          notes: string | null
          previous_assignee: string | null
          previous_priority: string | null
          previous_status: string | null
          publisher_id: string | null
          reason: string | null
          request_id: string | null
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          change_source?: string
          change_type: string
          changed_at?: string
          changed_by?: string | null
          conversion_id: string
          created_at?: string
          dispute_id: string
          history_ref: string
          id?: string
          ip_address?: unknown
          metadata?: NonNullable<Json>
          new_assignee?: string | null
          new_priority?: string | null
          new_status?: string | null
          notes?: string | null
          previous_assignee?: string | null
          previous_priority?: string | null
          previous_status?: string | null
          publisher_id?: string | null
          reason?: string | null
          request_id?: string | null
          user_agent?: string | null
        }
        Update: {
          campaign_id?: string
          change_source?: string
          change_type?: string
          changed_at?: string
          changed_by?: string | null
          conversion_id?: string
          created_at?: string
          dispute_id?: string
          history_ref?: string
          id?: string
          ip_address?: unknown
          metadata?: NonNullable<Json>
          new_assignee?: string | null
          new_priority?: string | null
          new_status?: string | null
          notes?: string | null
          previous_assignee?: string | null
          previous_priority?: string | null
          previous_status?: string | null
          publisher_id?: string | null
          reason?: string | null
          request_id?: string | null
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "conversion_dispute_history_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversion_dispute_history_changed_by_fkey"
            columns: ["changed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversion_dispute_history_conversion_id_fkey"
            columns: ["conversion_id"]
            isOneToOne: false
            referencedRelation: "conversions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversion_dispute_history_dispute_id_fkey"
            columns: ["dispute_id"]
            isOneToOne: false
            referencedRelation: "conversion_disputes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversion_dispute_history_new_assignee_fkey"
            columns: ["new_assignee"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversion_dispute_history_previous_assignee_fkey"
            columns: ["previous_assignee"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversion_dispute_history_publisher_id_fkey"
            columns: ["publisher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      conversion_dispute_messages: {
        Row: {
          attachments: NonNullable<Json>
          campaign_id: string
          conversion_id: string
          created_at: string
          dispute_id: string
          id: string
          is_internal: boolean
          message: string
          message_ref: string
          message_type: string
          metadata: NonNullable<Json>
          sender_id: string | null
          sender_role: string
        }
        ComputedFields: never
        Insert: {
          attachments?: NonNullable<Json>
          campaign_id: string
          conversion_id: string
          created_at?: string
          dispute_id: string
          id?: string
          is_internal?: boolean
          message: string
          message_ref: string
          message_type?: string
          metadata?: NonNullable<Json>
          sender_id?: string | null
          sender_role: string
        }
        Update: {
          attachments?: NonNullable<Json>
          campaign_id?: string
          conversion_id?: string
          created_at?: string
          dispute_id?: string
          id?: string
          is_internal?: boolean
          message?: string
          message_ref?: string
          message_type?: string
          metadata?: NonNullable<Json>
          sender_id?: string | null
          sender_role?: string
        }
        Relationships: [
          {
            foreignKeyName: "conversion_dispute_messages_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversion_dispute_messages_conversion_id_fkey"
            columns: ["conversion_id"]
            isOneToOne: false
            referencedRelation: "conversions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversion_dispute_messages_dispute_id_fkey"
            columns: ["dispute_id"]
            isOneToOne: false
            referencedRelation: "conversion_disputes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversion_dispute_messages_sender_id_fkey"
            columns: ["sender_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      conversion_dispute_participants: {
        Row: {
          campaign_id: string
          can_message: boolean
          can_resolve: boolean
          can_upload: boolean
          can_view: boolean
          conversion_id: string
          created_at: string
          dispute_id: string
          id: string
          joined_at: string
          metadata: NonNullable<Json>
          participant_ref: string
          participant_role: string
          participation_status: string
          removed_at: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          can_message?: boolean
          can_resolve?: boolean
          can_upload?: boolean
          can_view?: boolean
          conversion_id: string
          created_at?: string
          dispute_id: string
          id?: string
          joined_at?: string
          metadata?: NonNullable<Json>
          participant_ref: string
          participant_role: string
          participation_status?: string
          removed_at?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          campaign_id?: string
          can_message?: boolean
          can_resolve?: boolean
          can_upload?: boolean
          can_view?: boolean
          conversion_id?: string
          created_at?: string
          dispute_id?: string
          id?: string
          joined_at?: string
          metadata?: NonNullable<Json>
          participant_ref?: string
          participant_role?: string
          participation_status?: string
          removed_at?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "conversion_dispute_participants_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversion_dispute_participants_conversion_id_fkey"
            columns: ["conversion_id"]
            isOneToOne: false
            referencedRelation: "conversions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversion_dispute_participants_dispute_id_fkey"
            columns: ["dispute_id"]
            isOneToOne: false
            referencedRelation: "conversion_disputes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversion_dispute_participants_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      conversion_disputes: {
        Row: {
          assigned_to: string | null
          campaign_id: string
          conversion_id: string
          created_at: string
          currency: string
          description: string | null
          dispute_ref: string
          dispute_status: string
          dispute_type: string
          disputed_amount: number | null
          evidence: NonNullable<Json>
          external_reference: string | null
          external_status: string | null
          id: string
          ip_address: unknown
          metadata: NonNullable<Json>
          priority: string
          publisher_id: string | null
          raised_by: string | null
          rejection_reason: string | null
          request_id: string | null
          requested_resolution: string | null
          resolution: string | null
          resolution_note: string | null
          resolved_at: string | null
          resolved_by: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          subject: string
          supporting_documents: NonNullable<Json>
          updated_at: string
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          assigned_to?: string | null
          campaign_id: string
          conversion_id: string
          created_at?: string
          currency?: string
          description?: string | null
          dispute_ref: string
          dispute_status?: string
          dispute_type: string
          disputed_amount?: number | null
          evidence?: NonNullable<Json>
          external_reference?: string | null
          external_status?: string | null
          id?: string
          ip_address?: unknown
          metadata?: NonNullable<Json>
          priority?: string
          publisher_id?: string | null
          raised_by?: string | null
          rejection_reason?: string | null
          request_id?: string | null
          requested_resolution?: string | null
          resolution?: string | null
          resolution_note?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          subject: string
          supporting_documents?: NonNullable<Json>
          updated_at?: string
          user_agent?: string | null
        }
        Update: {
          assigned_to?: string | null
          campaign_id?: string
          conversion_id?: string
          created_at?: string
          currency?: string
          description?: string | null
          dispute_ref?: string
          dispute_status?: string
          dispute_type?: string
          disputed_amount?: number | null
          evidence?: NonNullable<Json>
          external_reference?: string | null
          external_status?: string | null
          id?: string
          ip_address?: unknown
          metadata?: NonNullable<Json>
          priority?: string
          publisher_id?: string | null
          raised_by?: string | null
          rejection_reason?: string | null
          request_id?: string | null
          requested_resolution?: string | null
          resolution?: string | null
          resolution_note?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          subject?: string
          supporting_documents?: NonNullable<Json>
          updated_at?: string
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "conversion_disputes_assigned_to_fkey"
            columns: ["assigned_to"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversion_disputes_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversion_disputes_conversion_id_fkey"
            columns: ["conversion_id"]
            isOneToOne: false
            referencedRelation: "conversions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversion_disputes_publisher_id_fkey"
            columns: ["publisher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversion_disputes_raised_by_fkey"
            columns: ["raised_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversion_disputes_resolved_by_fkey"
            columns: ["resolved_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversion_disputes_reviewed_by_fkey"
            columns: ["reviewed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      conversion_event_ingestions: {
        Row: {
          campaign_event_id: string | null
          campaign_id: string | null
          click_id: string | null
          conversion_id: string | null
          created_at: string
          error_code: string | null
          error_message: string | null
          event_id: string
          event_name: string
          event_type: string | null
          external_conversion_id: string | null
          id: string
          ingestion_ref: string
          metadata: NonNullable<Json>
          payload: NonNullable<Json>
          processed_at: string | null
          processing_attempts: number
          publisher_id: string | null
          received_at: string
          request_headers: NonNullable<Json>
          request_ip: unknown
          source: string
          status: string
          tracking_link_id: string | null
          updated_at: string
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          campaign_event_id?: string | null
          campaign_id?: string | null
          click_id?: string | null
          conversion_id?: string | null
          created_at?: string
          error_code?: string | null
          error_message?: string | null
          event_id: string
          event_name: string
          event_type?: string | null
          external_conversion_id?: string | null
          id?: string
          ingestion_ref: string
          metadata?: NonNullable<Json>
          payload?: NonNullable<Json>
          processed_at?: string | null
          processing_attempts?: number
          publisher_id?: string | null
          received_at?: string
          request_headers?: NonNullable<Json>
          request_ip?: unknown
          source?: string
          status?: string
          tracking_link_id?: string | null
          updated_at?: string
          user_agent?: string | null
        }
        Update: {
          campaign_event_id?: string | null
          campaign_id?: string | null
          click_id?: string | null
          conversion_id?: string | null
          created_at?: string
          error_code?: string | null
          error_message?: string | null
          event_id?: string
          event_name?: string
          event_type?: string | null
          external_conversion_id?: string | null
          id?: string
          ingestion_ref?: string
          metadata?: NonNullable<Json>
          payload?: NonNullable<Json>
          processed_at?: string | null
          processing_attempts?: number
          publisher_id?: string | null
          received_at?: string
          request_headers?: NonNullable<Json>
          request_ip?: unknown
          source?: string
          status?: string
          tracking_link_id?: string | null
          updated_at?: string
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "conversion_event_ingestions_campaign_event_id_fkey"
            columns: ["campaign_event_id"]
            isOneToOne: false
            referencedRelation: "campaign_conversion_events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversion_event_ingestions_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversion_event_ingestions_conversion_id_fkey"
            columns: ["conversion_id"]
            isOneToOne: false
            referencedRelation: "conversions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversion_event_ingestions_publisher_id_fkey"
            columns: ["publisher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversion_event_ingestions_tracking_link_id_fkey"
            columns: ["tracking_link_id"]
            isOneToOne: false
            referencedRelation: "tracking_links"
            referencedColumns: ["id"]
          },
        ]
      }
      conversion_fraud_review_actions: {
        Row: {
          action_reason: string | null
          action_ref: string
          action_source: string
          action_type: string
          campaign_id: string
          conversion_id: string
          created_at: string
          id: string
          ip_address: unknown
          metadata: NonNullable<Json>
          new_fraud_level: string | null
          new_review_status: string | null
          notes: string | null
          performed_by: string | null
          previous_fraud_level: string | null
          previous_review_status: string | null
          publisher_id: string | null
          request_id: string | null
          review_id: string
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          action_reason?: string | null
          action_ref: string
          action_source?: string
          action_type: string
          campaign_id: string
          conversion_id: string
          created_at?: string
          id?: string
          ip_address?: unknown
          metadata?: NonNullable<Json>
          new_fraud_level?: string | null
          new_review_status?: string | null
          notes?: string | null
          performed_by?: string | null
          previous_fraud_level?: string | null
          previous_review_status?: string | null
          publisher_id?: string | null
          request_id?: string | null
          review_id: string
          user_agent?: string | null
        }
        Update: {
          action_reason?: string | null
          action_ref?: string
          action_source?: string
          action_type?: string
          campaign_id?: string
          conversion_id?: string
          created_at?: string
          id?: string
          ip_address?: unknown
          metadata?: NonNullable<Json>
          new_fraud_level?: string | null
          new_review_status?: string | null
          notes?: string | null
          performed_by?: string | null
          previous_fraud_level?: string | null
          previous_review_status?: string | null
          publisher_id?: string | null
          request_id?: string | null
          review_id?: string
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "conversion_fraud_review_actions_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversion_fraud_review_actions_conversion_id_fkey"
            columns: ["conversion_id"]
            isOneToOne: false
            referencedRelation: "conversions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversion_fraud_review_actions_performed_by_fkey"
            columns: ["performed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversion_fraud_review_actions_publisher_id_fkey"
            columns: ["publisher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversion_fraud_review_actions_review_id_fkey"
            columns: ["review_id"]
            isOneToOne: false
            referencedRelation: "conversion_fraud_reviews"
            referencedColumns: ["id"]
          },
        ]
      }
      conversion_fraud_reviews: {
        Row: {
          action_at: string | null
          action_taken: string | null
          campaign_id: string
          click_record_id: string | null
          conversion_id: string
          created_at: string
          evidence: NonNullable<Json>
          fraud_level: string
          fraud_score: number | null
          id: string
          metadata: NonNullable<Json>
          publisher_id: string | null
          resolution: string | null
          review_reason: string | null
          review_ref: string
          review_status: string
          reviewed_at: string | null
          reviewed_by: string | null
          reviewer_note: string | null
          risk_signals: NonNullable<Json>
          trigger_reason: string | null
          trigger_type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          action_at?: string | null
          action_taken?: string | null
          campaign_id: string
          click_record_id?: string | null
          conversion_id: string
          created_at?: string
          evidence?: NonNullable<Json>
          fraud_level?: string
          fraud_score?: number | null
          id?: string
          metadata?: NonNullable<Json>
          publisher_id?: string | null
          resolution?: string | null
          review_reason?: string | null
          review_ref: string
          review_status?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          reviewer_note?: string | null
          risk_signals?: NonNullable<Json>
          trigger_reason?: string | null
          trigger_type?: string
          updated_at?: string
        }
        Update: {
          action_at?: string | null
          action_taken?: string | null
          campaign_id?: string
          click_record_id?: string | null
          conversion_id?: string
          created_at?: string
          evidence?: NonNullable<Json>
          fraud_level?: string
          fraud_score?: number | null
          id?: string
          metadata?: NonNullable<Json>
          publisher_id?: string | null
          resolution?: string | null
          review_reason?: string | null
          review_ref?: string
          review_status?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          reviewer_note?: string | null
          risk_signals?: NonNullable<Json>
          trigger_reason?: string | null
          trigger_type?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "conversion_fraud_reviews_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversion_fraud_reviews_click_record_id_fkey"
            columns: ["click_record_id"]
            isOneToOne: false
            referencedRelation: "clicks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversion_fraud_reviews_conversion_id_fkey"
            columns: ["conversion_id"]
            isOneToOne: false
            referencedRelation: "conversions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversion_fraud_reviews_publisher_id_fkey"
            columns: ["publisher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversion_fraud_reviews_reviewed_by_fkey"
            columns: ["reviewed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      conversion_fraud_rule_actions: {
        Row: {
          action_ref: string
          action_status: string
          action_type: string
          campaign_id: string
          completed_at: string | null
          conversion_id: string
          created_at: string
          error_code: string | null
          error_message: string | null
          evaluation_id: string | null
          executed_at: string | null
          execution_attempts: number
          id: string
          metadata: NonNullable<Json>
          notes: string | null
          previous_conversion_status:
            | Database["public"]["Enums"]["conversion_status"]
            | null
          publisher_id: string | null
          reason: string | null
          resulting_conversion_status:
            | Database["public"]["Enums"]["conversion_status"]
            | null
          rule_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          action_ref: string
          action_status?: string
          action_type: string
          campaign_id: string
          completed_at?: string | null
          conversion_id: string
          created_at?: string
          error_code?: string | null
          error_message?: string | null
          evaluation_id?: string | null
          executed_at?: string | null
          execution_attempts?: number
          id?: string
          metadata?: NonNullable<Json>
          notes?: string | null
          previous_conversion_status?:
            | Database["public"]["Enums"]["conversion_status"]
            | null
          publisher_id?: string | null
          reason?: string | null
          resulting_conversion_status?:
            | Database["public"]["Enums"]["conversion_status"]
            | null
          rule_id: string
          updated_at?: string
        }
        Update: {
          action_ref?: string
          action_status?: string
          action_type?: string
          campaign_id?: string
          completed_at?: string | null
          conversion_id?: string
          created_at?: string
          error_code?: string | null
          error_message?: string | null
          evaluation_id?: string | null
          executed_at?: string | null
          execution_attempts?: number
          id?: string
          metadata?: NonNullable<Json>
          notes?: string | null
          previous_conversion_status?:
            | Database["public"]["Enums"]["conversion_status"]
            | null
          publisher_id?: string | null
          reason?: string | null
          resulting_conversion_status?:
            | Database["public"]["Enums"]["conversion_status"]
            | null
          rule_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "conversion_fraud_rule_actions_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversion_fraud_rule_actions_conversion_id_fkey"
            columns: ["conversion_id"]
            isOneToOne: false
            referencedRelation: "conversions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversion_fraud_rule_actions_evaluation_id_fkey"
            columns: ["evaluation_id"]
            isOneToOne: false
            referencedRelation: "conversion_fraud_rule_evaluations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversion_fraud_rule_actions_publisher_id_fkey"
            columns: ["publisher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversion_fraud_rule_actions_rule_id_fkey"
            columns: ["rule_id"]
            isOneToOne: false
            referencedRelation: "conversion_fraud_rules"
            referencedColumns: ["id"]
          },
        ]
      }
      conversion_fraud_rule_evaluations: {
        Row: {
          action_taken: string | null
          campaign_id: string
          conversion_id: string
          created_at: string
          error_code: string | null
          error_message: string | null
          evaluated_at: string
          evaluated_conditions: NonNullable<Json>
          evaluation_context: NonNullable<Json>
          evaluation_ref: string
          evaluation_status: string
          fraud_score: number | null
          id: string
          matched_conditions: NonNullable<Json>
          metadata: NonNullable<Json>
          processing_time_ms: number | null
          publisher_id: string | null
          result: string
          rule_id: string
          severity: string | null
        }
        ComputedFields: never
        Insert: {
          action_taken?: string | null
          campaign_id: string
          conversion_id: string
          created_at?: string
          error_code?: string | null
          error_message?: string | null
          evaluated_at?: string
          evaluated_conditions?: NonNullable<Json>
          evaluation_context?: NonNullable<Json>
          evaluation_ref: string
          evaluation_status?: string
          fraud_score?: number | null
          id?: string
          matched_conditions?: NonNullable<Json>
          metadata?: NonNullable<Json>
          processing_time_ms?: number | null
          publisher_id?: string | null
          result?: string
          rule_id: string
          severity?: string | null
        }
        Update: {
          action_taken?: string | null
          campaign_id?: string
          conversion_id?: string
          created_at?: string
          error_code?: string | null
          error_message?: string | null
          evaluated_at?: string
          evaluated_conditions?: NonNullable<Json>
          evaluation_context?: NonNullable<Json>
          evaluation_ref?: string
          evaluation_status?: string
          fraud_score?: number | null
          id?: string
          matched_conditions?: NonNullable<Json>
          metadata?: NonNullable<Json>
          processing_time_ms?: number | null
          publisher_id?: string | null
          result?: string
          rule_id?: string
          severity?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "conversion_fraud_rule_evaluations_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversion_fraud_rule_evaluations_conversion_id_fkey"
            columns: ["conversion_id"]
            isOneToOne: false
            referencedRelation: "conversions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversion_fraud_rule_evaluations_publisher_id_fkey"
            columns: ["publisher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversion_fraud_rule_evaluations_rule_id_fkey"
            columns: ["rule_id"]
            isOneToOne: false
            referencedRelation: "conversion_fraud_rules"
            referencedColumns: ["id"]
          },
        ]
      }
      conversion_fraud_rules: {
        Row: {
          action_type: string
          auto_block: boolean
          auto_reject: boolean
          auto_review: boolean
          campaign_id: string | null
          condition_operator: string
          conditions: NonNullable<Json>
          created_at: string
          created_by: string | null
          description: string | null
          evaluation_window_seconds: number | null
          id: string
          last_evaluated_at: string | null
          last_triggered_at: string | null
          metadata: NonNullable<Json>
          name: string
          priority: number
          publisher_id: string | null
          rule_ref: string
          rule_type: string
          severity: string
          status: string
          threshold_unit: string | null
          threshold_value: number | null
          trigger_count: number
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          action_type?: string
          auto_block?: boolean
          auto_reject?: boolean
          auto_review?: boolean
          campaign_id?: string | null
          condition_operator?: string
          conditions?: NonNullable<Json>
          created_at?: string
          created_by?: string | null
          description?: string | null
          evaluation_window_seconds?: number | null
          id?: string
          last_evaluated_at?: string | null
          last_triggered_at?: string | null
          metadata?: NonNullable<Json>
          name: string
          priority?: number
          publisher_id?: string | null
          rule_ref: string
          rule_type: string
          severity?: string
          status?: string
          threshold_unit?: string | null
          threshold_value?: number | null
          trigger_count?: number
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          action_type?: string
          auto_block?: boolean
          auto_reject?: boolean
          auto_review?: boolean
          campaign_id?: string | null
          condition_operator?: string
          conditions?: NonNullable<Json>
          created_at?: string
          created_by?: string | null
          description?: string | null
          evaluation_window_seconds?: number | null
          id?: string
          last_evaluated_at?: string | null
          last_triggered_at?: string | null
          metadata?: NonNullable<Json>
          name?: string
          priority?: number
          publisher_id?: string | null
          rule_ref?: string
          rule_type?: string
          severity?: string
          status?: string
          threshold_unit?: string | null
          threshold_value?: number | null
          trigger_count?: number
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "conversion_fraud_rules_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversion_fraud_rules_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversion_fraud_rules_publisher_id_fkey"
            columns: ["publisher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversion_fraud_rules_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      conversion_reconciliation_records: {
        Row: {
          campaign_id: string
          conversion_id: string | null
          created_at: string
          currency: string
          expected_payout: number | null
          expected_revenue: number | null
          expected_status:
            | Database["public"]["Enums"]["conversion_status"]
            | null
          external_conversion_id: string | null
          external_payout: number | null
          external_revenue: number | null
          external_status: string | null
          external_transaction_id: string | null
          id: string
          ingestion_id: string | null
          matched_at: string | null
          metadata: NonNullable<Json>
          mismatch_reason: string | null
          payout_difference: number | null
          publisher_id: string | null
          reconciled_at: string | null
          reconciled_by: string | null
          reconciliation_ref: string
          reconciliation_source: string
          reconciliation_status: string
          resolution_note: string | null
          revenue_difference: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          conversion_id?: string | null
          created_at?: string
          currency?: string
          expected_payout?: number | null
          expected_revenue?: number | null
          expected_status?:
            | Database["public"]["Enums"]["conversion_status"]
            | null
          external_conversion_id?: string | null
          external_payout?: number | null
          external_revenue?: number | null
          external_status?: string | null
          external_transaction_id?: string | null
          id?: string
          ingestion_id?: string | null
          matched_at?: string | null
          metadata?: NonNullable<Json>
          mismatch_reason?: string | null
          payout_difference?: number | null
          publisher_id?: string | null
          reconciled_at?: string | null
          reconciled_by?: string | null
          reconciliation_ref: string
          reconciliation_source?: string
          reconciliation_status?: string
          resolution_note?: string | null
          revenue_difference?: number | null
          updated_at?: string
        }
        Update: {
          campaign_id?: string
          conversion_id?: string | null
          created_at?: string
          currency?: string
          expected_payout?: number | null
          expected_revenue?: number | null
          expected_status?:
            | Database["public"]["Enums"]["conversion_status"]
            | null
          external_conversion_id?: string | null
          external_payout?: number | null
          external_revenue?: number | null
          external_status?: string | null
          external_transaction_id?: string | null
          id?: string
          ingestion_id?: string | null
          matched_at?: string | null
          metadata?: NonNullable<Json>
          mismatch_reason?: string | null
          payout_difference?: number | null
          publisher_id?: string | null
          reconciled_at?: string | null
          reconciled_by?: string | null
          reconciliation_ref?: string
          reconciliation_source?: string
          reconciliation_status?: string
          resolution_note?: string | null
          revenue_difference?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "conversion_reconciliation_records_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversion_reconciliation_records_conversion_id_fkey"
            columns: ["conversion_id"]
            isOneToOne: false
            referencedRelation: "conversions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversion_reconciliation_records_ingestion_id_fkey"
            columns: ["ingestion_id"]
            isOneToOne: false
            referencedRelation: "conversion_event_ingestions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversion_reconciliation_records_publisher_id_fkey"
            columns: ["publisher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversion_reconciliation_records_reconciled_by_fkey"
            columns: ["reconciled_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      conversion_status_history: {
        Row: {
          change_source: string
          changed_at: string
          changed_by: string | null
          conversion_id: string
          conversion_ref: string | null
          created_at: string
          history_ref: string
          id: string
          ip_address: unknown
          metadata: NonNullable<Json>
          new_status: Database["public"]["Enums"]["conversion_status"]
          notes: string | null
          previous_status:
            | Database["public"]["Enums"]["conversion_status"]
            | null
          reason: string | null
          request_id: string | null
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          change_source?: string
          changed_at?: string
          changed_by?: string | null
          conversion_id: string
          conversion_ref?: string | null
          created_at?: string
          history_ref: string
          id?: string
          ip_address?: unknown
          metadata?: NonNullable<Json>
          new_status: Database["public"]["Enums"]["conversion_status"]
          notes?: string | null
          previous_status?:
            | Database["public"]["Enums"]["conversion_status"]
            | null
          reason?: string | null
          request_id?: string | null
          user_agent?: string | null
        }
        Update: {
          change_source?: string
          changed_at?: string
          changed_by?: string | null
          conversion_id?: string
          conversion_ref?: string | null
          created_at?: string
          history_ref?: string
          id?: string
          ip_address?: unknown
          metadata?: NonNullable<Json>
          new_status?: Database["public"]["Enums"]["conversion_status"]
          notes?: string | null
          previous_status?:
            | Database["public"]["Enums"]["conversion_status"]
            | null
          reason?: string | null
          request_id?: string | null
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "conversion_status_history_changed_by_fkey"
            columns: ["changed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversion_status_history_conversion_id_fkey"
            columns: ["conversion_id"]
            isOneToOne: false
            referencedRelation: "conversions"
            referencedColumns: ["id"]
          },
        ]
      }
      conversions: {
        Row: {
          advertiser_revenue: number
          approved_at: string | null
          campaign_id: string
          click_id: string
          click_record_id: string | null
          conversion_id: string
          conversion_ip: unknown
          converted_at: string
          country_code: string | null
          created_at: string
          currency: string
          event_name: string
          event_type: string | null
          external_conversion_id: string | null
          id: string
          metadata: NonNullable<Json>
          order_id: string | null
          publisher_id: string
          publisher_payout: number
          rejected_at: string | null
          rejection_reason: string | null
          revenue: number
          status: Database["public"]["Enums"]["conversion_status"]
          sub1: string | null
          sub2: string | null
          sub3: string | null
          sub4: string | null
          sub5: string | null
          tracking_link_id: string
          transaction_id: string | null
          updated_at: string
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          advertiser_revenue?: number
          approved_at?: string | null
          campaign_id: string
          click_id: string
          click_record_id?: string | null
          conversion_id: string
          conversion_ip?: unknown
          converted_at?: string
          country_code?: string | null
          created_at?: string
          currency?: string
          event_name?: string
          event_type?: string | null
          external_conversion_id?: string | null
          id?: string
          metadata?: NonNullable<Json>
          order_id?: string | null
          publisher_id: string
          publisher_payout?: number
          rejected_at?: string | null
          rejection_reason?: string | null
          revenue?: number
          status?: Database["public"]["Enums"]["conversion_status"]
          sub1?: string | null
          sub2?: string | null
          sub3?: string | null
          sub4?: string | null
          sub5?: string | null
          tracking_link_id: string
          transaction_id?: string | null
          updated_at?: string
          user_agent?: string | null
        }
        Update: {
          advertiser_revenue?: number
          approved_at?: string | null
          campaign_id?: string
          click_id?: string
          click_record_id?: string | null
          conversion_id?: string
          conversion_ip?: unknown
          converted_at?: string
          country_code?: string | null
          created_at?: string
          currency?: string
          event_name?: string
          event_type?: string | null
          external_conversion_id?: string | null
          id?: string
          metadata?: NonNullable<Json>
          order_id?: string | null
          publisher_id?: string
          publisher_payout?: number
          rejected_at?: string | null
          rejection_reason?: string | null
          revenue?: number
          status?: Database["public"]["Enums"]["conversion_status"]
          sub1?: string | null
          sub2?: string | null
          sub3?: string | null
          sub4?: string | null
          sub5?: string | null
          tracking_link_id?: string
          transaction_id?: string | null
          updated_at?: string
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "conversions_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversions_click_id_fkey"
            columns: ["click_id"]
            isOneToOne: false
            referencedRelation: "clicks"
            referencedColumns: ["click_id"]
          },
          {
            foreignKeyName: "conversions_click_record_id_fkey"
            columns: ["click_record_id"]
            isOneToOne: false
            referencedRelation: "clicks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversions_publisher_id_fkey"
            columns: ["publisher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversions_tracking_link_id_fkey"
            columns: ["tracking_link_id"]
            isOneToOne: false
            referencedRelation: "tracking_links"
            referencedColumns: ["id"]
          },
        ]
      }
      crosx_user_roles: {
        Row: {
          created_at: string
          role: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          role: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          role?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "crosx_user_roles_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      earnings: {
        Row: {
          adjustment_amount: number
          approved_at: string | null
          campaign_id: string
          click_id: string | null
          conversion_id: string | null
          created_at: string
          currency: string
          earned_at: string
          earning_ref: string
          event_name: string
          external_conversion_id: string | null
          gross_amount: number
          id: string
          metadata: NonNullable<Json>
          net_amount: number | null
          paid_at: string | null
          publisher_id: string
          reversal_reason: string | null
          reversed_at: string | null
          status: Database["public"]["Enums"]["earning_status"]
          tracking_link_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          adjustment_amount?: number
          approved_at?: string | null
          campaign_id: string
          click_id?: string | null
          conversion_id?: string | null
          created_at?: string
          currency?: string
          earned_at?: string
          earning_ref: string
          event_name?: string
          external_conversion_id?: string | null
          gross_amount?: number
          id?: string
          metadata?: NonNullable<Json>
          net_amount?: never
          paid_at?: string | null
          publisher_id: string
          reversal_reason?: string | null
          reversed_at?: string | null
          status?: Database["public"]["Enums"]["earning_status"]
          tracking_link_id?: string | null
          updated_at?: string
        }
        Update: {
          adjustment_amount?: number
          approved_at?: string | null
          campaign_id?: string
          click_id?: string | null
          conversion_id?: string | null
          created_at?: string
          currency?: string
          earned_at?: string
          earning_ref?: string
          event_name?: string
          external_conversion_id?: string | null
          gross_amount?: number
          id?: string
          metadata?: NonNullable<Json>
          net_amount?: never
          paid_at?: string | null
          publisher_id?: string
          reversal_reason?: string | null
          reversed_at?: string | null
          status?: Database["public"]["Enums"]["earning_status"]
          tracking_link_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "earnings_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "earnings_conversion_id_fkey"
            columns: ["conversion_id"]
            isOneToOne: false
            referencedRelation: "conversions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "earnings_publisher_id_fkey"
            columns: ["publisher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "earnings_tracking_link_id_fkey"
            columns: ["tracking_link_id"]
            isOneToOne: false
            referencedRelation: "tracking_links"
            referencedColumns: ["id"]
          },
        ]
      }
      email_logs: {
        Row: {
          advertiser_id: string | null
          attempt_number: number
          bounced_at: string | null
          campaign_id: string | null
          clicked_at: string | null
          created_at: string
          delivered_at: string | null
          email_ref: string
          error_code: string | null
          error_message: string | null
          failed_at: string | null
          id: string
          max_attempts: number
          meeting_id: string | null
          metadata: NonNullable<Json>
          next_retry_at: string | null
          opened_at: string | null
          processing_started_at: string | null
          provider_message_id: string | null
          provider_name: string | null
          provider_status: string | null
          publisher_id: string | null
          queued_at: string
          recipient_email: string
          recipient_name: string | null
          reply_to: string | null
          sender_email: string | null
          sender_name: string | null
          sent_at: string | null
          status: Database["public"]["Enums"]["email_delivery_status"]
          subject: string
          template_id: string | null
          template_key: string | null
          updated_at: string
          user_id: string | null
          withdrawal_id: string | null
        }
        ComputedFields: never
        Insert: {
          advertiser_id?: string | null
          attempt_number?: number
          bounced_at?: string | null
          campaign_id?: string | null
          clicked_at?: string | null
          created_at?: string
          delivered_at?: string | null
          email_ref: string
          error_code?: string | null
          error_message?: string | null
          failed_at?: string | null
          id?: string
          max_attempts?: number
          meeting_id?: string | null
          metadata?: NonNullable<Json>
          next_retry_at?: string | null
          opened_at?: string | null
          processing_started_at?: string | null
          provider_message_id?: string | null
          provider_name?: string | null
          provider_status?: string | null
          publisher_id?: string | null
          queued_at?: string
          recipient_email: string
          recipient_name?: string | null
          reply_to?: string | null
          sender_email?: string | null
          sender_name?: string | null
          sent_at?: string | null
          status?: Database["public"]["Enums"]["email_delivery_status"]
          subject: string
          template_id?: string | null
          template_key?: string | null
          updated_at?: string
          user_id?: string | null
          withdrawal_id?: string | null
        }
        Update: {
          advertiser_id?: string | null
          attempt_number?: number
          bounced_at?: string | null
          campaign_id?: string | null
          clicked_at?: string | null
          created_at?: string
          delivered_at?: string | null
          email_ref?: string
          error_code?: string | null
          error_message?: string | null
          failed_at?: string | null
          id?: string
          max_attempts?: number
          meeting_id?: string | null
          metadata?: NonNullable<Json>
          next_retry_at?: string | null
          opened_at?: string | null
          processing_started_at?: string | null
          provider_message_id?: string | null
          provider_name?: string | null
          provider_status?: string | null
          publisher_id?: string | null
          queued_at?: string
          recipient_email?: string
          recipient_name?: string | null
          reply_to?: string | null
          sender_email?: string | null
          sender_name?: string | null
          sent_at?: string | null
          status?: Database["public"]["Enums"]["email_delivery_status"]
          subject?: string
          template_id?: string | null
          template_key?: string | null
          updated_at?: string
          user_id?: string | null
          withdrawal_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "email_logs_advertiser_id_fkey"
            columns: ["advertiser_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "email_logs_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "email_logs_meeting_id_fkey"
            columns: ["meeting_id"]
            isOneToOne: false
            referencedRelation: "meetings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "email_logs_publisher_id_fkey"
            columns: ["publisher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "email_logs_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "email_templates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "email_logs_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "email_logs_withdrawal_id_fkey"
            columns: ["withdrawal_id"]
            isOneToOne: false
            referencedRelation: "withdrawal_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      email_templates: {
        Row: {
          category: Database["public"]["Enums"]["email_template_category"]
          created_at: string
          created_by: string | null
          description: string | null
          html_body: string
          id: string
          is_system: boolean
          name: string
          reply_to: string | null
          sender_email: string | null
          sender_name: string | null
          status: Database["public"]["Enums"]["email_template_status"]
          subject: string
          template_key: string
          text_body: string | null
          updated_at: string
          updated_by: string | null
          variables: NonNullable<Json>
          version: number
        }
        ComputedFields: never
        Insert: {
          category?: Database["public"]["Enums"]["email_template_category"]
          created_at?: string
          created_by?: string | null
          description?: string | null
          html_body: string
          id?: string
          is_system?: boolean
          name: string
          reply_to?: string | null
          sender_email?: string | null
          sender_name?: string | null
          status?: Database["public"]["Enums"]["email_template_status"]
          subject: string
          template_key: string
          text_body?: string | null
          updated_at?: string
          updated_by?: string | null
          variables?: NonNullable<Json>
          version?: number
        }
        Update: {
          category?: Database["public"]["Enums"]["email_template_category"]
          created_at?: string
          created_by?: string | null
          description?: string | null
          html_body?: string
          id?: string
          is_system?: boolean
          name?: string
          reply_to?: string | null
          sender_email?: string | null
          sender_name?: string | null
          status?: Database["public"]["Enums"]["email_template_status"]
          subject?: string
          template_key?: string
          text_body?: string | null
          updated_at?: string
          updated_by?: string | null
          variables?: NonNullable<Json>
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "email_templates_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "email_templates_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      meetings: {
        Row: {
          company: string
          created_at: string
          duration: number
          email: string
          email_sent_at: string | null
          full_name: string
          id: string
          meeting_date: string
          meeting_ref: string
          meeting_time: string
          meeting_type: string
          phone: string
          purpose: string
          status: Database["public"]["Enums"]["meeting_status"]
          timezone: string
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          company: string
          created_at?: string
          duration?: number
          email: string
          email_sent_at?: string | null
          full_name: string
          id?: string
          meeting_date: string
          meeting_ref: string
          meeting_time: string
          meeting_type: string
          phone: string
          purpose: string
          status?: Database["public"]["Enums"]["meeting_status"]
          timezone: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          company?: string
          created_at?: string
          duration?: number
          email?: string
          email_sent_at?: string | null
          full_name?: string
          id?: string
          meeting_date?: string
          meeting_ref?: string
          meeting_time?: string
          meeting_type?: string
          phone?: string
          purpose?: string
          status?: Database["public"]["Enums"]["meeting_status"]
          timezone?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      notifications: {
        Row: {
          action_label: string | null
          action_url: string | null
          advertiser_id: string | null
          archived_at: string | null
          campaign_id: string | null
          created_at: string
          expires_at: string | null
          id: string
          meeting_id: string | null
          message: string
          metadata: NonNullable<Json>
          notification_ref: string
          payout_id: string | null
          publisher_id: string | null
          read_at: string | null
          status: Database["public"]["Enums"]["notification_status"]
          title: string
          transaction_id: string | null
          type: Database["public"]["Enums"]["notification_type"]
          updated_at: string
          user_id: string
          withdrawal_id: string | null
        }
        ComputedFields: never
        Insert: {
          action_label?: string | null
          action_url?: string | null
          advertiser_id?: string | null
          archived_at?: string | null
          campaign_id?: string | null
          created_at?: string
          expires_at?: string | null
          id?: string
          meeting_id?: string | null
          message: string
          metadata?: NonNullable<Json>
          notification_ref: string
          payout_id?: string | null
          publisher_id?: string | null
          read_at?: string | null
          status?: Database["public"]["Enums"]["notification_status"]
          title: string
          transaction_id?: string | null
          type?: Database["public"]["Enums"]["notification_type"]
          updated_at?: string
          user_id: string
          withdrawal_id?: string | null
        }
        Update: {
          action_label?: string | null
          action_url?: string | null
          advertiser_id?: string | null
          archived_at?: string | null
          campaign_id?: string | null
          created_at?: string
          expires_at?: string | null
          id?: string
          meeting_id?: string | null
          message?: string
          metadata?: NonNullable<Json>
          notification_ref?: string
          payout_id?: string | null
          publisher_id?: string | null
          read_at?: string | null
          status?: Database["public"]["Enums"]["notification_status"]
          title?: string
          transaction_id?: string | null
          type?: Database["public"]["Enums"]["notification_type"]
          updated_at?: string
          user_id?: string
          withdrawal_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "notifications_advertiser_id_fkey"
            columns: ["advertiser_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_meeting_id_fkey"
            columns: ["meeting_id"]
            isOneToOne: false
            referencedRelation: "meetings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_payout_id_fkey"
            columns: ["payout_id"]
            isOneToOne: false
            referencedRelation: "publisher_payouts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_publisher_id_fkey"
            columns: ["publisher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_transaction_id_fkey"
            columns: ["transaction_id"]
            isOneToOne: false
            referencedRelation: "transactions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_withdrawal_id_fkey"
            columns: ["withdrawal_id"]
            isOneToOne: false
            referencedRelation: "withdrawal_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      postback_logs: {
        Row: {
          attempt_number: number
          campaign_id: string | null
          click_id: string | null
          completed_at: string | null
          conversion_id: string | null
          created_at: string
          delivery_status: Database["public"]["Enums"]["postback_delivery_status"]
          error_code: string | null
          error_message: string | null
          id: string
          max_attempts: number
          next_retry_at: string | null
          postback_id: string
          publisher_id: string | null
          queued_at: string
          request_body: string | null
          request_headers: NonNullable<Json>
          request_method: string
          request_url: string | null
          response_body: string | null
          response_headers: NonNullable<Json>
          response_status: number | null
          response_time_ms: number | null
          started_at: string | null
        }
        ComputedFields: never
        Insert: {
          attempt_number?: number
          campaign_id?: string | null
          click_id?: string | null
          completed_at?: string | null
          conversion_id?: string | null
          created_at?: string
          delivery_status?: Database["public"]["Enums"]["postback_delivery_status"]
          error_code?: string | null
          error_message?: string | null
          id?: string
          max_attempts?: number
          next_retry_at?: string | null
          postback_id: string
          publisher_id?: string | null
          queued_at?: string
          request_body?: string | null
          request_headers?: NonNullable<Json>
          request_method?: string
          request_url?: string | null
          response_body?: string | null
          response_headers?: NonNullable<Json>
          response_status?: number | null
          response_time_ms?: number | null
          started_at?: string | null
        }
        Update: {
          attempt_number?: number
          campaign_id?: string | null
          click_id?: string | null
          completed_at?: string | null
          conversion_id?: string | null
          created_at?: string
          delivery_status?: Database["public"]["Enums"]["postback_delivery_status"]
          error_code?: string | null
          error_message?: string | null
          id?: string
          max_attempts?: number
          next_retry_at?: string | null
          postback_id?: string
          publisher_id?: string | null
          queued_at?: string
          request_body?: string | null
          request_headers?: NonNullable<Json>
          request_method?: string
          request_url?: string | null
          response_body?: string | null
          response_headers?: NonNullable<Json>
          response_status?: number | null
          response_time_ms?: number | null
          started_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "postback_logs_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "postback_logs_conversion_id_fkey"
            columns: ["conversion_id"]
            isOneToOne: false
            referencedRelation: "conversions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "postback_logs_postback_id_fkey"
            columns: ["postback_id"]
            isOneToOne: false
            referencedRelation: "postbacks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "postback_logs_publisher_id_fkey"
            columns: ["publisher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      postbacks: {
        Row: {
          body_template: string | null
          campaign_id: string | null
          created_at: string
          created_by: string | null
          event_name: string
          event_type: string | null
          fire_on_approved: boolean
          fire_on_cancelled: boolean
          fire_on_pending: boolean
          fire_on_rejected: boolean
          headers: NonNullable<Json>
          http_method: Database["public"]["Enums"]["postback_http_method"]
          id: string
          last_fired_at: string | null
          macros: NonNullable<Json>
          max_retries: number
          name: string
          owner_id: string | null
          postback_url: string
          publisher_id: string | null
          retry_enabled: boolean
          secret_key: string | null
          signature_algorithm: string | null
          signature_header: string | null
          status: Database["public"]["Enums"]["postback_status"]
          timeout_ms: number
          type: Database["public"]["Enums"]["postback_type"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          body_template?: string | null
          campaign_id?: string | null
          created_at?: string
          created_by?: string | null
          event_name?: string
          event_type?: string | null
          fire_on_approved?: boolean
          fire_on_cancelled?: boolean
          fire_on_pending?: boolean
          fire_on_rejected?: boolean
          headers?: NonNullable<Json>
          http_method?: Database["public"]["Enums"]["postback_http_method"]
          id?: string
          last_fired_at?: string | null
          macros?: NonNullable<Json>
          max_retries?: number
          name: string
          owner_id?: string | null
          postback_url: string
          publisher_id?: string | null
          retry_enabled?: boolean
          secret_key?: string | null
          signature_algorithm?: string | null
          signature_header?: string | null
          status?: Database["public"]["Enums"]["postback_status"]
          timeout_ms?: number
          type?: Database["public"]["Enums"]["postback_type"]
          updated_at?: string
        }
        Update: {
          body_template?: string | null
          campaign_id?: string | null
          created_at?: string
          created_by?: string | null
          event_name?: string
          event_type?: string | null
          fire_on_approved?: boolean
          fire_on_cancelled?: boolean
          fire_on_pending?: boolean
          fire_on_rejected?: boolean
          headers?: NonNullable<Json>
          http_method?: Database["public"]["Enums"]["postback_http_method"]
          id?: string
          last_fired_at?: string | null
          macros?: NonNullable<Json>
          max_retries?: number
          name?: string
          owner_id?: string | null
          postback_url?: string
          publisher_id?: string | null
          retry_enabled?: boolean
          secret_key?: string | null
          signature_algorithm?: string | null
          signature_header?: string | null
          status?: Database["public"]["Enums"]["postback_status"]
          timeout_ms?: number
          type?: Database["public"]["Enums"]["postback_type"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "postbacks_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "postbacks_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "postbacks_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "postbacks_publisher_id_fkey"
            columns: ["publisher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          account_status: string
          account_type: Database["public"]["Enums"]["account_type"]
          avatar_url: string | null
          city: string
          company_name: string
          country: string
          created_at: string
          email: string
          full_name: string
          gst_number: string | null
          id: string
          ip_whitelist: string[]
          mobile: string
          pincode: string
          publisher_number: number
          role: string
          settings: NonNullable<Json>
          state: string
          traffic_sources: string[]
          updated_at: string
          website: string | null
        }
        ComputedFields: never
        Insert: {
          account_status?: string
          account_type?: Database["public"]["Enums"]["account_type"]
          avatar_url?: string | null
          city?: string
          company_name: string
          country?: string
          created_at?: string
          email: string
          full_name: string
          gst_number?: string | null
          id: string
          ip_whitelist?: string[]
          mobile: string
          pincode?: string
          publisher_number?: number
          role?: string
          settings?: NonNullable<Json>
          state?: string
          traffic_sources?: string[]
          updated_at?: string
          website?: string | null
        }
        Update: {
          account_status?: string
          account_type?: Database["public"]["Enums"]["account_type"]
          avatar_url?: string | null
          city?: string
          company_name?: string
          country?: string
          created_at?: string
          email?: string
          full_name?: string
          gst_number?: string | null
          id?: string
          ip_whitelist?: string[]
          mobile?: string
          pincode?: string
          publisher_number?: number
          role?: string
          settings?: NonNullable<Json>
          state?: string
          traffic_sources?: string[]
          updated_at?: string
          website?: string | null
        }
        Relationships: []
      }
      publisher_documents: {
        Row: {
          created_at: string
          description: string | null
          document_name: string
          document_number: string | null
          document_ref: string
          document_type: string
          expires_at: string | null
          file_hash: string | null
          file_name: string
          file_size_bytes: number | null
          id: string
          metadata: NonNullable<Json>
          mime_type: string | null
          publisher_id: string
          rejection_reason: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          storage_bucket: string
          storage_path: string
          updated_at: string
          uploaded_by: string | null
          verification_status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          document_name: string
          document_number?: string | null
          document_ref: string
          document_type: string
          expires_at?: string | null
          file_hash?: string | null
          file_name: string
          file_size_bytes?: number | null
          id?: string
          metadata?: NonNullable<Json>
          mime_type?: string | null
          publisher_id: string
          rejection_reason?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          storage_bucket?: string
          storage_path: string
          updated_at?: string
          uploaded_by?: string | null
          verification_status?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          document_name?: string
          document_number?: string | null
          document_ref?: string
          document_type?: string
          expires_at?: string | null
          file_hash?: string | null
          file_name?: string
          file_size_bytes?: number | null
          id?: string
          metadata?: NonNullable<Json>
          mime_type?: string | null
          publisher_id?: string
          rejection_reason?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          storage_bucket?: string
          storage_path?: string
          updated_at?: string
          uploaded_by?: string | null
          verification_status?: string
        }
        Relationships: [
          {
            foreignKeyName: "publisher_documents_publisher_id_fkey"
            columns: ["publisher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "publisher_documents_reviewed_by_fkey"
            columns: ["reviewed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "publisher_documents_uploaded_by_fkey"
            columns: ["uploaded_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      publisher_invoices: {
        Row: {
          address_line1: string | null
          address_line2: string | null
          adjustment_amount: number
          billing_period_end: string | null
          billing_period_start: string | null
          city: string | null
          company_name: string | null
          country: string | null
          created_at: string
          currency: string
          email: string | null
          gst_number: string | null
          id: string
          invoice_date: string
          invoice_file_name: string | null
          invoice_file_path: string | null
          invoice_number: string | null
          invoice_ref: string
          legal_name: string | null
          metadata: NonNullable<Json>
          notes: string | null
          paid_at: string | null
          payment_reference: string | null
          phone: string | null
          pincode: string | null
          publisher_id: string
          rejection_reason: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          state: string | null
          status: Database["public"]["Enums"]["publisher_invoice_status"]
          submitted_at: string | null
          subtotal: number
          tax_amount: number
          total_amount: number | null
          updated_at: string
          withdrawal_id: string | null
        }
        ComputedFields: never
        Insert: {
          address_line1?: string | null
          address_line2?: string | null
          adjustment_amount?: number
          billing_period_end?: string | null
          billing_period_start?: string | null
          city?: string | null
          company_name?: string | null
          country?: string | null
          created_at?: string
          currency?: string
          email?: string | null
          gst_number?: string | null
          id?: string
          invoice_date?: string
          invoice_file_name?: string | null
          invoice_file_path?: string | null
          invoice_number?: string | null
          invoice_ref: string
          legal_name?: string | null
          metadata?: NonNullable<Json>
          notes?: string | null
          paid_at?: string | null
          payment_reference?: string | null
          phone?: string | null
          pincode?: string | null
          publisher_id: string
          rejection_reason?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          state?: string | null
          status?: Database["public"]["Enums"]["publisher_invoice_status"]
          submitted_at?: string | null
          subtotal?: number
          tax_amount?: number
          total_amount?: never
          updated_at?: string
          withdrawal_id?: string | null
        }
        Update: {
          address_line1?: string | null
          address_line2?: string | null
          adjustment_amount?: number
          billing_period_end?: string | null
          billing_period_start?: string | null
          city?: string | null
          company_name?: string | null
          country?: string | null
          created_at?: string
          currency?: string
          email?: string | null
          gst_number?: string | null
          id?: string
          invoice_date?: string
          invoice_file_name?: string | null
          invoice_file_path?: string | null
          invoice_number?: string | null
          invoice_ref?: string
          legal_name?: string | null
          metadata?: NonNullable<Json>
          notes?: string | null
          paid_at?: string | null
          payment_reference?: string | null
          phone?: string | null
          pincode?: string | null
          publisher_id?: string
          rejection_reason?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          state?: string | null
          status?: Database["public"]["Enums"]["publisher_invoice_status"]
          submitted_at?: string | null
          subtotal?: number
          tax_amount?: number
          total_amount?: never
          updated_at?: string
          withdrawal_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "publisher_invoices_publisher_id_fkey"
            columns: ["publisher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "publisher_invoices_reviewed_by_fkey"
            columns: ["reviewed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "publisher_invoices_withdrawal_id_fkey"
            columns: ["withdrawal_id"]
            isOneToOne: false
            referencedRelation: "withdrawal_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      publisher_payment_methods: {
        Row: {
          account_holder_name: string | null
          account_number: string | null
          bank_name: string | null
          branch_name: string | null
          created_at: string
          external_account_ref: string | null
          id: string
          ifsc_code: string | null
          is_default: boolean
          metadata: NonNullable<Json>
          method_name: string
          method_type: Database["public"]["Enums"]["payment_method_type"]
          paypal_email: string | null
          provider_name: string | null
          publisher_id: string
          status: Database["public"]["Enums"]["payment_method_status"]
          updated_at: string
          upi_id: string | null
          verification_note: string | null
          verified_at: string | null
          verified_by: string | null
        }
        ComputedFields: never
        Insert: {
          account_holder_name?: string | null
          account_number?: string | null
          bank_name?: string | null
          branch_name?: string | null
          created_at?: string
          external_account_ref?: string | null
          id?: string
          ifsc_code?: string | null
          is_default?: boolean
          metadata?: NonNullable<Json>
          method_name: string
          method_type: Database["public"]["Enums"]["payment_method_type"]
          paypal_email?: string | null
          provider_name?: string | null
          publisher_id: string
          status?: Database["public"]["Enums"]["payment_method_status"]
          updated_at?: string
          upi_id?: string | null
          verification_note?: string | null
          verified_at?: string | null
          verified_by?: string | null
        }
        Update: {
          account_holder_name?: string | null
          account_number?: string | null
          bank_name?: string | null
          branch_name?: string | null
          created_at?: string
          external_account_ref?: string | null
          id?: string
          ifsc_code?: string | null
          is_default?: boolean
          metadata?: NonNullable<Json>
          method_name?: string
          method_type?: Database["public"]["Enums"]["payment_method_type"]
          paypal_email?: string | null
          provider_name?: string | null
          publisher_id?: string
          status?: Database["public"]["Enums"]["payment_method_status"]
          updated_at?: string
          upi_id?: string | null
          verification_note?: string | null
          verified_at?: string | null
          verified_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "publisher_payment_methods_publisher_id_fkey"
            columns: ["publisher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "publisher_payment_methods_verified_by_fkey"
            columns: ["verified_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      publisher_payouts: {
        Row: {
          amount: number
          created_at: string
          currency: string
          failure_reason: string | null
          id: string
          invoice_id: string | null
          metadata: NonNullable<Json>
          net_amount: number | null
          notes: string | null
          paid_at: string | null
          payment_method_id: string | null
          payment_reference: string | null
          payout_ref: string
          processed_at: string | null
          processed_by: string | null
          processing_fee: number
          provider_name: string | null
          provider_transaction_id: string | null
          publisher_id: string
          reversal_reason: string | null
          status: Database["public"]["Enums"]["publisher_payout_status"]
          tax_deduction: number
          updated_at: string
          withdrawal_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          currency?: string
          failure_reason?: string | null
          id?: string
          invoice_id?: string | null
          metadata?: NonNullable<Json>
          net_amount?: never
          notes?: string | null
          paid_at?: string | null
          payment_method_id?: string | null
          payment_reference?: string | null
          payout_ref: string
          processed_at?: string | null
          processed_by?: string | null
          processing_fee?: number
          provider_name?: string | null
          provider_transaction_id?: string | null
          publisher_id: string
          reversal_reason?: string | null
          status?: Database["public"]["Enums"]["publisher_payout_status"]
          tax_deduction?: number
          updated_at?: string
          withdrawal_id?: string | null
        }
        Update: {
          amount?: number
          created_at?: string
          currency?: string
          failure_reason?: string | null
          id?: string
          invoice_id?: string | null
          metadata?: NonNullable<Json>
          net_amount?: never
          notes?: string | null
          paid_at?: string | null
          payment_method_id?: string | null
          payment_reference?: string | null
          payout_ref?: string
          processed_at?: string | null
          processed_by?: string | null
          processing_fee?: number
          provider_name?: string | null
          provider_transaction_id?: string | null
          publisher_id?: string
          reversal_reason?: string | null
          status?: Database["public"]["Enums"]["publisher_payout_status"]
          tax_deduction?: number
          updated_at?: string
          withdrawal_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "publisher_payouts_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "publisher_invoices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "publisher_payouts_payment_method_id_fkey"
            columns: ["payment_method_id"]
            isOneToOne: false
            referencedRelation: "publisher_payment_methods"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "publisher_payouts_processed_by_fkey"
            columns: ["processed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "publisher_payouts_publisher_id_fkey"
            columns: ["publisher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "publisher_payouts_withdrawal_id_fkey"
            columns: ["withdrawal_id"]
            isOneToOne: false
            referencedRelation: "withdrawal_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      rate_limits: {
        Row: {
          api_key_id: string | null
          blocked_until: string | null
          burst_limit: number | null
          created_at: string
          current_count: number
          description: string | null
          endpoint: string | null
          id: string
          last_request_at: string | null
          metadata: NonNullable<Json>
          name: string
          rate_limit_ref: string
          requests_limit: number
          scope: Database["public"]["Enums"]["rate_limit_scope"]
          status: Database["public"]["Enums"]["rate_limit_status"]
          updated_at: string
          user_id: string | null
          window_seconds: number
          window_started_at: string | null
        }
        ComputedFields: never
        Insert: {
          api_key_id?: string | null
          blocked_until?: string | null
          burst_limit?: number | null
          created_at?: string
          current_count?: number
          description?: string | null
          endpoint?: string | null
          id?: string
          last_request_at?: string | null
          metadata?: NonNullable<Json>
          name: string
          rate_limit_ref: string
          requests_limit: number
          scope: Database["public"]["Enums"]["rate_limit_scope"]
          status?: Database["public"]["Enums"]["rate_limit_status"]
          updated_at?: string
          user_id?: string | null
          window_seconds: number
          window_started_at?: string | null
        }
        Update: {
          api_key_id?: string | null
          blocked_until?: string | null
          burst_limit?: number | null
          created_at?: string
          current_count?: number
          description?: string | null
          endpoint?: string | null
          id?: string
          last_request_at?: string | null
          metadata?: NonNullable<Json>
          name?: string
          rate_limit_ref?: string
          requests_limit?: number
          scope?: Database["public"]["Enums"]["rate_limit_scope"]
          status?: Database["public"]["Enums"]["rate_limit_status"]
          updated_at?: string
          user_id?: string | null
          window_seconds?: number
          window_started_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "rate_limits_api_key_id_fkey"
            columns: ["api_key_id"]
            isOneToOne: false
            referencedRelation: "api_keys"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rate_limits_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      system_setting_history: {
        Row: {
          action: string
          changed_by: string | null
          created_at: string
          id: string
          ip_address: unknown
          metadata: NonNullable<Json>
          new_type: Database["public"]["Enums"]["system_setting_type"] | null
          new_value_boolean: boolean | null
          new_value_json: Json | null
          new_value_number: number | null
          new_value_text: string | null
          old_type: Database["public"]["Enums"]["system_setting_type"] | null
          old_value_boolean: boolean | null
          old_value_json: Json | null
          old_value_number: number | null
          old_value_text: string | null
          reason: string | null
          request_id: string | null
          setting_id: string | null
          setting_key: string
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          changed_by?: string | null
          created_at?: string
          id?: string
          ip_address?: unknown
          metadata?: NonNullable<Json>
          new_type?: Database["public"]["Enums"]["system_setting_type"] | null
          new_value_boolean?: boolean | null
          new_value_json?: Json | null
          new_value_number?: number | null
          new_value_text?: string | null
          old_type?: Database["public"]["Enums"]["system_setting_type"] | null
          old_value_boolean?: boolean | null
          old_value_json?: Json | null
          old_value_number?: number | null
          old_value_text?: string | null
          reason?: string | null
          request_id?: string | null
          setting_id?: string | null
          setting_key: string
          user_agent?: string | null
        }
        Update: {
          action?: string
          changed_by?: string | null
          created_at?: string
          id?: string
          ip_address?: unknown
          metadata?: NonNullable<Json>
          new_type?: Database["public"]["Enums"]["system_setting_type"] | null
          new_value_boolean?: boolean | null
          new_value_json?: Json | null
          new_value_number?: number | null
          new_value_text?: string | null
          old_type?: Database["public"]["Enums"]["system_setting_type"] | null
          old_value_boolean?: boolean | null
          old_value_json?: Json | null
          old_value_number?: number | null
          old_value_text?: string | null
          reason?: string | null
          request_id?: string | null
          setting_id?: string | null
          setting_key?: string
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "system_setting_history_changed_by_fkey"
            columns: ["changed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "system_setting_history_setting_id_fkey"
            columns: ["setting_id"]
            isOneToOne: false
            referencedRelation: "system_settings"
            referencedColumns: ["id"]
          },
        ]
      }
      system_settings: {
        Row: {
          created_at: string
          created_by: string | null
          description: string | null
          id: string
          is_public: boolean
          is_sensitive: boolean
          name: string
          setting_key: string
          setting_type: Database["public"]["Enums"]["system_setting_type"]
          status: Database["public"]["Enums"]["system_setting_status"]
          updated_at: string
          updated_by: string | null
          value_boolean: boolean | null
          value_json: Json | null
          value_number: number | null
          value_text: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          is_public?: boolean
          is_sensitive?: boolean
          name: string
          setting_key: string
          setting_type?: Database["public"]["Enums"]["system_setting_type"]
          status?: Database["public"]["Enums"]["system_setting_status"]
          updated_at?: string
          updated_by?: string | null
          value_boolean?: boolean | null
          value_json?: Json | null
          value_number?: number | null
          value_text?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          is_public?: boolean
          is_sensitive?: boolean
          name?: string
          setting_key?: string
          setting_type?: Database["public"]["Enums"]["system_setting_type"]
          status?: Database["public"]["Enums"]["system_setting_status"]
          updated_at?: string
          updated_by?: string | null
          value_boolean?: boolean | null
          value_json?: Json | null
          value_number?: number | null
          value_text?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "system_settings_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "system_settings_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      tracking_links: {
        Row: {
          campaign_id: string
          campaign_publisher_id: string | null
          created_at: string
          custom_parameters: NonNullable<Json>
          destination_url: string
          id: string
          last_clicked_at: string | null
          link_ref: string
          publisher_id: string
          status: Database["public"]["Enums"]["tracking_link_status"]
          sub1: string | null
          sub2: string | null
          sub3: string | null
          sub4: string | null
          sub5: string | null
          total_clicks: number
          total_conversions: number
          tracking_code: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          campaign_publisher_id?: string | null
          created_at?: string
          custom_parameters?: NonNullable<Json>
          destination_url: string
          id?: string
          last_clicked_at?: string | null
          link_ref: string
          publisher_id: string
          status?: Database["public"]["Enums"]["tracking_link_status"]
          sub1?: string | null
          sub2?: string | null
          sub3?: string | null
          sub4?: string | null
          sub5?: string | null
          total_clicks?: number
          total_conversions?: number
          tracking_code: string
          updated_at?: string
        }
        Update: {
          campaign_id?: string
          campaign_publisher_id?: string | null
          created_at?: string
          custom_parameters?: NonNullable<Json>
          destination_url?: string
          id?: string
          last_clicked_at?: string | null
          link_ref?: string
          publisher_id?: string
          status?: Database["public"]["Enums"]["tracking_link_status"]
          sub1?: string | null
          sub2?: string | null
          sub3?: string | null
          sub4?: string | null
          sub5?: string | null
          total_clicks?: number
          total_conversions?: number
          tracking_code?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "tracking_links_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tracking_links_campaign_publisher_id_fkey"
            columns: ["campaign_publisher_id"]
            isOneToOne: false
            referencedRelation: "campaign_publishers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tracking_links_publisher_id_fkey"
            columns: ["publisher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      transactions: {
        Row: {
          amount: number
          conversion_id: string | null
          created_at: string
          currency: string
          description: string | null
          direction: Database["public"]["Enums"]["transaction_direction"]
          earning_id: string | null
          failure_reason: string | null
          id: string
          metadata: NonNullable<Json>
          parent_transaction_id: string | null
          processed_at: string | null
          processed_by: string | null
          status: Database["public"]["Enums"]["transaction_status"]
          transaction_ref: string
          type: Database["public"]["Enums"]["transaction_type"]
          updated_at: string
          user_id: string
          withdrawal_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          conversion_id?: string | null
          created_at?: string
          currency?: string
          description?: string | null
          direction: Database["public"]["Enums"]["transaction_direction"]
          earning_id?: string | null
          failure_reason?: string | null
          id?: string
          metadata?: NonNullable<Json>
          parent_transaction_id?: string | null
          processed_at?: string | null
          processed_by?: string | null
          status?: Database["public"]["Enums"]["transaction_status"]
          transaction_ref: string
          type: Database["public"]["Enums"]["transaction_type"]
          updated_at?: string
          user_id: string
          withdrawal_id?: string | null
        }
        Update: {
          amount?: number
          conversion_id?: string | null
          created_at?: string
          currency?: string
          description?: string | null
          direction?: Database["public"]["Enums"]["transaction_direction"]
          earning_id?: string | null
          failure_reason?: string | null
          id?: string
          metadata?: NonNullable<Json>
          parent_transaction_id?: string | null
          processed_at?: string | null
          processed_by?: string | null
          status?: Database["public"]["Enums"]["transaction_status"]
          transaction_ref?: string
          type?: Database["public"]["Enums"]["transaction_type"]
          updated_at?: string
          user_id?: string
          withdrawal_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "transactions_conversion_id_fkey"
            columns: ["conversion_id"]
            isOneToOne: false
            referencedRelation: "conversions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transactions_earning_id_fkey"
            columns: ["earning_id"]
            isOneToOne: false
            referencedRelation: "earnings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transactions_parent_transaction_id_fkey"
            columns: ["parent_transaction_id"]
            isOneToOne: false
            referencedRelation: "transactions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transactions_processed_by_fkey"
            columns: ["processed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transactions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transactions_withdrawal_id_fkey"
            columns: ["withdrawal_id"]
            isOneToOne: false
            referencedRelation: "withdrawal_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      user_notification_preferences: {
        Row: {
          campaign_notifications: boolean
          conversion_notifications: boolean
          created_at: string
          digest_enabled: boolean
          digest_frequency: string
          earning_notifications: boolean
          email_enabled: boolean
          id: string
          in_app_enabled: boolean
          marketing_notifications: boolean
          metadata: NonNullable<Json>
          payment_notifications: boolean
          payout_notifications: boolean
          postback_notifications: boolean
          preference_ref: string
          push_enabled: boolean
          quiet_hours_enabled: boolean
          quiet_hours_end: string | null
          quiet_hours_start: string | null
          report_notifications: boolean
          security_notifications: boolean
          system_notifications: boolean
          timezone: string
          updated_at: string
          user_id: string
          webhook_notifications: boolean
        }
        ComputedFields: never
        Insert: {
          campaign_notifications?: boolean
          conversion_notifications?: boolean
          created_at?: string
          digest_enabled?: boolean
          digest_frequency?: string
          earning_notifications?: boolean
          email_enabled?: boolean
          id?: string
          in_app_enabled?: boolean
          marketing_notifications?: boolean
          metadata?: NonNullable<Json>
          payment_notifications?: boolean
          payout_notifications?: boolean
          postback_notifications?: boolean
          preference_ref: string
          push_enabled?: boolean
          quiet_hours_enabled?: boolean
          quiet_hours_end?: string | null
          quiet_hours_start?: string | null
          report_notifications?: boolean
          security_notifications?: boolean
          system_notifications?: boolean
          timezone?: string
          updated_at?: string
          user_id: string
          webhook_notifications?: boolean
        }
        Update: {
          campaign_notifications?: boolean
          conversion_notifications?: boolean
          created_at?: string
          digest_enabled?: boolean
          digest_frequency?: string
          earning_notifications?: boolean
          email_enabled?: boolean
          id?: string
          in_app_enabled?: boolean
          marketing_notifications?: boolean
          metadata?: NonNullable<Json>
          payment_notifications?: boolean
          payout_notifications?: boolean
          postback_notifications?: boolean
          preference_ref?: string
          push_enabled?: boolean
          quiet_hours_enabled?: boolean
          quiet_hours_end?: string | null
          quiet_hours_start?: string | null
          report_notifications?: boolean
          security_notifications?: boolean
          system_notifications?: boolean
          timezone?: string
          updated_at?: string
          user_id?: string
          webhook_notifications?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "user_notification_preferences_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      webhook_delivery_logs: {
        Row: {
          attempt_number: number
          completed_at: string | null
          created_at: string
          delivery_status: Database["public"]["Enums"]["webhook_delivery_status"]
          endpoint_id: string | null
          endpoint_ref: string | null
          error_code: string | null
          error_message: string | null
          event_ref: string | null
          id: string
          next_retry_at: string | null
          request_body: string | null
          request_headers: NonNullable<Json>
          request_method: string
          request_url: string
          response_body: string | null
          response_headers: NonNullable<Json>
          response_status: number | null
          response_time_ms: number | null
          started_at: string | null
          webhook_event_id: string | null
        }
        ComputedFields: never
        Insert: {
          attempt_number?: number
          completed_at?: string | null
          created_at?: string
          delivery_status?: Database["public"]["Enums"]["webhook_delivery_status"]
          endpoint_id?: string | null
          endpoint_ref?: string | null
          error_code?: string | null
          error_message?: string | null
          event_ref?: string | null
          id?: string
          next_retry_at?: string | null
          request_body?: string | null
          request_headers?: NonNullable<Json>
          request_method?: string
          request_url: string
          response_body?: string | null
          response_headers?: NonNullable<Json>
          response_status?: number | null
          response_time_ms?: number | null
          started_at?: string | null
          webhook_event_id?: string | null
        }
        Update: {
          attempt_number?: number
          completed_at?: string | null
          created_at?: string
          delivery_status?: Database["public"]["Enums"]["webhook_delivery_status"]
          endpoint_id?: string | null
          endpoint_ref?: string | null
          error_code?: string | null
          error_message?: string | null
          event_ref?: string | null
          id?: string
          next_retry_at?: string | null
          request_body?: string | null
          request_headers?: NonNullable<Json>
          request_method?: string
          request_url?: string
          response_body?: string | null
          response_headers?: NonNullable<Json>
          response_status?: number | null
          response_time_ms?: number | null
          started_at?: string | null
          webhook_event_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "webhook_delivery_logs_endpoint_id_fkey"
            columns: ["endpoint_id"]
            isOneToOne: false
            referencedRelation: "webhook_endpoints"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "webhook_delivery_logs_webhook_event_id_fkey"
            columns: ["webhook_event_id"]
            isOneToOne: false
            referencedRelation: "webhook_events"
            referencedColumns: ["id"]
          },
        ]
      }
      webhook_endpoints: {
        Row: {
          created_at: string
          description: string | null
          endpoint_ref: string
          events: string[]
          headers: NonNullable<Json>
          id: string
          last_delivery_at: string | null
          last_failure_at: string | null
          last_success_at: string | null
          max_retries: number
          name: string
          owner_id: string
          retry_enabled: boolean
          secret_key: string
          status: Database["public"]["Enums"]["webhook_endpoint_status"]
          timeout_ms: number
          updated_at: string
          url: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          endpoint_ref: string
          events?: string[]
          headers?: NonNullable<Json>
          id?: string
          last_delivery_at?: string | null
          last_failure_at?: string | null
          last_success_at?: string | null
          max_retries?: number
          name: string
          owner_id: string
          retry_enabled?: boolean
          secret_key: string
          status?: Database["public"]["Enums"]["webhook_endpoint_status"]
          timeout_ms?: number
          updated_at?: string
          url: string
        }
        Update: {
          created_at?: string
          description?: string | null
          endpoint_ref?: string
          events?: string[]
          headers?: NonNullable<Json>
          id?: string
          last_delivery_at?: string | null
          last_failure_at?: string | null
          last_success_at?: string | null
          max_retries?: number
          name?: string
          owner_id?: string
          retry_enabled?: boolean
          secret_key?: string
          status?: Database["public"]["Enums"]["webhook_endpoint_status"]
          timeout_ms?: number
          updated_at?: string
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "webhook_endpoints_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      webhook_events: {
        Row: {
          attempt_count: number
          campaign_id: string | null
          completed_at: string | null
          conversion_id: string | null
          created_at: string
          earning_id: string | null
          endpoint_id: string
          event_id: string
          event_type: string
          failed_at: string | null
          headers: NonNullable<Json>
          id: string
          last_error_code: string | null
          last_error_message: string | null
          last_response_body: string | null
          last_response_status: number | null
          max_attempts: number
          next_retry_at: string | null
          payload: NonNullable<Json>
          processing_started_at: string | null
          publisher_id: string | null
          queued_at: string
          status: Database["public"]["Enums"]["webhook_event_status"]
          transaction_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attempt_count?: number
          campaign_id?: string | null
          completed_at?: string | null
          conversion_id?: string | null
          created_at?: string
          earning_id?: string | null
          endpoint_id: string
          event_id: string
          event_type: string
          failed_at?: string | null
          headers?: NonNullable<Json>
          id?: string
          last_error_code?: string | null
          last_error_message?: string | null
          last_response_body?: string | null
          last_response_status?: number | null
          max_attempts?: number
          next_retry_at?: string | null
          payload?: NonNullable<Json>
          processing_started_at?: string | null
          publisher_id?: string | null
          queued_at?: string
          status?: Database["public"]["Enums"]["webhook_event_status"]
          transaction_id?: string | null
          updated_at?: string
        }
        Update: {
          attempt_count?: number
          campaign_id?: string | null
          completed_at?: string | null
          conversion_id?: string | null
          created_at?: string
          earning_id?: string | null
          endpoint_id?: string
          event_id?: string
          event_type?: string
          failed_at?: string | null
          headers?: NonNullable<Json>
          id?: string
          last_error_code?: string | null
          last_error_message?: string | null
          last_response_body?: string | null
          last_response_status?: number | null
          max_attempts?: number
          next_retry_at?: string | null
          payload?: NonNullable<Json>
          processing_started_at?: string | null
          publisher_id?: string | null
          queued_at?: string
          status?: Database["public"]["Enums"]["webhook_event_status"]
          transaction_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "webhook_events_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "webhook_events_conversion_id_fkey"
            columns: ["conversion_id"]
            isOneToOne: false
            referencedRelation: "conversions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "webhook_events_earning_id_fkey"
            columns: ["earning_id"]
            isOneToOne: false
            referencedRelation: "earnings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "webhook_events_endpoint_id_fkey"
            columns: ["endpoint_id"]
            isOneToOne: false
            referencedRelation: "webhook_endpoints"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "webhook_events_publisher_id_fkey"
            columns: ["publisher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "webhook_events_transaction_id_fkey"
            columns: ["transaction_id"]
            isOneToOne: false
            referencedRelation: "transactions"
            referencedColumns: ["id"]
          },
        ]
      }
      withdrawal_requests: {
        Row: {
          amount: number
          created_at: string
          id: string
          invoice_name: string | null
          invoice_path: string | null
          payment_method: string
          rejection_reason: string | null
          request_ref: string
          status: Database["public"]["Enums"]["withdrawal_status"]
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          id?: string
          invoice_name?: string | null
          invoice_path?: string | null
          payment_method: string
          rejection_reason?: string | null
          request_ref?: string
          status?: Database["public"]["Enums"]["withdrawal_status"]
          updated_at?: string
          user_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          id?: string
          invoice_name?: string | null
          invoice_path?: string | null
          payment_method?: string
          rejection_reason?: string | null
          request_ref?: string
          status?: Database["public"]["Enums"]["withdrawal_status"]
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      crosx_cancel_meeting: {
        Args: { p_email: string; p_ref: string }
        Returns: Json
      }
      crosx_create_meeting: {
        Args: {
          p_company: string
          p_date: string
          p_duration: number
          p_email: string
          p_full_name: string
          p_meeting_type: string
          p_phone: string
          p_purpose: string
          p_ref: string
          p_time: string
          p_timezone: string
        }
        Returns: Json
      }
      crosx_find_meeting: {
        Args: { p_email: string; p_ref: string }
        Returns: Json
      }
      crosx_mark_email_sent: { Args: { p_ref: string }; Returns: undefined }
      crosx_reschedule_meeting: {
        Args: { p_date: string; p_email: string; p_ref: string; p_time: string }
        Returns: Json
      }
    }
    Enums: {
      account_type: "publisher" | "advertiser" | "influencer"
      activity_action:
        | "create"
        | "update"
        | "delete"
        | "approve"
        | "reject"
        | "suspend"
        | "activate"
        | "pause"
        | "resume"
        | "login"
        | "logout"
        | "view"
        | "export"
        | "import"
        | "send"
        | "retry"
        | "process"
        | "complete"
        | "cancel"
        | "other"
      admin_audit_export_status:
        | "queued"
        | "processing"
        | "completed"
        | "failed"
        | "cancelled"
        | "expired"
      admin_export_download_status:
        | "available"
        | "downloaded"
        | "expired"
        | "revoked"
      admin_ip_block_event_type:
        | "blocked"
        | "matched"
        | "expired"
        | "removed"
        | "attempted"
        | "bypassed"
      admin_ip_block_status: "active" | "expired" | "removed"
      admin_job_dead_letter_action_type:
        | "investigate"
        | "requeue"
        | "retry"
        | "resolve"
        | "discard"
        | "restore"
        | "escalate"
        | "other"
      admin_job_dead_letter_status:
        | "pending"
        | "investigating"
        | "requeued"
        | "resolved"
        | "discarded"
      admin_job_execution_status:
        | "queued"
        | "processing"
        | "completed"
        | "failed"
        | "retrying"
        | "cancelled"
        | "timeout"
      admin_job_log_level: "debug" | "info" | "warning" | "error" | "critical"
      admin_job_queue_alert_rule_status: "active" | "paused" | "disabled"
      admin_job_queue_alert_severity: "info" | "warning" | "critical"
      admin_job_queue_alert_status:
        | "active"
        | "acknowledged"
        | "resolved"
        | "dismissed"
      admin_job_queue_attempt_status:
        | "processing"
        | "completed"
        | "failed"
        | "timeout"
        | "cancelled"
      admin_job_queue_item_status:
        | "queued"
        | "processing"
        | "completed"
        | "failed"
        | "retrying"
        | "delayed"
        | "cancelled"
        | "dead_letter"
      admin_job_queue_metric_period:
        | "minute"
        | "hour"
        | "day"
        | "week"
        | "month"
      admin_job_queue_status: "active" | "paused" | "disabled"
      admin_job_schedule_status: "active" | "paused" | "disabled"
      admin_job_worker_assignment_action:
        | "assigned"
        | "updated"
        | "paused"
        | "resumed"
        | "revoked"
        | "reassigned"
      admin_job_worker_health_status:
        | "healthy"
        | "degraded"
        | "unhealthy"
        | "offline"
      admin_job_worker_metric_period:
        | "minute"
        | "hour"
        | "day"
        | "week"
        | "month"
      admin_job_worker_status:
        | "online"
        | "idle"
        | "busy"
        | "draining"
        | "offline"
        | "disabled"
      admin_login_attempt_status:
        | "success"
        | "failed"
        | "blocked"
        | "rate_limited"
      admin_permission_status: "active" | "inactive"
      admin_retention_execution_status:
        | "queued"
        | "processing"
        | "completed"
        | "failed"
        | "cancelled"
      admin_retention_log_action:
        | "scan"
        | "archive"
        | "delete"
        | "skip"
        | "error"
        | "hold"
        | "complete"
      admin_role_status: "active" | "inactive"
      admin_session_status: "active" | "expired" | "revoked"
      advertiser_billing_status:
        | "draft"
        | "pending"
        | "approved"
        | "paid"
        | "overdue"
        | "cancelled"
        | "refunded"
      advertiser_payment_method:
        | "bank_transfer"
        | "upi"
        | "card"
        | "net_banking"
        | "payment_gateway"
        | "cash"
        | "other"
      advertiser_payment_status:
        | "pending"
        | "processing"
        | "completed"
        | "failed"
        | "refunded"
        | "cancelled"
      api_key_scope:
        | "read"
        | "write"
        | "tracking"
        | "reporting"
        | "campaigns"
        | "publishers"
        | "webhooks"
        | "postbacks"
        | "payments"
        | "full_access"
      api_key_status: "active" | "revoked" | "expired" | "disabled"
      api_request_status:
        | "success"
        | "failed"
        | "unauthorized"
        | "forbidden"
        | "rate_limited"
        | "error"
      campaign_approval_status:
        | "pending"
        | "approved"
        | "rejected"
        | "cancelled"
      campaign_payout_type:
        | "cpa"
        | "cpl"
        | "cps"
        | "cpi"
        | "cpc"
        | "revshare"
        | "hybrid"
      campaign_publisher_status:
        | "pending"
        | "approved"
        | "rejected"
        | "suspended"
        | "revoked"
      campaign_status:
        | "draft"
        | "pending_approval"
        | "approved"
        | "paused"
        | "rejected"
        | "expired"
        | "archived"
      click_status: "valid" | "duplicate" | "blocked" | "invalid"
      conversion_status: "pending" | "approved" | "rejected" | "cancelled"
      data_retention_policy_status: "active" | "inactive"
      earning_status: "pending" | "approved" | "rejected" | "paid" | "reversed"
      email_delivery_status:
        | "queued"
        | "processing"
        | "sent"
        | "delivered"
        | "failed"
        | "bounced"
        | "opened"
        | "clicked"
        | "cancelled"
      email_template_category:
        | "authentication"
        | "publisher"
        | "advertiser"
        | "campaign"
        | "payment"
        | "withdrawal"
        | "meeting"
        | "webhook"
        | "system"
        | "marketing"
        | "other"
      email_template_status: "active" | "inactive" | "draft"
      meeting_status: "confirmed" | "rescheduled" | "cancelled" | "completed"
      notification_status: "unread" | "read" | "archived"
      notification_type:
        | "info"
        | "success"
        | "warning"
        | "error"
        | "system"
        | "campaign"
        | "publisher"
        | "payment"
        | "withdrawal"
        | "meeting"
        | "webhook"
        | "security"
      payment_method_status:
        | "active"
        | "inactive"
        | "pending_verification"
        | "rejected"
      payment_method_type: "bank_account" | "upi" | "paypal" | "other"
      postback_delivery_status:
        | "queued"
        | "processing"
        | "success"
        | "failed"
        | "retrying"
        | "cancelled"
      postback_http_method: "GET" | "POST"
      postback_status: "active" | "paused" | "disabled"
      postback_type: "campaign" | "publisher" | "global"
      publisher_invoice_status:
        | "draft"
        | "submitted"
        | "under_review"
        | "approved"
        | "rejected"
        | "paid"
        | "cancelled"
      publisher_payout_status:
        | "pending"
        | "processing"
        | "paid"
        | "failed"
        | "reversed"
        | "cancelled"
      rate_limit_scope: "global" | "user" | "api_key" | "ip" | "endpoint"
      rate_limit_status: "active" | "disabled"
      security_action_type:
        | "investigate"
        | "assign"
        | "unassign"
        | "revoke_session"
        | "disable_account"
        | "enable_account"
        | "block_ip"
        | "unblock_ip"
        | "reset_credentials"
        | "dismiss"
        | "resolve"
        | "escalate"
        | "other"
      security_event_severity: "low" | "medium" | "high" | "critical"
      security_event_status: "open" | "investigating" | "resolved" | "dismissed"
      system_setting_status: "active" | "inactive"
      system_setting_type: "string" | "number" | "boolean" | "json"
      tracking_link_status: "active" | "paused" | "disabled"
      transaction_direction: "credit" | "debit"
      transaction_status:
        | "pending"
        | "completed"
        | "failed"
        | "reversed"
        | "cancelled"
      transaction_type:
        | "earning"
        | "withdrawal"
        | "payment"
        | "bonus"
        | "adjustment"
        | "reversal"
        | "refund"
      webhook_delivery_status:
        | "queued"
        | "processing"
        | "success"
        | "failed"
        | "timeout"
        | "retrying"
        | "cancelled"
      webhook_endpoint_status: "active" | "paused" | "disabled"
      webhook_event_status:
        | "queued"
        | "processing"
        | "completed"
        | "failed"
        | "retrying"
        | "cancelled"
      withdrawal_status:
        | "pending"
        | "under_review"
        | "approved"
        | "processing"
        | "paid"
        | "rejected"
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      account_type: ["publisher", "advertiser", "influencer"],
      activity_action: [
        "create",
        "update",
        "delete",
        "approve",
        "reject",
        "suspend",
        "activate",
        "pause",
        "resume",
        "login",
        "logout",
        "view",
        "export",
        "import",
        "send",
        "retry",
        "process",
        "complete",
        "cancel",
        "other",
      ],
      admin_audit_export_status: [
        "queued",
        "processing",
        "completed",
        "failed",
        "cancelled",
        "expired",
      ],
      admin_export_download_status: [
        "available",
        "downloaded",
        "expired",
        "revoked",
      ],
      admin_ip_block_event_type: [
        "blocked",
        "matched",
        "expired",
        "removed",
        "attempted",
        "bypassed",
      ],
      admin_ip_block_status: ["active", "expired", "removed"],
      admin_job_dead_letter_action_type: [
        "investigate",
        "requeue",
        "retry",
        "resolve",
        "discard",
        "restore",
        "escalate",
        "other",
      ],
      admin_job_dead_letter_status: [
        "pending",
        "investigating",
        "requeued",
        "resolved",
        "discarded",
      ],
      admin_job_execution_status: [
        "queued",
        "processing",
        "completed",
        "failed",
        "retrying",
        "cancelled",
        "timeout",
      ],
      admin_job_log_level: ["debug", "info", "warning", "error", "critical"],
      admin_job_queue_alert_rule_status: ["active", "paused", "disabled"],
      admin_job_queue_alert_severity: ["info", "warning", "critical"],
      admin_job_queue_alert_status: [
        "active",
        "acknowledged",
        "resolved",
        "dismissed",
      ],
      admin_job_queue_attempt_status: [
        "processing",
        "completed",
        "failed",
        "timeout",
        "cancelled",
      ],
      admin_job_queue_item_status: [
        "queued",
        "processing",
        "completed",
        "failed",
        "retrying",
        "delayed",
        "cancelled",
        "dead_letter",
      ],
      admin_job_queue_metric_period: ["minute", "hour", "day", "week", "month"],
      admin_job_queue_status: ["active", "paused", "disabled"],
      admin_job_schedule_status: ["active", "paused", "disabled"],
      admin_job_worker_assignment_action: [
        "assigned",
        "updated",
        "paused",
        "resumed",
        "revoked",
        "reassigned",
      ],
      admin_job_worker_health_status: [
        "healthy",
        "degraded",
        "unhealthy",
        "offline",
      ],
      admin_job_worker_metric_period: [
        "minute",
        "hour",
        "day",
        "week",
        "month",
      ],
      admin_job_worker_status: [
        "online",
        "idle",
        "busy",
        "draining",
        "offline",
        "disabled",
      ],
      admin_login_attempt_status: [
        "success",
        "failed",
        "blocked",
        "rate_limited",
      ],
      admin_permission_status: ["active", "inactive"],
      admin_retention_execution_status: [
        "queued",
        "processing",
        "completed",
        "failed",
        "cancelled",
      ],
      admin_retention_log_action: [
        "scan",
        "archive",
        "delete",
        "skip",
        "error",
        "hold",
        "complete",
      ],
      admin_role_status: ["active", "inactive"],
      admin_session_status: ["active", "expired", "revoked"],
      advertiser_billing_status: [
        "draft",
        "pending",
        "approved",
        "paid",
        "overdue",
        "cancelled",
        "refunded",
      ],
      advertiser_payment_method: [
        "bank_transfer",
        "upi",
        "card",
        "net_banking",
        "payment_gateway",
        "cash",
        "other",
      ],
      advertiser_payment_status: [
        "pending",
        "processing",
        "completed",
        "failed",
        "refunded",
        "cancelled",
      ],
      api_key_scope: [
        "read",
        "write",
        "tracking",
        "reporting",
        "campaigns",
        "publishers",
        "webhooks",
        "postbacks",
        "payments",
        "full_access",
      ],
      api_key_status: ["active", "revoked", "expired", "disabled"],
      api_request_status: [
        "success",
        "failed",
        "unauthorized",
        "forbidden",
        "rate_limited",
        "error",
      ],
      campaign_approval_status: [
        "pending",
        "approved",
        "rejected",
        "cancelled",
      ],
      campaign_payout_type: [
        "cpa",
        "cpl",
        "cps",
        "cpi",
        "cpc",
        "revshare",
        "hybrid",
      ],
      campaign_publisher_status: [
        "pending",
        "approved",
        "rejected",
        "suspended",
        "revoked",
      ],
      campaign_status: [
        "draft",
        "pending_approval",
        "approved",
        "paused",
        "rejected",
        "expired",
        "archived",
      ],
      click_status: ["valid", "duplicate", "blocked", "invalid"],
      conversion_status: ["pending", "approved", "rejected", "cancelled"],
      data_retention_policy_status: ["active", "inactive"],
      earning_status: ["pending", "approved", "rejected", "paid", "reversed"],
      email_delivery_status: [
        "queued",
        "processing",
        "sent",
        "delivered",
        "failed",
        "bounced",
        "opened",
        "clicked",
        "cancelled",
      ],
      email_template_category: [
        "authentication",
        "publisher",
        "advertiser",
        "campaign",
        "payment",
        "withdrawal",
        "meeting",
        "webhook",
        "system",
        "marketing",
        "other",
      ],
      email_template_status: ["active", "inactive", "draft"],
      meeting_status: ["confirmed", "rescheduled", "cancelled", "completed"],
      notification_status: ["unread", "read", "archived"],
      notification_type: [
        "info",
        "success",
        "warning",
        "error",
        "system",
        "campaign",
        "publisher",
        "payment",
        "withdrawal",
        "meeting",
        "webhook",
        "security",
      ],
      payment_method_status: [
        "active",
        "inactive",
        "pending_verification",
        "rejected",
      ],
      payment_method_type: ["bank_account", "upi", "paypal", "other"],
      postback_delivery_status: [
        "queued",
        "processing",
        "success",
        "failed",
        "retrying",
        "cancelled",
      ],
      postback_http_method: ["GET", "POST"],
      postback_status: ["active", "paused", "disabled"],
      postback_type: ["campaign", "publisher", "global"],
      publisher_invoice_status: [
        "draft",
        "submitted",
        "under_review",
        "approved",
        "rejected",
        "paid",
        "cancelled",
      ],
      publisher_payout_status: [
        "pending",
        "processing",
        "paid",
        "failed",
        "reversed",
        "cancelled",
      ],
      rate_limit_scope: ["global", "user", "api_key", "ip", "endpoint"],
      rate_limit_status: ["active", "disabled"],
      security_action_type: [
        "investigate",
        "assign",
        "unassign",
        "revoke_session",
        "disable_account",
        "enable_account",
        "block_ip",
        "unblock_ip",
        "reset_credentials",
        "dismiss",
        "resolve",
        "escalate",
        "other",
      ],
      security_event_severity: ["low", "medium", "high", "critical"],
      security_event_status: ["open", "investigating", "resolved", "dismissed"],
      system_setting_status: ["active", "inactive"],
      system_setting_type: ["string", "number", "boolean", "json"],
      tracking_link_status: ["active", "paused", "disabled"],
      transaction_direction: ["credit", "debit"],
      transaction_status: [
        "pending",
        "completed",
        "failed",
        "reversed",
        "cancelled",
      ],
      transaction_type: [
        "earning",
        "withdrawal",
        "payment",
        "bonus",
        "adjustment",
        "reversal",
        "refund",
      ],
      webhook_delivery_status: [
        "queued",
        "processing",
        "success",
        "failed",
        "timeout",
        "retrying",
        "cancelled",
      ],
      webhook_endpoint_status: ["active", "paused", "disabled"],
      webhook_event_status: [
        "queued",
        "processing",
        "completed",
        "failed",
        "retrying",
        "cancelled",
      ],
      withdrawal_status: [
        "pending",
        "under_review",
        "approved",
        "processing",
        "paid",
        "rejected",
      ],
    },
  },
} as const
