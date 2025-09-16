-- Mappy Storage Policies Setup Script
-- Run this script in your Supabase SQL Editor after creating the storage bucket

-- First, create the storage bucket (if not already created)
-- You can also create this through the Supabase dashboard
INSERT INTO storage.buckets (id, name, public) 
VALUES ('gpx-files', 'gpx-files', false)
ON CONFLICT (id) DO NOTHING;

-- Storage policies for GPX files bucket
-- These policies ensure only authenticated users can access their own files

-- Policy: Users can view their own GPX files
CREATE POLICY "Users can view their own GPX files" 
ON storage.objects 
FOR SELECT 
USING (
    bucket_id = 'gpx-files' 
    AND auth.uid()::text = (storage.foldername(name))[1]
);

-- Policy: Users can upload their own GPX files
CREATE POLICY "Users can upload their own GPX files" 
ON storage.objects 
FOR INSERT 
WITH CHECK (
    bucket_id = 'gpx-files' 
    AND auth.uid()::text = (storage.foldername(name))[1]
);

-- Policy: Users can update their own GPX files
CREATE POLICY "Users can update their own GPX files" 
ON storage.objects 
FOR UPDATE 
USING (
    bucket_id = 'gpx-files' 
    AND auth.uid()::text = (storage.foldername(name))[1]
);

-- Policy: Users can delete their own GPX files
CREATE POLICY "Users can delete their own GPX files" 
ON storage.objects 
FOR DELETE 
USING (
    bucket_id = 'gpx-files' 
    AND auth.uid()::text = (storage.foldername(name))[1]
);

-- Note: Files are stored with the structure: {user_id}/{filename}
-- This ensures each user can only access their own files