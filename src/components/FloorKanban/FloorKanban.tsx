import React, { useState } from 'react';
import { 
  Layers, 
  Car, 
  Clock, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle, 
  ChevronRight, 
  ChevronLeft, 
  Play, 
  Pause, 
  User, 
  Camera, 
  Shield, 
  Search, 
  Filter, 
  PlusCircle, 
  ExternalLink,
  Flame
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { JobCard, JobStatus } from '../../types';
import { QatarPlateBadge } from '../Common/QatarPlateBadge';
import { formatQAR } from '../../data/brandInfo';

const STAGES: { id: JobStatus; title: string; subtitle: string; color: string; badge: string }[] = [
  { id: 'intake', title: '1. Intake & Check', subtitle: 'Inspection & Log', color: 'border-blue-500/40', badge: 'bg-blue-500/20 text-blue-300' },
  { id: 'wash_decon', title: '2. Wash & Decon', subtitle: 'Foam, Iron & Clay', color: 'border-cyan-500/40', badge: 'bg-cyan-500/20 text-cyan-300' },
  { id: 'paint_correction', title: '3. Paint Correction', subtitle: 'Compound & Polish', color: 'border-amber-500/40', badge: 'bg-amber-500/20 text-amber-300' },
  { id: 'coating_ppf', title: '4. Coating / PPF', subtitle: 'Ceramic & Film', color: 'border-purple-500/40', badge: 'bg-purple-500/20 text-purple-300' },
  { id: 'qc_check', title: '5. QC & Inspection', subtitle: 'Light Tunnel Audit', color: 'border-indigo-500/40', badge: 'bg-indigo-500/20 text-indigo-300' },
  { id: 'ready', title: '6. Ready for Pickup', subtitle: 'Client Staged', color: 'border-emerald-500/40', badge: 'bg-emerald-500/20 text-emerald-300' },
  { id: 'delivered', title: '7. Delivered', subtitle: 'Handover Completed', color: 'border-slate-700', badge: 'bg-slate-800 text-slate-400' }
];

export const FloorKanban: React.FC = () => {
  const { 
    jobCards, 
    updateJobStatus, 
    toggleJobTimer, 
    setSelectedJobCard, 
    setIsIntakeWizardOpen,
    isDarkMode 
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [priorityFilter, setPriorityFilter] = useState<string>('all');
  const [activeViewStage, setActiveViewStage] = useState<JobStatus | 'all'>('all');

  const filteredJobs = jobCards.filter(job => {
    const matchesSearch = 
      job.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.vehiclePlate.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.vehicleMake.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.jobCode.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesPriority = priorityFilter === 'all' || job.priority === priorityFilter;
    const matchesStage = activeViewStage === 'all' || job.status === activeViewStage;

    return matchesSearch && matchesPriority && matchesStage;
  });

  const getNextStage = (current: JobStatus): JobStatus | null => {
    const order: JobStatus[] = ['intake', 'wash_decon', 'paint_correction', 'coating_ppf', 'qc_check', 'ready', 'delivered'];
    const idx = order.indexOf(current);
    return idx < order.length - 1 ? order[idx + 1] : null;
  };

  const getPrevStage = (current: JobStatus): JobStatus | null => {
    const order: JobStatus[] = ['intake', 'wash_decon', 'paint_correction', 'coating_ppf', 'qc_check', 'ready', 'delivered'];
    const idx = order.indexOf(current);
    return idx > 0 ? order[idx - 1] : null;
  };

  const formatTimer = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-6">
      {/* Header & Kanban Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black tracking-tight text-slate-100 flex items-center space-x-2.5">
            <Car className="w-6 h-6 text-cyan-400" />
            <span>Live Floor Kanban & Bay Operations</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Real-time visual tracking of vehicles across detailing bays and quality control stages
          </p>
        </div>

        <div className="flex items-center space-x-2.5">
          <button
            onClick={() => setIsIntakeWizardOpen(true)}
            className="px-4 py-2.5 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-xs shadow-lg shadow-cyan-500/20 flex items-center space-x-2 active:scale-95 transition-transform"
          >
            <PlusCircle className="w-4 h-4" />
            <span>New Intake Job Card</span>
          </button>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="p-3.5 rounded-2xl bg-slate-900/70 border border-slate-800 flex flex-wrap items-center justify-between gap-3">
        {/* Search */}
        <div className="relative flex-1 min-w-[200px] max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Filter by plate, client, make or job code..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
          />
        </div>

        {/* Priority Filter Buttons */}
        <div className="flex items-center space-x-1.5">
          <span className="text-[11px] font-bold text-slate-400 uppercase mr-1 hidden sm:inline">Priority:</span>
          {['all', 'vip_express', 'high', 'normal'].map(p => (
            <button
              key={p}
              onClick={() => setPriorityFilter(p)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all ${
                priorityFilter === p
                  ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/40'
                  : 'bg-slate-950 text-slate-400 border border-slate-800 hover:bg-slate-800'
              }`}
            >
              {p === 'vip_express' ? '⚡ VIP' : p}
            </button>
          ))}
        </div>

        {/* Mobile Stage Filter (when screen is narrow) */}
        <div className="xl:hidden w-full pt-2 border-t border-slate-800 flex overflow-x-auto gap-1.5 pb-1">
          <button
            onClick={() => setActiveViewStage('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap ${
              activeViewStage === 'all' ? 'bg-cyan-500 text-slate-950 font-bold' : 'bg-slate-950 text-slate-400'
            }`}
          >
            All Columns
          </button>
          {STAGES.map(s => (
            <button
              key={s.id}
              onClick={() => setActiveViewStage(s.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap ${
                activeViewStage === s.id ? 'bg-cyan-500 text-slate-950 font-bold' : 'bg-slate-950 text-slate-400'
              }`}
            >
              {s.title}
            </button>
          ))}
        </div>
      </div>

      {/* Kanban Board Columns Container */}
      <div className="flex gap-4 overflow-x-auto pb-6 pt-1 snap-x">
        {STAGES.filter(s => activeViewStage === 'all' || activeViewStage === s.id).map(stage => {
          const stageJobs = filteredJobs.filter(j => j.status === stage.id);

          return (
            <div
              key={stage.id}
              className="flex-shrink-0 w-80 sm:w-84 rounded-3xl bg-slate-950/70 border border-slate-800/90 flex flex-col max-h-[78vh] snap-center shadow-xl"
            >
              {/* Column Header */}
              <div className="p-4 border-b border-slate-800/80 flex items-center justify-between">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-extrabold text-xs text-slate-200">{stage.title}</span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${stage.badge}`}>
                      {stageJobs.length}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-400 mt-0.5">{stage.subtitle}</p>
                </div>
              </div>

              {/* Cards List */}
              <div className="p-3 overflow-y-auto space-y-3 flex-1 divide-y divide-slate-900">
                {stageJobs.length === 0 ? (
                  <div className="py-12 text-center text-slate-600 text-xs flex flex-col items-center">
                    <div className="w-10 h-10 rounded-2xl bg-slate-900 flex items-center justify-center mb-2">
                      <Car className="w-5 h-5 text-slate-700" />
                    </div>
                    No vehicles in this bay
                  </div>
                ) : (
                  stageJobs.map(job => {
                    const completedChecklist = job.checklist.filter(c => c.isCompleted).length;
                    const totalChecklist = job.checklist.length;
                    const nextStage = getNextStage(job.status);
                    const prevStage = getPrevStage(job.status);

                    return (
                      <div
                        key={job.id}
                        className={`p-4 rounded-2xl border transition-all cursor-pointer bg-slate-900/90 hover:bg-slate-900 hover:border-cyan-500/50 shadow-md ${
                          job.priority === 'vip_express'
                            ? 'border-purple-500/40 ring-1 ring-purple-500/20'
                            : job.priority === 'high'
                              ? 'border-amber-500/40'
                              : 'border-slate-800'
                        }`}
                        onClick={() => setSelectedJobCard(job)}
                      >
                        {/* Card Header: Job Code, Plate, Priority */}
                        <div className="flex items-start justify-between mb-2 gap-2">
                          <div className="space-y-1">
                            <span className="text-[10px] font-mono text-amber-400 font-bold block">
                              {job.jobCode}
                            </span>
                            <div className="pt-0.5">
                              <QatarPlateBadge plate={job.vehiclePlate} size="xs" />
                            </div>
                          </div>

                          {job.priority === 'vip_express' ? (
                            <span className="text-[9px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded-md bg-purple-600/30 text-purple-300 border border-purple-500/40 flex items-center space-x-1 shrink-0">
                              <Flame className="w-2.5 h-2.5 text-purple-400" />
                              <span>VIP</span>
                            </span>
                          ) : job.priority === 'high' ? (
                            <span className="text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-md bg-amber-500/20 text-amber-300 border border-amber-500/30 shrink-0">
                              High
                            </span>
                          ) : null}
                        </div>

                        {/* Vehicle Make/Model */}
                        <div className="text-xs text-slate-300 font-semibold mb-2">
                          {job.vehicleMake} {job.vehicleModel} ({job.vehicleYear})
                        </div>

                        {/* Bay & Client Name */}
                        <div className="text-[11px] text-slate-400 mb-3 space-y-0.5">
                          <div className="truncate">👤 {job.customerName}</div>
                          <div className="truncate text-cyan-400 font-mono text-[10px]">📍 {job.bayNumber || 'General Bay'}</div>
                        </div>

                        {/* Primary Services Pills */}
                        <div className="flex flex-wrap gap-1 mb-3">
                          {job.selectedServices.slice(0, 2).map((srv, idx) => (
                            <span
                              key={idx}
                              className="text-[10px] px-2 py-0.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-300 truncate max-w-[200px]"
                            >
                              {srv.name}
                            </span>
                          ))}
                          {job.selectedServices.length > 2 && (
                            <span className="text-[10px] px-1.5 py-0.5 rounded-lg bg-slate-950 text-slate-400">
                              +{job.selectedServices.length - 2} more
                            </span>
                          )}
                        </div>

                        {/* Checklist & Photos Count Badges */}
                        <div className="flex items-center justify-between text-[11px] text-slate-400 py-2 border-t border-slate-800/80 mb-3">
                          <div className="flex items-center space-x-1">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                            <span>{completedChecklist}/{totalChecklist} Checkpoints</span>
                          </div>

                          <div className="flex items-center space-x-2">
                            {job.damageMarkers.length > 0 && (
                              <span className="text-red-400 font-bold flex items-center space-x-0.5">
                                <AlertTriangle className="w-3 h-3" />
                                <span>{job.damageMarkers.length} Def</span>
                              </span>
                            )}
                            {job.photos.length > 0 && (
                              <span className="text-cyan-400 font-bold flex items-center space-x-0.5">
                                <Camera className="w-3 h-3" />
                                <span>{job.photos.length}</span>
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Footer: Live Active Timer & Quick Stage Advance Action */}
                        <div className="flex items-center justify-between pt-1" onClick={(e) => e.stopPropagation()}>
                          {/* Timer Button */}
                          <button
                            type="button"
                            onClick={() => toggleJobTimer(job.id)}
                            className={`px-2.5 py-1 rounded-xl text-xs font-mono font-bold flex items-center space-x-1.5 transition-all ${
                              job.isTimerRunning
                                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 animate-pulse'
                                : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-slate-200'
                            }`}
                            title={job.isTimerRunning ? 'Pause timer' : 'Start floor timer'}
                          >
                            {job.isTimerRunning ? <Pause className="w-3 h-3 text-emerald-400" /> : <Play className="w-3 h-3" />}
                            <span>{formatTimer(job.timerSecondsElapsed)}</span>
                          </button>

                          {/* Quick Stage Controls */}
                          <div className="flex items-center space-x-1">
                            {prevStage && (
                              <button
                                type="button"
                                onClick={() => updateJobStatus(job.id, prevStage)}
                                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
                                title={`Move back to ${prevStage}`}
                              >
                                <ChevronLeft className="w-3.5 h-3.5" />
                              </button>
                            )}

                            {nextStage && (
                              <button
                                type="button"
                                onClick={() => updateJobStatus(job.id, nextStage)}
                                className="px-2.5 py-1.5 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/40 text-cyan-300 text-xs font-bold flex items-center space-x-1 transition-all"
                                title={`Advance to ${nextStage}`}
                              >
                                <span>Advance</span>
                                <ChevronRight className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
