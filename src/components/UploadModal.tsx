import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useTracks } from '@/hooks/useTracks';
import { useToast } from '@/hooks/use-toast';
import { Upload, Mountain, Route, Bike, TreePine, Footprints } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';

interface UploadModalProps {
  open: boolean;
  onClose: () => void;
}

export default function UploadModal({ open, onClose }: UploadModalProps) {
  const [file, setFile] = useState<File | null>(null);
  const [name, setName] = useState('');
  const [status, setStatus] = useState<'done' | 'wish'>('done');
  const [trackType, setTrackType] = useState<'trail' | 'bike' | 'hike'>('trail');
  const [title, setTitle] = useState('');
  const [notes, setNotes] = useState('');
  const [completionDate, setCompletionDate] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  
  const { uploadTrack } = useTracks();
  const { toast } = useToast();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      if (!selectedFile.name.toLowerCase().endsWith('.gpx')) {
        toast({
          title: "Invalid file type",
          description: "Please select a GPX file.",
          variant: "destructive",
        });
        return;
      }
      setFile(selectedFile);
      if (!name) {
        // Auto-generate name from filename
        const fileName = selectedFile.name.replace(/\.gpx$/i, '');
        setName(fileName);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!file || !name.trim()) {
      toast({
        title: "Missing information",
        description: "Please select a file and enter a name.",
        variant: "destructive",
      });
      return;
    }

    setIsUploading(true);
    
    try {
      await uploadTrack(
        file, 
        name.trim(), 
        status, 
        trackType,
        title.trim() || undefined,
        notes.trim() || undefined,
        completionDate || undefined
      );
      toast({
        title: "Track uploaded successfully!",
        description: `Your ${status === 'done' ? 'completed' : 'wishlist'} track "${name}" has been added to your map.`,
      });
      
      // Reset form and close modal
      resetForm();
      onClose();
    } catch (error) {
      console.error('Upload error:', error);
      toast({
        title: "Upload failed",
        description: "There was an error uploading your track. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsUploading(false);
    }
  };

  const resetForm = () => {
    setFile(null);
    setName('');
    setStatus('done');
    setTrackType('trail');
    setTitle('');
    setNotes('');
    setCompletionDate('');
  };

  const handleClose = () => {
    if (!isUploading) {
      resetForm();
      onClose();
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto bg-background border shadow-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Upload className="w-5 h-5" />
            Upload GPX Track
          </DialogTitle>
          <DialogDescription>
            Add a new track to your adventure map. Choose whether it's a completed journey or a future wish.
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* File Upload */}
          <div>
            <Label htmlFor="gpx-file">GPX File</Label>
            <Input
              id="gpx-file"
              type="file"
              accept=".gpx"
              onChange={handleFileChange}
              className="mt-1"
              disabled={isUploading}
            />
            {file && (
              <p className="text-sm text-muted-foreground mt-1">
                Selected: {file.name} ({(file.size / 1024).toFixed(1)} KB)
              </p>
            )}
          </div>

          {/* Track Name */}
          <div>
            <Label htmlFor="track-name">Track Name</Label>
            <Input
              id="track-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Mount Washington Hike"
              className="mt-1"
              disabled={isUploading}
            />
          </div>

          {/* Title */}
          <div>
            <Label htmlFor="track-title">Title (Optional)</Label>
            <Input
              id="track-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Epic mountain adventure"
              className="mt-1"
              disabled={isUploading}
            />
          </div>

          {/* Track Type */}
          <div>
            <Label htmlFor="track-type">Track Type</Label>
            <Select value={trackType} onValueChange={(value: 'trail' | 'bike' | 'hike') => setTrackType(value)}>
              <SelectTrigger className="mt-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="trail">
                  <div className="flex items-center gap-2">
                    <TreePine className="w-4 h-4" />
                    <span>Trail</span>
                  </div>
                </SelectItem>
                <SelectItem value="bike">
                  <div className="flex items-center gap-2">
                    <Bike className="w-4 h-4" />
                    <span>Bike</span>
                  </div>
                </SelectItem>
                <SelectItem value="hike">
                  <div className="flex items-center gap-2">
                    <Footprints className="w-4 h-4" />
                    <span>Hike</span>
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Status Selection */}
          <div>
            <Label htmlFor="track-status">Track Status</Label>
            <Select value={status} onValueChange={(value: 'done' | 'wish') => setStatus(value)}>
              <SelectTrigger className="mt-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="done">
                  <div className="flex items-center gap-2">
                    <Mountain className="w-4 h-4 text-track-done" />
                    <span>Completed - I've done this track</span>
                  </div>
                </SelectItem>
                <SelectItem value="wish">
                  <div className="flex items-center gap-2">
                    <Route className="w-4 h-4 text-track-wish" />
                    <span>Wishlist - I want to do this track</span>
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Completion Date (only for completed tracks) */}
          {status === 'done' && (
            <div>
              <Label htmlFor="completion-date">Completion Date</Label>
              <Input
                id="completion-date"
                type="date"
                value={completionDate}
                onChange={(e) => setCompletionDate(e.target.value)}
                className="mt-1"
                disabled={isUploading}
              />
            </div>
          )}

          {/* Notes */}
          <div>
            <Label htmlFor="track-notes">Notes (Optional)</Label>
            <Textarea
              id="track-notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add any notes about this track..."
              className="mt-1 resize-none"
              rows={3}
              disabled={isUploading}
            />
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={isUploading}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant={status === 'done' ? 'track' : 'wish'}
              disabled={!file || !name.trim() || isUploading}
              className="flex-1"
            >
              {isUploading ? 'Uploading...' : `Add ${status === 'done' ? 'Completed' : 'Wishlist'} Track`}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}