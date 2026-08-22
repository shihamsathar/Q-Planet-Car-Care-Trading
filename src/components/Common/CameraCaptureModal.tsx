import React, { useState, useRef, useEffect } from 'react';
import { 
  Camera, 
  SwitchCamera, 
  X, 
  Upload, 
  Check, 
  Sparkles, 
  AlertCircle, 
  Layers, 
  Image as ImageIcon,
  RotateCw,
  Zap,
  Info
} from 'lucide-react';
import { JobPhoto } from '../../types';
import { useApp } from '../../context/AppContext';

interface CameraCaptureModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPhotoCaptured: (photo: Omit<JobPhoto, 'id' | 'timestamp' | 'uploadedBy'>) => void;
  defaultZone?: string;
  defaultStage?: 'before' | 'in_progress' | 'after';
  title?: string;
}

const DETAIL_ZONES = [
  'Bonnet / Hood',
  'Front Bumper & Grille',
  'Left Front Fender',
  'Left Doors & Flank',
  'Left Rear Quarter',
  'Trunk / Tailgate & Rear Bumper',
  'Right Rear Quarter',
  'Right Doors & Flank',
  'Right Front Fender',
  'Roof & Sunroof',
  'Alloy Wheels & Calipers',
  'Interior Cabin & Leather',
  'Engine Bay',
  'Paint Depth Meter Gauge'
];

