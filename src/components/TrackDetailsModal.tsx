import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Track, useTracks } from '@/hooks/useTracks';
import { useToast } from '@/hooks/use-toast';
import { 
  Mountain, 
  Route, 
  Calendar, 
  Trash2, 
  RotateCcw,
  MapPin,
  Bike,
  TreePine,
  Footprints,
  FileText,
  CalendarCheck
} from 'lucide-react';

interface TrackDetailsModalProps {
  track: Track;
  open: boolean;
  onClose: () => void;
  onDelete: (track: Track) => void;
  onStatusChanged?: () => void;
}

export default function TrackDetailsModal({ track, open, onClose, onDelete, onStatusChanged }: TrackDetailsModalProps) {
  const [isChangingStatus, setIsChangingStatus] = useState(false);
  
  const { updateTrackStatus } = useTracks();
  const { toast } = useToast();

  const handleStatusChange = async () => {
    setIsChangingStatus(true);
    const newStatus = track.status === 'done' ? 'wish' : 'done';
    
    try {
      await updateTrackStatus(track.id, newStatus);
      toast({
        title: "Track status updated",
        description: `"${track.name}" has been moved to ${newStatus === 'done' ? 'completed' : 'wishlist'}.`,
      });
      onStatusChanged?.(); // Trigger parent to refresh tracks
      onClose();
    } catch (error) {
      toast({
        title: "Update failed",
        description: "There was an error updating the track status.",
        variant: "destructive",
      });
    } finally {
      setIsChangingStatus(false);
    }
  };

  const handleDeleteClick = () => {
    onClose(); // Close this modal first
    onDelete(track); // Then trigger delete dialog
  };


  return (
    <>
      <Dialog open={open} onOpenChange={onClose}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3">
              <div className={`p-2 rounded-lg ${track.status === 'done' ? 'bg-track-done' : 'bg-track-wish'}`}>
                {track.status === 'done' ? (
                  <Mountain className="w-5 h-5 text-white" />
                ) : (
                  <Route className="w-5 h-5 text-white" />
                )}
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-semibold">{track.name}</h2>
                <Badge
                  variant={track.status === 'done' ? 'default' : 'secondary'}
                  className={`mt-1 ${track.status === 'done' ? 'bg-track-done' : 'bg-track-wish'}`}
                >
                  {track.status === 'done' ? 'Completed' : 'Wishlist'}
                </Badge>
              </div>
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4">
            {/* Track Information */}
            <div className="space-y-3">
              {track.title && (
                <div className="flex items-center gap-3 text-sm">
                  <FileText className="w-4 h-4 text-muted-foreground" />
                  <span className="font-medium">{track.title}</span>
                </div>
              )}
              
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                {track.track_type === 'trail' && <TreePine className="w-4 h-4" />}
                {track.track_type === 'bike' && <Bike className="w-4 h-4" />}
                {track.track_type === 'hike' && <Footprints className="w-4 h-4" />}
                <span className="capitalize">{track.track_type}</span>
              </div>

              {track.completion_date && (
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <CalendarCheck className="w-4 h-4" />
                  <span>Completed on {new Date(track.completion_date).toLocaleDateString()}</span>
                </div>
              )}
              
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Calendar className="w-4 h-4" />
                <span>Added on {new Date(track.created_at).toLocaleDateString()}</span>
              </div>
              
              {track.updated_at !== track.created_at && (
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <RotateCcw className="w-4 h-4" />
                  <span>Last updated {new Date(track.updated_at).toLocaleDateString()}</span>
                </div>
              )}
            </div>

            {/* Notes */}
            {track.notes && (
              <div className="p-4 bg-muted rounded-lg">
                <h4 className="text-sm font-medium mb-2">Notes</h4>
                <p className="text-sm text-muted-foreground whitespace-pre-wrap">{track.notes}</p>
              </div>
            )}

            {/* Track Description */}
            <div className="p-4 bg-muted rounded-lg">
              <p className="text-sm text-muted-foreground">
                {track.status === 'done' 
                  ? "This is a completed adventure that you've experienced. The memories and achievements are yours forever!"
                  : "This is on your adventure wishlist. A future journey waiting to be discovered and conquered!"
                }
              </p>
            </div>

            {/* Actions */}
            <div className="space-y-3 pt-4">
              {/* Status Change */}
              <Button
                variant={track.status === 'done' ? 'wish' : 'track'}
                className="w-full"
                onClick={handleStatusChange}
                disabled={isChangingStatus}
              >
                {isChangingStatus ? (
                  'Updating...'
                ) : track.status === 'done' ? (
                  <>
                    <Route className="w-4 h-4 mr-2" />
                    Move to Wishlist
                  </>
                ) : (
                  <>
                    <Mountain className="w-4 h-4 mr-2" />
                    Mark as Completed
                  </>
                )}
              </Button>


              {/* Delete */}
              <Button
                variant="destructive"
                className="w-full"
                onClick={handleDeleteClick}
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Delete Track
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}