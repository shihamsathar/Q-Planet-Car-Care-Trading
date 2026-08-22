import React, { useState } from 'react';
import { 
  Wrench, 
  Play, 
  Pause, 
  Check, 
  Camera, 
  CheckCircle2, 
  ChevronRight, 
  Clock, 
  Car, 
  AlertTriangle, 
  KeyRound, 
  Sparkles, 
  Plus, 
  LogOut, 
  Phone, 
  Layers
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { JobCard, JobStatus } from '../../types';
import { CameraCaptureModal } from '../Common/CameraCaptureModal';
import { QatarPlateBadge } from '../Common/QatarPlateBadge';

export const TechnicianFloorView: React.FC = () => {
  const { 
    activeTechnician, 
    jobCards, 
    toggleJobTimer, 
    toggleChecklistItem, 
    updateJobStatus, 
    addJobPhoto,
    setSelectedJobCard,
    setIsPinAuthOpen,
    logoutTechnician,
    isDarkMode 
  } = useApp();

  const [selectedJobId, setSelectedJobId] = useState<string | null>(null);
  const [isCameraModalOpen, setIsCameraModalOpen] = useState(false);

  // If no technician logged in, show prompt
  if (!activeTechnician) {
    return (
      <div className="py-16 text-center max-w-md mx-auto space-y-4">
        <div className="w-16 h-16 rounded-3xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mx-auto shadow-xl">
          <KeyRound className="w-8 h-8" />
        </div>
        <h3 className="text-xl font-bold text-slate-100">Floor Technician PIN Required</h3>
        <p className="text-xs text-slate-400">
          Enter your 4-digit PIN to access your dedicated workshop floor tasks and active timers.
        </p>
        <button
          onClick={() => setIsPinAuthOpen(true)}
          className="px-6 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm shadow-lg shadow-emerald-500/30 active:scale-95 transition-transform"
        >
          Open Quick PIN Pad
        </button>
      </div>
    );
  }

  // Filter jobs assigned to this technician or unassigned active jobs
  const myAssignedJobs = jobCards.filter(j => 
    j.assignedTechnicianIds.includes(activeTechnician.id) && j.status !== 'delivered'
  );

  const activeJob = myAssignedJobs.find(j => j.id === selectedJobId) || myAssignedJobs[0] || null;

  const formatTimer = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getNextStage = (current: JobStatus): JobStatus | null => {
    const order: JobStatus[] = ['intake', 'wash_decon', 'paint_correction', 'coating_ppf', 'qc_check', 'ready', 'delivered'];
    const idx = order.indexOf(current);
    return idx < order.length - 1 ? order[idx + 1] : null;
  };

  const nextStage = activeJob ? getNextStage(activeJob.status) : null;

  const handleSimulateQuickPhoto = () => {
    if (!activeJob) return;
    addJobPhoto(activeJob.id, {
      zone: 'Floor Progress Snapshot',
      stage: 'in_progress',
      url: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=800&auto=format&fit=crop&q=80',
      caption: `Progress checkpoint verified by ${activeTechnician.name}`
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-5 pb-16">
      {/* 1. Technician Header (Big Avatar & Fast Floor Logout) */}
      <div className="p-4 sm:p-5 rounded-3xl bg-gradient-to-r from-slate-900 via-slate-900 to-emerald-950/40 border border-emerald-500/30 flex items-center justify-between shadow-xl">
        <div className="flex items-center space-x-3.5">
          <img
            src={activeTechnician.avatar}
            alt={activeTechnician.name}
            className="w-14 h-14 rounded-2xl object-cover ring-2 ring-emerald-500/50 shadow-md"
          />
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="font-extrabold text-base sm:text-lg text-white">{activeTechnician.name}</h3>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 uppercase">
                {activeTechnician.role}
              </span>
            </div>
            <div className="flex items-center space-x-3 text-xs text-slate-400 mt-1">
              <span>📋 {myAssignedJobs.length} Active Tasks</span>
              <span>⚡ {activeTechnician.efficiencyRating}% Efficiency</span>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => setIsPinAuthOpen(true)}
            className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-300 transition-colors flex items-center space-x-1"
          >
            <KeyRound className="w-3.5 h-3.5 text-emerald-400" />
            <span className="hidden sm:inline">Switch Tech</span>
          </button>
          <button
            onClick={logoutTechnician}
            className="p-2 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 transition-colors"
            title="Lock screen"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 2. My Assigned Vehicles Carousel / Tabs (Large Touch Targets) */}
      <div className="space-y-2">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block px-1">
          Select Vehicle Task (Large Touch Selector)
        </span>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {myAssignedJobs.map(job => {
            const isSelected = activeJob?.id === job.id;
            return (
              <button
                key={job.id}
                onClick={() => setSelectedJobId(job.id)}
                className={`p-4 rounded-2xl border text-left transition-all flex items-center justify-between ${
                  isSelected
                    ? 'bg-emerald-500/15 border-emerald-500 ring-2 ring-emerald-500/30 text-white shadow-lg'
                    : 'bg-slate-900/80 border-slate-800 text-slate-300 hover:border-slate-700'
                }`}
              >
                <div>
                  <span className="text-[10px] font-mono text-amber-400 font-bold block">{job.jobCode}</span>
                  <div className="py-1">
                    <QatarPlateBadge plate={job.vehiclePlate} size="sm" />
                  </div>
                  <div className="text-xs text-slate-300 font-bold truncate">{job.vehicleMake} {job.vehicleModel}</div>
                  <div className="text-[11px] text-emerald-400 mt-0.5 font-semibold">📍 {job.bayNumber || 'Work Bay'}</div>
                </div>

                <div className="text-right">
                  <div className={`px-2 py-1 rounded-lg text-[10px] font-bold uppercase mb-2 ${
                    job.isTimerRunning ? 'bg-emerald-500/20 text-emerald-300 animate-pulse' : 'bg-slate-800 text-slate-400'
                  }`}>
                    {job.isTimerRunning ? 'ACTIVE' : 'IDLE'}
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-300">
                    {formatTimer(job.timerSecondsElapsed)}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Selected Active Job Floor Card */}
      {activeJob ? (
        <div className="space-y-5">
          {/* Big Timer and Control Banner (min 48px targets) */}
          <div className="p-5 sm:p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <QatarPlateBadge plate={activeJob.vehiclePlate} size="md" />
                  <span className="text-xs px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 font-bold uppercase">
                    Stage: {activeJob.status.replace('_', ' ')}
                  </span>
                </div>
                <p className="text-xs text-slate-300 font-semibold mt-0.5">
                  {activeJob.vehicleMake} {activeJob.vehicleModel} ({activeJob.vehicleYear}) • {activeJob.customerName}
                </p>
              </div>

              {/* Huge Timer Digital Display */}
              <div className="text-left sm:text-right">
                <div className="text-2xl sm:text-3xl font-black font-mono tracking-tight text-emerald-400">
                  {formatTimer(activeJob.timerSecondsElapsed)}
                </div>
                <span className="text-[10px] uppercase font-bold text-slate-400">
                  {activeJob.isTimerRunning ? '⏱️ Live Active Work Time' : 'Timer Paused'}
                </span>
              </div>
            </div>

            {/* Primary Action Touch Buttons */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
              {/* Start / Pause Timer (Big 48px+ button) */}
              <button
                type="button"
                onClick={() => toggleJobTimer(activeJob.id)}
                className={`min-h-[52px] rounded-2xl font-black text-sm shadow-xl flex items-center justify-center space-x-2 active:scale-95 transition-transform ${
                  activeJob.isTimerRunning
                    ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-amber-500/20'
                    : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-emerald-500/30'
                }`}
              >
                {activeJob.isTimerRunning ? (
                  <>
                    <Pause className="w-5 h-5" />
                    <span>PAUSE TIMER</span>
                  </>
                ) : (
                  <>
                    <Play className="w-5 h-5" />
                    <span>START TIMER</span>
                  </>
                )}
              </button>

              {/* Quick Camera Capture (Big 48px+ button) */}
              <button
                type="button"
                onClick={() => setIsCameraModalOpen(true)}
                className="min-h-[52px] rounded-2xl bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 font-bold text-xs sm:text-sm border border-amber-500/40 flex items-center justify-center space-x-2 active:scale-95 transition-transform shadow-lg shadow-amber-500/10"
              >
                <Camera className="w-5 h-5 text-amber-400" />
                <span>SNAP CAMERA</span>
              </button>

              {/* Advance Stage (Big 48px+ button) */}
              {nextStage && (
                <button
                  type="button"
                  onClick={() => updateJobStatus(activeJob.id, nextStage)}
                  className="col-span-2 sm:col-span-1 min-h-[52px] rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-black text-xs sm:text-sm shadow-lg shadow-blue-500/25 flex items-center justify-center space-x-1.5 active:scale-95 transition-transform"
                >
                  <span>ADVANCE STAGE</span>
                  <ChevronRight className="w-5 h-5" />
                </button>
              )}
            </div>
          </div>

          {/* 4. Touch-Optimized Checklist Checkpoints (Big Checkbox Targets) */}
          <div className="p-5 sm:p-6 rounded-3xl bg-slate-900/90 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Technician Quality Checklist (Tap to Sign Off)</span>
              </h4>
              <span className="text-xs font-bold text-emerald-400 font-mono">
                {activeJob.checklist.filter(c => c.isCompleted).length} / {activeJob.checklist.length} Done
              </span>
            </div>

            <div className="space-y-2.5 pt-1">
              {activeJob.checklist.map(item => (
                <div
                  key={item.id}
                  onClick={() => toggleChecklistItem(activeJob.id, item.id)}
                  className={`p-4 rounded-2xl border cursor-pointer select-none transition-all flex items-center justify-between ${
                    item.isCompleted
                      ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-200 ring-1 ring-emerald-500/20'
                      : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center space-x-3.5 pr-2">
                    {/* Big Checkbox Target (>= 48px clickable wrapper) */}
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-sm font-bold transition-all ${
                      item.isCompleted
                        ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/30'
                        : 'border-2 border-slate-700 bg-slate-900 text-transparent'
                    }`}>
                      <Check className="w-5 h-5" />
                    </div>

                    <div>
                      <div className={`text-xs sm:text-sm font-bold ${item.isCompleted ? 'line-through text-slate-400' : 'text-slate-100'}`}>
                        {item.title}
                      </div>
                      <div className="text-[10px] text-slate-400 mt-0.5">
                        Category: {item.category} {item.completedBy && `• Signed off by ${item.completedBy}`}
                      </div>
                    </div>
                  </div>

                  <span className={`text-[10px] uppercase font-bold px-2 py-1 rounded-md ${
                    item.isCompleted ? 'bg-emerald-500/20 text-emerald-300' : 'bg-slate-800 text-slate-500'
                  }`}>
                    {item.isCompleted ? 'VERIFIED' : 'PENDING'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Full Job Card Details Link */}
          <div className="text-center pt-2">
            <button
              onClick={() => setSelectedJobCard(activeJob)}
              className="text-xs text-cyan-400 hover:text-cyan-300 font-bold underline decoration-cyan-500/50 flex items-center justify-center space-x-1 mx-auto"
            >
              <span>Inspect Full Digital Job Card & Damage Map</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      ) : (
        <div className="p-12 text-center text-slate-500 bg-slate-900/40 rounded-3xl border border-slate-800">
          <Car className="w-10 h-10 mx-auto mb-2 text-slate-600" />
          <p className="text-xs font-semibold">No active jobs assigned to your queue.</p>
        </div>
      )}

      {/* Live Phone & Tablet Camera Capture Modal */}
      {isCameraModalOpen && activeJob && (
        <CameraCaptureModal
          isOpen={isCameraModalOpen}
          onClose={() => setIsCameraModalOpen(false)}
          defaultZone="Bonnet / Hood"
          defaultStage={activeJob.status === 'intake' ? 'before' : activeJob.status === 'ready' || activeJob.status === 'delivered' ? 'after' : 'in_progress'}
          title={`Camera Inspector: ${activeJob.vehicleMake} ${activeJob.vehicleModel} (${activeJob.vehiclePlate})`}
          onPhotoCaptured={(photo) => {
            addJobPhoto(activeJob.id, photo);
            setIsCameraModalOpen(false);
          }}
        />
      )}
    </div>
  );
};
