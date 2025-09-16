import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';

export interface Track {
  id: string;
  name: string;
  status: 'done' | 'wish';
  track_type: 'trail' | 'bike' | 'hike';
  title?: string;
  notes?: string;
  completion_date?: string;
  file_url: string;
  gpx_data?: any;
  created_at: string;
  updated_at: string;
}

export function useTracks() {
  const { user } = useAuth();
  const [tracks, setTracks] = useState<Track[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchTracks = async () => {
    if (!user) {
      setTracks([]);
      setLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from('tracks')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching tracks:', error);
    } else {
      // Type assertion to ensure proper typing
      const typedTracks = (data || []).map(track => ({
        ...track,
        status: track.status as 'done' | 'wish',
        track_type: ((track as any).track_type as 'trail' | 'bike' | 'hike') || 'trail'
      }));
      setTracks(typedTracks);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchTracks();
  }, [user]);

  const uploadTrack = async (
    file: File, 
    name: string, 
    status: 'done' | 'wish',
    trackType: 'trail' | 'bike' | 'hike',
    title?: string,
    notes?: string,
    completionDate?: string
  ) => {
    if (!user) throw new Error('User not authenticated');

    try {
      // Upload file to storage
      const fileExt = file.name.split('.').pop();
      const fileName = `${user.id}/${Date.now()}.${fileExt}`;
      
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('gpx-files')
        .upload(fileName, file);

      if (uploadError) throw uploadError;

      // Get public URL
      const { data: { publicUrl } } = supabase.storage
        .from('gpx-files')
        .getPublicUrl(fileName);

      // Parse GPX data (simplified for now)
      const gpxText = await file.text();
      
      // Save track to database
      const { data, error } = await supabase
        .from('tracks')
        .insert({
          name,
          status,
          track_type: trackType,
          title,
          notes,
          completion_date: completionDate,
          file_url: publicUrl,
          gpx_data: { content: gpxText }, // Store raw GPX for now
          user_id: user.id
        })
        .select()
        .single();

      if (error) throw error;

      // Refresh tracks
      fetchTracks();
      return data;
    } catch (error) {
      console.error('Error uploading track:', error);
      throw error;
    }
  };

  const updateTrackStatus = async (trackId: string, status: 'done' | 'wish') => {
    if (!user) throw new Error('User not authenticated');

    const { error } = await supabase
      .from('tracks')
      .update({ status })
      .eq('id', trackId);

    if (error) throw error;
    fetchTracks();
  };

  const deleteTrack = async (trackId: string) => {
    if (!user) throw new Error('User not authenticated');

    const track = tracks.find(t => t.id === trackId);
    if (!track) throw new Error('Track not found');

    try {
      // Delete from database first
      const { error } = await supabase
        .from('tracks')
        .delete()
        .eq('id', trackId)
        .eq('user_id', user.id);

      if (error) throw error;

      // Delete file from storage
      try {
        const urlParts = track.file_url.split('/');
        const fileName = urlParts[urlParts.length - 1];
        const folderPath = urlParts[urlParts.length - 2];
        
        if (fileName && folderPath === user.id) {
          const { error: storageError } = await supabase.storage
            .from('gpx-files')
            .remove([`${user.id}/${fileName}`]);
          
          if (storageError) {
            console.warn('Storage deletion error:', storageError);
          }
        }
      } catch (storageError) {
        console.warn('Storage cleanup failed:', storageError);
      }
      
      // Update local state immediately
      setTracks(prevTracks => prevTracks.filter(t => t.id !== trackId));
      
    } catch (error) {
      console.error('Delete track error:', error);
      throw error;
    }
  };

  return {
    tracks,
    loading,
    uploadTrack,
    updateTrackStatus,
    deleteTrack,
    refetch: fetchTracks
  };
}