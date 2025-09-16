import { useState } from 'react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { useTracks, Track } from '@/hooks/useTracks';
import { useToast } from '@/hooks/use-toast';

interface DeleteTrackDialogProps {
  track: Track | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onDeleted: () => void;
}

export default function DeleteTrackDialog({ 
  track, 
  open, 
  onOpenChange, 
  onDeleted 
}: DeleteTrackDialogProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  const { deleteTrack } = useTracks();
  const { toast } = useToast();

  const handleDelete = async () => {
    if (!track) return;
    
    setIsDeleting(true);
    
    try {
      await deleteTrack(track.id);
      toast({
        title: "Track deleted",
        description: `"${track.name}" has been removed from your map.`,
      });
      onOpenChange(false);
      onDeleted();
    } catch (error) {
      console.error('Delete error:', error);
      toast({
        title: "Delete failed",
        description: "There was an error deleting the track. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsDeleting(false);
    }
  };

  if (!track) return null;

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="z-[9999] bg-background border shadow-lg">
      <AlertDialogHeader>
        <AlertDialogTitle>Delete Track</AlertDialogTitle>
        <AlertDialogDescription>
          Are you sure you want to delete "{track.name}"? This action cannot be undone and will permanently remove the track from your map.
        </AlertDialogDescription>
      </AlertDialogHeader>
      <AlertDialogFooter>
        <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>
        <AlertDialogAction
          onClick={handleDelete}
          disabled={isDeleting}
          className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
        >
          {isDeleting ? 'Deleting...' : 'Delete Track'}
        </AlertDialogAction>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
  );
}