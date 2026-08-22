import React, { useState } from 'react';
import { 
  Camera, 
  Upload, 
  Check, 
  Trash2, 
  Layers, 
  Eye, 
  AlertCircle, 
  Sparkles,
  Plus
} from 'lucide-react';
import { CarBlueprintCanvas } from './CarBlueprintCanvas';
import { DamageMarker, JobPhoto } from '../../types';
import { CameraCaptureModal } from '../Common/CameraCaptureModal';

interface Step3Props {
  damageMarkers: DamageMarker[];
  onAddMarker: (marker: Omit<DamageMarker, 'id' | 'createdAt'>) => void;
  onRemoveMarker: (markerId: string) => void;
  photos: JobPhoto[];
  onAddPhoto: (photo: Omit<JobPhoto, 'id' | 'timestamp' | 'uploadedBy'>) => void;
  onRemovePhoto: (photoId: string) => void;
}

const PHOTO_ZONES = [
  { id: 'Front Bonnet & Bumper', label: 'Bonnet / Front Clip', defaultImg: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=500&auto=format&fit=crop&q=80' },
  { id: 'Left Flank & Doors', label: 'Driver Left Side', defaultImg: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=500&auto=format&fit=crop&q=80' },
  { id: 'Right Flank & Doors', label: 'Passenger Right Side', defaultImg: 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=500&auto=format&fit=crop&q=80' },
  { id: 'Roof & Sunroof', label: 'Roof / Glass Top', defaultImg: 'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?w=500&auto=format&fit=crop&q=80' },
  { id: 'Trunk & Rear Diffuser', label: 'Trunk / Rear Clip', defaultImg: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=500&auto=format&fit=crop&q=80' },
  { id: 'Interior Cluster & Seats', label: 'Interior Cabin', defaultImg: 'https://images.unsplash.com/photo-1563720223185-11003d516935?w=500&auto=format&fit=crop&q=80' },
  { id: 'Wheels & Calipers', label: 'Wheels / Barrels', defaultImg: 'https://images.unsplash.com/photo-1555353540-64580b51c258?w=500&auto=format&fit=crop&q=80' }
];

export const Step3VisualInspection: React.FC<Step3Props> = ({
  damageMarkers,
  onAddMarker,
  onRemoveMarker,
  photos,
  onAddPhoto,
  onRemovePhoto
}) => {
  const [activeTab, setActiveTab] = useState<'diagram' | 'photos'>('diagram');
  const [activeCameraZone, setActiveCameraZone] = useState<string | null>(null);

  const handleOpenLiveCamera = (zoneName: string) => {
    setActiveCameraZone(zoneName);
  };

  const handleSimulateCapture = (zoneName: string, sampleUrl: string) => {
    onAddPhoto({
      zone: zoneName,
      stage: 'before',
      url: sampleUrl,
      caption: `Intake condition snapshot of ${zoneName}`
    });
  };

  const handleCustomFileUpload = (zoneName: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          onAddPhoto({
            zone: zoneName,
            stage: 'before',
            url: event.target.result as string,
            caption: `Uploaded photo: ${file.name}`
          });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-6">
      {/* Sub-Tabs: Blueprint Diagram vs Camera Photo Intake */}
      <div className="flex p-1.5 rounded-2xl bg-slate-950/80 border border-slate-800">
        <button
          type="button"
          onClick={() => setActiveTab('diagram')}
          className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center space-x-2 ${
            activeTab === 'diagram'
              ? 'bg-cyan-500 text-white shadow-lg shadow-cyan-500/20'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>Interactive Damage Map ({damageMarkers.length} Tagged)</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('photos')}
          className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center space-x-2 ${
            activeTab === 'photos'
              ? 'bg-cyan-500 text-white shadow-lg shadow-cyan-500/20'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Camera className="w-4 h-4" />
          <span>One-Tap Photo Slots ({photos.length} Captured)</span>
        </button>
      </div>

      {activeTab === 'diagram' ? (
        <div className="space-y-4">
          <CarBlueprintCanvas
            markers={damageMarkers}
            onAddMarker={onAddMarker}
            onRemoveMarker={onRemoveMarker}
          />
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center space-x-1.5">
                <Camera className="w-4 h-4 text-cyan-400" />
                <span>Panel Photo Intake Grid</span>
              </h4>
              <p className="text-xs text-slate-400 mt-0.5">
                One-tap camera slots for fast floor check-in before wash or prep
              </p>
            </div>
            <span className="text-xs font-bold text-cyan-400 px-2 py-1 rounded-lg bg-cyan-500/10 border border-cyan-500/20">
              {photos.length} of {PHOTO_ZONES.length} Logged
            </span>
          </div>

          {/* Grid of Photo Zones */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PHOTO_ZONES.map(zone => {
              const existingPhoto = photos.find(p => p.zone === zone.id);

              return (
                <div 
                  key={zone.id}
                  className={`p-3.5 rounded-2xl border transition-all overflow-hidden flex flex-col justify-between ${
                    existingPhoto 
                      ? 'bg-slate-900/90 border-emerald-500/40 ring-1 ring-emerald-500/20' 
                      : 'bg-slate-900/50 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-200 truncate">
                      {zone.label}
                    </span>
                    {existingPhoto ? (
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-semibold flex items-center space-x-1">
                        <Check className="w-3 h-3" />
                        <span>Captured</span>
                      </span>
                    ) : (
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-400">
                        Pending
                      </span>
                    )}
                  </div>

                  {/* Thumbnail Preview or Camera Trigger */}
                  <div className="relative aspect-[16/9] rounded-xl overflow-hidden bg-slate-950 border border-slate-800/80 mb-3 flex items-center justify-center group">
                    {existingPhoto ? (
                      <>
                        <img 
                          src={existingPhoto.url} 
                          alt={zone.label} 
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-2">
                          <button
                            type="button"
                            onClick={() => onRemovePhoto(existingPhoto.id)}
                            className="p-2 rounded-xl bg-red-500/80 text-white hover:bg-red-600 transition-colors"
                            title="Delete photo"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </>
                    ) : (
                      <div className="text-center p-3">
                        <Camera className="w-8 h-8 text-slate-600 mx-auto mb-1.5 group-hover:text-cyan-400 group-hover:scale-110 transition-all" />
                        <span className="text-[11px] text-slate-500 block">Tap capture or upload</span>
                      </div>
                    )}
                  </div>

                  {/* Actions Bar */}
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => handleOpenLiveCamera(zone.id)}
                      className="flex-1 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-400 hover:to-yellow-500 text-slate-950 text-[11px] font-bold shadow flex items-center justify-center space-x-1.5 active:scale-95 transition-transform"
                    >
                      <Camera className="w-3.5 h-3.5" />
                      <span>{existingPhoto ? 'Live Re-Snap' : 'Live Camera'}</span>
                    </button>

                    <label className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer transition-colors flex items-center justify-center" title="Upload from gallery">
                      <Upload className="w-3.5 h-3.5" />
                      <input 
                        type="file" 
                        accept="image/*"
                        capture="environment"
                        onChange={(e) => handleCustomFileUpload(zone.id, e)}
                        className="hidden" 
                      />
                    </label>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Live Camera Viewfinder Modal */}
      {activeCameraZone && (
        <CameraCaptureModal
          isOpen={!!activeCameraZone}
          onClose={() => setActiveCameraZone(null)}
          defaultZone={activeCameraZone}
          defaultStage="before"
          title={`Intake Camera: ${activeCameraZone}`}
          onPhotoCaptured={(photo) => {
            onAddPhoto(photo);
            setActiveCameraZone(null);
          }}
        />
      )}
    </div>
  );
};