export const CameraCaptureModal: React.FC<CameraCaptureModalProps> = ({
  isOpen,
  onClose,
  onPhotoCaptured,
  defaultZone = 'Bonnet / Hood',
  defaultStage = 'in_progress',
  title = 'Capture Detailing / Polishing Photo'
}) => {
  const { currentUser, activeTechnician } = useApp();
  const [mode, setMode] = useState<'live_camera' | 'upload_file'>('live_camera');
  const [zone, setZone] = useState(defaultZone);
  const [stage, setStage] = useState<'before' | 'in_progress' | 'after'>(defaultStage);
  const [caption, setCaption] = useState('');
  
  // Live Stream state
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [cameraFacing, setCameraFacing] = useState<'environment' | 'user'>('environment');
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [capturedPreview, setCapturedPreview] = useState<string | null>(null);
  const [isFlashActive, setIsFlashActive] = useState(false);

  // Hidden native mobile capture input
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const nativeCameraInputRef = useRef<HTMLInputElement | null>(null);

  // Start / stop camera stream
  useEffect(() => {
    if (isOpen && mode === 'live_camera' && !capturedPreview) {
      startCamera();
    } else {
      stopCamera();
    }
    return () => {
      stopCamera();
    };
  }, [isOpen, mode, cameraFacing, capturedPreview]);

  const startCamera = async () => {
    stopCamera();
    setCameraError(null);
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error('Camera API not supported in this browser. Please use the Upload or Native Camera option.');
      }

      const constraints: MediaStreamConstraints = {
        video: {
          facingMode: cameraFacing,
          width: { ideal: 1920 },
          height: { ideal: 1080 }
        },
        audio: false
      };

      const mediaStream = await navigator.mediaDevices.getUserMedia(constraints);
      setStream(mediaStream);
      setHasCameraPermission(true);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
        videoRef.current.play();
      }
    } catch (err: any) {
      console.warn('Live camera stream error:', err);
      setHasCameraPermission(false);
      setCameraError(err.message || 'Unable to access device camera. You can still use the native phone camera or file upload.');
      // Auto fallback to upload mode or native trigger
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  };

  const takeLiveSnapshot = () => {
    if (!videoRef.current) return;
    
    // Simulate flash
    setIsFlashActive(true);
    setTimeout(() => setIsFlashActive(false), 200);

    const video = videoRef.current;
    const canvas = canvasRef.current || document.createElement('canvas');
    canvas.width = video.videoWidth || 1280;
    canvas.height = video.videoHeight || 720;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Draw video frame
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    // Add subtle professional watermark
    const timeString = new Date().toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
    const uploaderName = activeTechnician?.name || currentUser.name || 'Detailer';

    ctx.fillStyle = 'rgba(0, 0, 0, 0.65)';
    ctx.fillRect(0, canvas.height - 48, canvas.width, 48);

    ctx.fillStyle = '#F59E0B'; // Gold accent
    ctx.font = 'bold 16px sans-serif';
    ctx.fillText(`QPLANETCAR • ${zone} (${stage.toUpperCase()})`, 16, canvas.height - 26);

    ctx.fillStyle = '#E2E8F0';
    ctx.font = '14px sans-serif';
    ctx.fillText(`${timeString} | Tech: ${uploaderName}`, 16, canvas.height - 10);

    const dataUrl = canvas.toDataURL('image/jpeg', 0.88);
    setCapturedPreview(dataUrl);
    stopCamera();
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        setCapturedPreview(event.target.result as string);
        stopCamera();
      }
    };
    reader.readAsDataURL(file);
  };

  const handleConfirmSave = () => {
    if (!capturedPreview) return;

    onPhotoCaptured({
      zone,
      stage,
      url: capturedPreview,
      caption: caption.trim() || undefined
    });

    handleClose();
  };

  const handleRetake = () => {
    setCapturedPreview(null);
    if (mode === 'live_camera') {
      startCamera();
    }
  };

  const handleClose = () => {
    stopCamera();
    setCapturedPreview(null);
    setCaption('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-3 sm:p-5 animate-in fade-in duration-150">
      <div className="w-full max-w-2xl bg-slate-900 border border-slate-700 rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[94vh] text-slate-100">
        
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/80">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Camera className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-white">{title}</h3>
              <p className="text-xs text-slate-400">High-resolution tablet & mobile photo inspector</p>
            </div>
          </div>

          <button
            onClick={handleClose}
            className="p-1.5 rounded-xl hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body Container */}
        <div className="p-4 sm:p-5 overflow-y-auto space-y-4 flex-1 custom-scrollbar">
          
          {/* Stage & Zone Selector Pills */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-[11px] font-semibold text-slate-400 block mb-1.5">
                Detailing Stage *
              </label>
              <div className="grid grid-cols-3 gap-1.5">
                <button
                  type="button"
                  onClick={() => setStage('before')}
                  className={`py-2 px-1 rounded-xl text-xs font-bold text-center border transition-all ${
                    stage === 'before'
                      ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 shadow-md shadow-amber-500/10'
                      : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-slate-200'
                  }`}
                >
                  Before
                </button>
                <button
                  type="button"
                  onClick={() => setStage('in_progress')}
                  className={`py-2 px-1 rounded-xl text-xs font-bold text-center border transition-all ${
                    stage === 'in_progress'
                      ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50 shadow-md shadow-cyan-500/10'
                      : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-slate-200'
                  }`}
                >
                  Mid-Work
                </button>
                <button
                  type="button"
                  onClick={() => setStage('after')}
                  className={`py-2 px-1 rounded-xl text-xs font-bold text-center border transition-all ${
                    stage === 'after'
                      ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50 shadow-md shadow-emerald-500/10'
                      : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-slate-200'
                  }`}
                >
                  After (Final)
                </button>
              </div>
            </div>

            <div>
              <label className="text-[11px] font-semibold text-slate-400 block mb-1.5">
                Vehicle Zone / Panel *
              </label>
              <select
                value={zone}
                onChange={(e) => setZone(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-semibold text-white focus:outline-none focus:border-amber-400"
              >
                {DETAIL_ZONES.map(z => (
                  <option key={z} value={z}>{z}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Mode Switcher: Live Stream vs Upload / Phone Native */}
          {!capturedPreview && (
            <div className="flex items-center justify-between bg-slate-950 p-1 rounded-2xl border border-slate-800">
              <button
                type="button"
                onClick={() => {
                  setMode('live_camera');
                  startCamera();
                }}
                className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center space-x-1.5 ${
                  mode === 'live_camera'
                    ? 'bg-slate-800 text-amber-400 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Camera className="w-3.5 h-3.5" />
                <span>Live Viewfinder</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setMode('upload_file');
                  stopCamera();
                }}
                className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center space-x-1.5 ${
                  mode === 'upload_file'
                    ? 'bg-slate-800 text-amber-400 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Upload className="w-3.5 h-3.5" />
                <span>Upload / Native Camera</span>
              </button>
            </div>
          )}

          {/* Main Visual Viewfinder / Capture Canvas Area */}
          <div className="relative rounded-2xl overflow-hidden bg-black aspect-video sm:aspect-[16/10] border border-slate-800 flex items-center justify-center">
            
            {/* Flash Overlay Effect */}
            {isFlashActive && (
              <div className="absolute inset-0 bg-white z-30 transition-opacity duration-150 pointer-events-none" />
            )}

            {/* Captured Preview Screen */}
            {capturedPreview ? (
              <div className="relative w-full h-full">
                <img
                  src={capturedPreview}
                  alt="Captured Detailing Inspection"
                  className="w-full h-full object-contain bg-slate-950"
                />
                <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/20 text-xs font-bold text-emerald-400 flex items-center space-x-1.5">
                  <Check className="w-4 h-4" />
                  <span>Photo Ready</span>
                </div>
              </div>
            ) : mode === 'live_camera' ? (
              /* Live Camera Stream */
              <div className="relative w-full h-full flex items-center justify-center bg-black">
                {cameraError ? (
                  <div className="p-6 text-center space-y-3">
                    <AlertCircle className="w-8 h-8 text-amber-400 mx-auto" />
                    <p className="text-xs text-slate-300 max-w-sm">{cameraError}</p>
                    <button
                      type="button"
                      onClick={() => nativeCameraInputRef.current?.click()}
                      className="px-4 py-2 rounded-xl bg-amber-500 text-slate-950 text-xs font-bold shadow-lg"
                    >
                      Trigger Phone Camera App
                    </button>
                  </div>
                ) : (
                  <>
                    <video
                      ref={videoRef}
                      playsInline
                      muted
                      autoPlay
                      className="w-full h-full object-cover"
                    />

                    {/* Camera Overlay Grid / Target Reticle */}
                    <div className="absolute inset-0 pointer-events-none border border-amber-500/20 flex items-center justify-center">
                      <div className="w-40 h-40 border border-dashed border-amber-400/40 rounded-2xl flex items-center justify-center">
                        <span className="text-[10px] uppercase font-bold tracking-widest text-amber-300/60 bg-black/40 px-2 py-0.5 rounded">
                          Align Panel
                        </span>
                      </div>
                    </div>

                    {/* Camera Control Overlays */}
                    <div className="absolute top-3 right-3 flex items-center space-x-2">
                      <button
                        type="button"
                        onClick={() => {
                          setCameraFacing(prev => prev === 'environment' ? 'user' : 'environment');
                        }}
                        className="p-2.5 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white hover:bg-black/80 transition-colors"
                        title="Flip Camera (Front/Rear)"
                      >
                        <RotateCw className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Bottom Live Shutter Button */}
                    <div className="absolute bottom-4 left-0 right-0 flex items-center justify-center space-x-4">
                      <button
                        type="button"
                        onClick={takeLiveSnapshot}
                        className="w-16 h-16 rounded-full bg-white/20 p-1 border-2 border-white/80 flex items-center justify-center hover:scale-105 active:scale-95 transition-transform shadow-2xl backdrop-blur-sm"
                        title="Snap Photo"
                      >
                        <div className="w-12 h-12 rounded-full bg-amber-400 shadow-inner flex items-center justify-center">
                          <Camera className="w-6 h-6 text-slate-950" />
                        </div>
                      </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              /* File Upload & Native Phone Trigger Mode */
              <div className="p-6 text-center space-y-4 w-full">
                <div className="w-16 h-16 rounded-3xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mx-auto">
                  <ImageIcon className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-white">Select or Snap Photo</h4>
                  <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
                    Take photo immediately with mobile camera or pick high-res inspection image from device storage.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => nativeCameraInputRef.current?.click()}
                    className="w-full sm:w-auto px-5 py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-400 hover:to-yellow-500 text-slate-950 font-bold text-xs shadow-lg shadow-amber-500/20 flex items-center justify-center space-x-2"
                  >
                    <Camera className="w-4 h-4" />
                    <span>Open Phone Camera</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full sm:w-auto px-5 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs border border-slate-700 flex items-center justify-center space-x-2"
                  >
                    <Upload className="w-4 h-4" />
                    <span>Upload From Gallery</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Hidden File Inputs */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileUpload}
          />
          <input
            ref={nativeCameraInputRef}
            type="file"
            accept="image/*"
            capture="environment"
            className="hidden"
            onChange={handleFileUpload}
          />

          {/* Caption / Technician Note */}
          <div>
            <label className="text-[11px] font-semibold text-slate-400 block mb-1">
              Defect Caption / Technical Notes (Optional)
            </label>
            <input
              type="text"
              placeholder="e.g. Swirl marks before compound, 90% correction achieved, 120 micron paint depth..."
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder:text-slate-600 focus:outline-none focus:border-amber-400"
            />
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-5 py-4 border-t border-slate-800 bg-slate-950/80 flex items-center justify-between">
          <div>
            {capturedPreview && (
              <button
                type="button"
                onClick={handleRetake}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300 transition-colors flex items-center space-x-1.5"
              >
                <RotateCw className="w-3.5 h-3.5" />
                <span>Retake</span>
              </button>
            )}
          </div>

          <div className="flex items-center space-x-2">
            <button
              type="button"
              onClick={handleClose}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300 transition-colors"
            >
              Cancel
            </button>

            <button
              type="button"
              disabled={!capturedPreview}
              onClick={handleConfirmSave}
              className={`px-5 py-2 rounded-xl text-xs font-bold shadow-lg transition-all flex items-center space-x-1.5 ${
                capturedPreview
                  ? 'bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-400 hover:to-yellow-500 text-slate-950 shadow-amber-500/20 cursor-pointer'
                  : 'bg-slate-800 text-slate-500 cursor-not-allowed'
              }`}
            >
              <Check className="w-4 h-4" />
              <span>Attach to Job Card</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
