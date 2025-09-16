import { useEffect, useRef, useState } from 'react';
import { Map as LeafletMap, TileLayer, LatLngBounds, Marker, DivIcon } from 'leaflet';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { HoverCard, HoverCardContent, HoverCardTrigger } from '@/components/ui/hover-card';
import { useAuth } from '@/hooks/useAuth';
import { useTracks, Track } from '@/hooks/useTracks';
import { useToast } from '@/hooks/use-toast';
import { Upload, Filter, MapPin, LogOut, Mountain, Route, Settings, Bike, TreePine, Footprints, User, Check } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Checkbox } from '@/components/ui/checkbox';
import UploadModal from './UploadModal';
import TrackDetailsModal from './TrackDetailsModal';
import DeleteTrackDialog from './DeleteTrackDialog';

// Import Leaflet CSS
import 'leaflet/dist/leaflet.css';

// Fix for default markers
import L from 'leaflet';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

// Fix default icon
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

type FilterState = 'all' | 'done' | 'wish';

export default function MapInterface() {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<LeafletMap | null>(null);
  const markersRef = useRef<{ [key: string]: Marker }>({}); 
  const gpxLayersRef = useRef<{ [key: string]: any }>({});
  const [filter, setFilter] = useState<FilterState>('all');
  const [typeFilters, setTypeFilters] = useState<{ [key: string]: boolean }>({
    trail: true,
    bike: true,
    hike: true
  });
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [selectedTrack, setSelectedTrack] = useState<Track | null>(null);
  const [highlightedTrack, setHighlightedTrack] = useState<string | null>(null);
  const [previewTrack, setPreviewTrack] = useState<Track | null>(null);
  const [deleteTrack, setDeleteTrack] = useState<Track | null>(null);
  
  const { user, signOut } = useAuth();
  const { tracks, loading, refetch } = useTracks();
  const { toast } = useToast();

  // Initialize map
  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    // Create map
    const map = new LeafletMap(mapRef.current, {
      center: [54.5260, 15.2551], // Europe center
      zoom: 4,
      zoomControl: true,
    });

    // Add OpenStreetMap tiles
    new TileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      maxZoom: 18,
    }).addTo(map);

    mapInstanceRef.current = map;

    // Cleanup
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // Create custom marker icons for different track types and statuses
  const createMarkerIcon = (status: 'done' | 'wish', track_type: string) => {
    const statusColor = status === 'done' ? '#FF0000' : '#003CFF'; // Red for completed, Blue for wishlist
    const getIcon = (type: string) => {
      switch(type) {
        case 'bike': return '🚴';
        case 'hike': return '🥾';
        case 'trail': return '🏃';
        default: return '📍';
      }
    };

    return new DivIcon({
      className: 'custom-marker',
      html: `
        <div style="
          background: ${statusColor}; 
          width: 32px; 
          height: 32px; 
          border-radius: 50%; 
          display: flex; 
          align-items: center; 
          justify-content: center;
          color: white;
          font-size: 14px;
          border: 3px solid white;
          box-shadow: 0 2px 8px rgba(0,0,0,0.3);
        ">
          ${getIcon(track_type)}
        </div>
      `,
      iconSize: [32, 32],
      iconAnchor: [16, 16]
    });
  };

  // Parse GPX and extract coordinates
  const parseGPXCoordinates = async (gpxContent: string): Promise<[number, number][]> => {
    try {
      const parser = new DOMParser();
      const doc = parser.parseFromString(gpxContent, 'text/xml');
      const trackPoints = doc.querySelectorAll('trkpt');
      
      const coordinates: [number, number][] = [];
      trackPoints.forEach(point => {
        const lat = parseFloat(point.getAttribute('lat') || '0');
        const lng = parseFloat(point.getAttribute('lon') || '0');
        if (lat && lng) {
          coordinates.push([lat, lng]);
        }
      });
      
      return coordinates;
    } catch (error) {
      console.error('Error parsing GPX:', error);
      return [];
    }
  };

  // Get track center point for marker placement
  const getTrackCenter = (coordinates: [number, number][]): [number, number] => {
    if (coordinates.length === 0) return [40.7128, -74.0060]; // Default to NYC
    
    const latSum = coordinates.reduce((sum, coord) => sum + coord[0], 0);
    const lngSum = coordinates.reduce((sum, coord) => sum + coord[1], 0);
    
    return [latSum / coordinates.length, lngSum / coordinates.length];
  };

  // Render tracks on map with proper GPX parsing and markers
  useEffect(() => {
    if (!mapInstanceRef.current || loading) return;

    const map = mapInstanceRef.current;
    
    // Clear existing markers and GPX layers
    Object.values(markersRef.current).forEach(marker => map.removeLayer(marker));
    Object.values(gpxLayersRef.current).forEach(layer => map.removeLayer(layer));
    markersRef.current = {};
    gpxLayersRef.current = {};

    // Filter tracks based on current filter and type filters
    const filteredTracks = tracks.filter(track => {
      const statusMatch = filter === 'all' || track.status === filter;
      const typeMatch = typeFilters[track.track_type || 'trail'];
      return statusMatch && typeMatch;
    });

    // Process each track
    filteredTracks.forEach(async (track) => {
      try {
        if (track.gpx_data?.content) {
          const coordinates = await parseGPXCoordinates(track.gpx_data.content);
          
          if (coordinates.length > 0) {
            const center = getTrackCenter(coordinates);
            
            // Create marker
            const marker = new Marker(center, {
              icon: createMarkerIcon(track.status, track.track_type)
            }).addTo(map);
            
            // Add click handler for highlighting and showing preview
            marker.on('click', () => {
              setHighlightedTrack(track.id);
              setPreviewTrack(track);
            });
            
            // Create simple popup for preview with View Details button
            marker.bindPopup(`
              <div style="min-width: 200px; padding: 8px;">
                <h3 style="margin: 0 0 8px 0; font-weight: 600; color: #333;">${track.name}</h3>
                ${track.title ? `<p style="margin: 0 0 4px 0; font-size: 14px; color: #666;">${track.title}</p>` : ''}
                <div style="display: flex; align-items: center; gap: 8px; margin: 4px 0;">
                  <span style="font-size: 12px; color: #888;">Type:</span>
                  <span style="font-size: 12px; text-transform: capitalize;">${track.track_type}</span>
                </div>
                <div style="display: flex; align-items: center; gap: 8px; margin: 4px 0;">
                  <span style="font-size: 12px; color: #888;">Status:</span>
                  <span style="font-size: 12px; background: ${track.status === 'done' ? '#22c55e' : '#3b82f6'}; color: white; padding: 2px 6px; border-radius: 12px;">
                    ${track.status === 'done' ? 'Completed' : 'Wishlist'}
                  </span>
                </div>
                ${track.completion_date ? `
                  <div style="display: flex; align-items: center; gap: 8px; margin: 4px 0;">
                    <span style="font-size: 12px; color: #888;">Completed:</span>
                    <span style="font-size: 12px;">${new Date(track.completion_date).toLocaleDateString()}</span>
                  </div>
                ` : ''}
                <button 
                  onclick="window.selectTrack('${track.id}')" 
                  style="
                    margin-top: 8px; 
                    padding: 6px 12px; 
                    background: #3b82f6; 
                    color: white; 
                    border: none; 
                    border-radius: 4px; 
                    cursor: pointer;
                    font-size: 12px;
                    width: 100%;
                  "
                >
                  View Details
                </button>
              </div>
            `);
            
            markersRef.current[track.id] = marker;
            
            // Create GPX polyline (shown only when zoomed in)
            const isHighlighted = highlightedTrack === track.id;
            const polyline = L.polyline(coordinates, {
              color: track.status === 'done' ? '#FF0000' : '#003CFF',
              weight: isHighlighted ? 5 : 3,
              opacity: isHighlighted ? 1 : (highlightedTrack ? 0.5 : 0.8)
            });
            
            // Bring highlighted track to front
            if (isHighlighted) {
              polyline.bringToFront();
            }
            
            gpxLayersRef.current[track.id] = polyline;
            
            // Add polyline if zoomed in enough (lowered zoom threshold for better preview)
            if (map.getZoom() >= 7) {
              polyline.addTo(map);
            }
          }
        }
      } catch (error) {
        console.error('Error processing track:', track.name, error);
        
        // Fallback: create marker at default location
        const defaultLat = 40.7128 + (Math.random() - 0.5) * 20;
        const defaultLng = -74.0060 + (Math.random() - 0.5) * 40;
        
        const marker = new Marker([defaultLat, defaultLng], {
          icon: createMarkerIcon(track.status, track.track_type)
        }).addTo(map);
        
        marker.bindPopup(`
          <div style="padding: 8px;">
            <h3 style="margin: 0 0 8px 0; font-weight: 600;">${track.name}</h3>
            <p style="margin: 0; font-size: 12px; color: #666;">GPX data not available</p>
            <button onclick="window.selectTrack('${track.id}')" style="margin-top: 8px; padding: 6px 12px; background: #3b82f6; color: white; border: none; border-radius: 4px; cursor: pointer; font-size: 12px;">
              View Details
            </button>
          </div>
        `);
        
        markersRef.current[track.id] = marker;
      }
    });

  }, [tracks, filter, typeFilters, highlightedTrack, loading]);

  // Handle zoom changes to show/hide GPX polylines
  useEffect(() => {
    if (!mapInstanceRef.current) return;
    
    const map = mapInstanceRef.current;
    
    const handleZoomEnd = () => {
      const currentZoom = map.getZoom();
      
      Object.values(gpxLayersRef.current).forEach(layer => {
        if (currentZoom >= 7) {
          if (!map.hasLayer(layer)) {
            layer.addTo(map);
          }
        } else {
          if (map.hasLayer(layer)) {
            map.removeLayer(layer);
          }
        }
      });
    };
    
    map.on('zoomend', handleZoomEnd);
    
    return () => {
      map.off('zoomend', handleZoomEnd);
    };
  }, [tracks]);

  // Global function to handle track selection from map popups
  useEffect(() => {
    (window as any).selectTrack = (trackId: string) => {
      const track = tracks.find(t => t.id === trackId);
      if (track) {
        setSelectedTrack(track);
      }
    };
    
    return () => {
      delete (window as any).selectTrack;
    };
  }, [tracks]);

  const handleSignOut = async () => {
    const { error } = await signOut();
    if (error) {
      toast({
        title: "Error signing out",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const getFilteredTracksCount = (filterType: FilterState) => {
    if (filterType === 'all') return tracks.length;
    return tracks.filter(track => track.status === filterType).length;
  };

  const toggleTypeFilter = (type: string) => {
    setTypeFilters(prev => ({
      ...prev,
      [type]: !prev[type]
    }));
  };

  return (
    <div className="h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border shadow-panel px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary rounded-lg">
            <MapPin className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">Mappy</h1>
            <p className="text-sm text-muted-foreground">Your Personal Adventure Journal</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Upload Button */}
          <Button
            variant="map"
            size="default"
            onClick={() => setUploadModalOpen(true)}
          >
            <Upload className="w-4 h-4" />
            Upload GPX
          </Button>

          {/* User Menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="icon">
                <Settings className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="z-[9999]">
              <DropdownMenuItem onClick={handleSignOut}>
                <LogOut className="w-4 h-4 mr-2" />
                Sign Out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex">
        {/* Sidebar */}
        <div className="w-80 bg-card border-r border-border shadow-panel flex flex-col">
          {/* Filter Controls */}
          <div className="p-4 border-b border-border">
            <h2 className="text-lg font-semibold mb-3 flex items-center gap-2">
              <Filter className="w-5 h-5" />
              Track Filters
            </h2>
            <div className="space-y-2">
              <Button
                variant={filter === 'all' ? 'default' : 'outline'}
                className="w-full justify-between"
                onClick={() => setFilter('all')}
              >
                <span>All Tracks</span>
                <Badge variant="secondary">{getFilteredTracksCount('all')}</Badge>
              </Button>
              <Button
                variant={filter === 'done' ? 'track' : 'outline'}
                className="w-full justify-between"
                onClick={() => setFilter('done')}
              >
                <span className="flex items-center gap-2">
                  <Mountain className="w-4 h-4" />
                  Completed
                </span>
                <Badge variant="secondary">{getFilteredTracksCount('done')}</Badge>
              </Button>
              <Button
                variant={filter === 'wish' ? 'wish' : 'outline'}
                className="w-full justify-between"
                onClick={() => setFilter('wish')}
              >
                <span className="flex items-center gap-2">
                  <Route className="w-4 h-4" />
                  Wishlist
                </span>
                <Badge variant="secondary">{getFilteredTracksCount('wish')}</Badge>
              </Button>
            </div>
            
            {/* Track Type Filters */}
            <div className="mt-4 pt-4 border-t border-border">
              <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
                <Filter className="w-4 h-4" />
                Activity Types
              </h3>
              <div className="space-y-2">
                {['trail', 'bike', 'hike'].map((type) => (
                  <div key={type} className="flex items-center space-x-2">
                    <Checkbox
                      id={type}
                      checked={typeFilters[type]}
                      onCheckedChange={() => toggleTypeFilter(type)}
                    />
                    <label
                      htmlFor={type}
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 flex items-center gap-2 capitalize cursor-pointer"
                    >
                      {type === 'trail' && <TreePine className="w-4 h-4" />}
                      {type === 'bike' && <Bike className="w-4 h-4" />}
                      {type === 'hike' && <Footprints className="w-4 h-4" />}
                      {type}
                    </label>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Track List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {loading ? (
              <div className="text-center text-muted-foreground py-8">
                Loading tracks...
              </div>
            ) : tracks.length === 0 ? (
              <div className="text-center py-8">
                <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
                <h3 className="font-semibold text-foreground mb-2">No tracks yet</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Upload your first GPX file to start mapping your adventures
                </p>
                <Button variant="map" onClick={() => setUploadModalOpen(true)}>
                  <Upload className="w-4 h-4 mr-2" />
                  Upload GPX
                </Button>
              </div>
            ) : (
              tracks
                .filter(track => {
                  const statusMatch = filter === 'all' || track.status === filter;
                  const typeMatch = typeFilters[track.track_type || 'trail'];
                  return statusMatch && typeMatch;
                })
                .map((track) => (
                  <Card
                    key={track.id}
                    className={`p-3 cursor-pointer hover:shadow-md transition-shadow ${
                      highlightedTrack === track.id ? 'ring-2 ring-primary' : ''
                    }`}
                    onClick={() => {
                      setHighlightedTrack(track.id);
                      setPreviewTrack(track);
                      // Open the popup for this track with a small delay to ensure marker is ready
                      setTimeout(() => {
                        const marker = markersRef.current[track.id];
                        if (marker) {
                          marker.openPopup();
                        }
                      }, 100);
                    }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-medium text-sm text-foreground">{track.name}</h3>
                      <Badge
                        variant={track.status === 'done' ? 'default' : 'secondary'}
                        className={track.status === 'done' ? 'bg-track-done' : 'bg-track-wish'}
                      >
                        {track.status === 'done' ? 'Done' : 'Wish'}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Added {new Date(track.created_at).toLocaleDateString()}
                    </p>
                  </Card>
                ))
            )}
          </div>
        </div>

        {/* Map */}
        <div className="flex-1 relative">
          <div ref={mapRef} className="w-full h-full" />
        </div>
      </div>

      {/* Modals */}
      <UploadModal
        open={uploadModalOpen}
        onClose={() => {
          setUploadModalOpen(false);
          refetch(); // Refresh tracks after upload
        }}
      />
      
      {selectedTrack && (
        <TrackDetailsModal
          track={selectedTrack}
          open={!!selectedTrack}
          onClose={() => setSelectedTrack(null)}
          onDelete={(track) => setDeleteTrack(track)}
          onStatusChanged={() => refetch()}
        />
      )}
      
      <DeleteTrackDialog
        track={deleteTrack}
        open={!!deleteTrack}
        onOpenChange={(open) => !open && setDeleteTrack(null)}
        onDeleted={() => {
          setDeleteTrack(null);
          refetch(); // Refresh tracks after deletion
        }}
      />
    </div>
  );
}