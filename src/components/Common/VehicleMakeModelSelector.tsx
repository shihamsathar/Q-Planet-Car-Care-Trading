import React, { useState, useMemo } from 'react';
import { 
  Car, 
  Search, 
  Plus, 
  Check, 
  ChevronDown, 
  Sparkles, 
  X,
  Layers
} from 'lucide-react';
import { 
  POPULAR_VEHICLE_DATABASE, 
  findModelsForMake, 
  suggestSegmentForMakeModel,
  VehicleMakeInfo,
  VehicleModelInfo
} from '../../data/vehicleDatabase';
import { VehicleSegment } from '../../types';

interface VehicleMakeModelSelectorProps {
  selectedMake: string;
  selectedModel: string;
  selectedSegment: VehicleSegment;
  onMakeChange: (make: string) => void;
  onModelChange: (model: string) => void;
  onSegmentChange: (segment: VehicleSegment) => void;
  isDarkMode?: boolean;
}

export const VehicleMakeModelSelector: React.FC<VehicleMakeModelSelectorProps> = ({
  selectedMake,
  selectedModel,
  selectedSegment,
  onMakeChange,
  onModelChange,
  onSegmentChange,
  isDarkMode = true
}) => {
  const [makeSearch, setMakeSearch] = useState('');
  const [modelSearch, setModelSearch] = useState('');
  const [isMakeOpen, setIsMakeOpen] = useState(false);
  const [isModelOpen, setIsModelOpen] = useState(false);
  
  // Custom additions
  const [customMakesList, setCustomMakesList] = useState<string[]>(() => {
    const saved = localStorage.getItem('apex_custom_makes');
    return saved ? JSON.parse(saved) : [];
  });
  const [customModelsList, setCustomModelsList] = useState<{ make: string; model: string; segment: VehicleSegment }[]>(() => {
    const saved = localStorage.getItem('apex_custom_models');
    return saved ? JSON.parse(saved) : [];
  });

  const [isAddCustomOpen, setIsAddCustomOpen] = useState(false);
  const [customNewMake, setCustomNewMake] = useState('');
  const [customNewModel, setCustomNewModel] = useState('');
  const [customNewSegment, setCustomNewSegment] = useState<VehicleSegment>('SUV');

  // Filter makes
  const allMakes = useMemo(() => {
    const defaultMakes = POPULAR_VEHICLE_DATABASE.map(m => m.make);
    const combined = Array.from(new Set([...defaultMakes, ...customMakesList]));
    return combined;
  }, [customMakesList]);

  const filteredMakes = useMemo(() => {
    if (!makeSearch.trim()) return allMakes;
    return allMakes.filter(m => m.toLowerCase().includes(makeSearch.toLowerCase()));
  }, [allMakes, makeSearch]);

  // Models for selected make
  const availableModels = useMemo(() => {
    if (!selectedMake) return [];
    const fromDb = findModelsForMake(selectedMake);
    const customForThisMake = customModelsList
      .filter(cm => cm.make.toLowerCase() === selectedMake.toLowerCase())
      .map(cm => ({ name: cm.model, segment: cm.segment, popular: true }));
    
    // Combine and dedupe
    const names = new Set();
    const result: VehicleModelInfo[] = [];
    [...customForThisMake, ...fromDb].forEach(item => {
      if (!names.has(item.name.toLowerCase())) {
        names.add(item.name.toLowerCase());
        result.push(item);
      }
    });
    return result;
  }, [selectedMake, customModelsList]);

  const filteredModels = useMemo(() => {
    if (!modelSearch.trim()) return availableModels;
    return availableModels.filter(m => m.name.toLowerCase().includes(modelSearch.toLowerCase()));
  }, [availableModels, modelSearch]);

  const handleSelectMake = (make: string) => {
    onMakeChange(make);
    setIsMakeOpen(false);
    setMakeSearch('');
    
    // If current model does not exist in new make, reset or auto-pick first
    const models = findModelsForMake(make);
    if (models.length > 0) {
      onModelChange(models[0].name);
      onSegmentChange(models[0].segment);
    } else {
      onModelChange('');
    }
  };

  const handleSelectModel = (model: VehicleModelInfo) => {
    onModelChange(model.name);
    onSegmentChange(model.segment);
    setIsModelOpen(false);
    setModelSearch('');
  };

  const handleSaveCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customNewMake.trim() || !customNewModel.trim()) return;

    const makeClean = customNewMake.trim();
    const modelClean = customNewModel.trim();

    // Save custom make
    if (!allMakes.includes(makeClean)) {
      const updatedMakes = [...customMakesList, makeClean];
      setCustomMakesList(updatedMakes);
      localStorage.setItem('apex_custom_makes', JSON.stringify(updatedMakes));
    }

    // Save custom model
    const updatedModels = [...customModelsList, { make: makeClean, model: modelClean, segment: customNewSegment }];
    setCustomModelsList(updatedModels);
    localStorage.setItem('apex_custom_models', JSON.stringify(updatedModels));

    // Select the new make & model
    onMakeChange(makeClean);
    onModelChange(modelClean);
    onSegmentChange(customNewSegment);

    setIsAddCustomOpen(false);
    setCustomNewMake('');
    setCustomNewModel('');
  };

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        
        {/* Vehicle Make (Brand) Dropdown */}
        <div className="relative">
          <div className="flex items-center justify-between mb-1">
            <label className="text-[11px] font-semibold text-slate-400">
              Vehicle Make (Brand) *
            </label>
            <button
              type="button"
              onClick={() => {
                setCustomNewMake(selectedMake || '');
                setIsAddCustomOpen(true);
              }}
              className="text-[10px] text-amber-400 hover:text-amber-300 font-bold flex items-center space-x-1"
            >
              <Plus className="w-3 h-3" />
              <span>+ Add Make/Model</span>
            </button>
          </div>

          <div
            onClick={() => setIsMakeOpen(!isMakeOpen)}
            className={`w-full px-3 py-2.5 rounded-xl border text-xs font-semibold flex items-center justify-between cursor-pointer transition-all ${
              isDarkMode 
                ? 'bg-slate-950 border-slate-800 text-white hover:border-amber-500/50' 
                : 'bg-white border-slate-300 text-slate-900 hover:border-amber-500'
            } ${selectedMake ? 'border-amber-500/40 text-amber-300' : ''}`}
          >
            <div className="flex items-center space-x-2 truncate">
              <Car className="w-4 h-4 text-amber-400 flex-shrink-0" />
              <span className="truncate">{selectedMake || 'Select Vehicle Make...'}</span>
            </div>
            <ChevronDown className="w-4 h-4 text-slate-400 flex-shrink-0" />
          </div>

          {/* Make Dropdown Menu */}
          {isMakeOpen && (
            <div className={`absolute left-0 right-0 mt-1.5 rounded-2xl shadow-2xl border p-2 z-40 max-h-72 flex flex-col ${
              isDarkMode ? 'bg-slate-900 border-slate-700 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
            }`}>
              <div className="relative mb-2">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
                <input
                  type="text"
                  placeholder="Search 35+ brands (e.g. Porsche, Toyota, Lexus)..."
                  value={makeSearch}
                  onChange={(e) => setMakeSearch(e.target.value)}
                  autoFocus
                  className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="overflow-y-auto space-y-1 pr-1 custom-scrollbar">
                {filteredMakes.map(make => (
                  <button
                    key={make}
                    type="button"
                    onClick={() => handleSelectMake(make)}
                    className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center justify-between transition-colors ${
                      selectedMake === make 
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' 
                        : 'hover:bg-slate-800 text-slate-300'
                    }`}
                  >
                    <span>{make}</span>
                    {selectedMake === make && <Check className="w-3.5 h-3.5 text-amber-400" />}
                  </button>
                ))}
              </div>

              <div className="mt-2 pt-2 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => {
                    setIsMakeOpen(false);
                    setCustomNewMake(makeSearch || '');
                    setIsAddCustomOpen(true);
                  }}
                  className="w-full py-1.5 px-2 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 text-[11px] font-bold flex items-center justify-center space-x-1.5 transition-colors border border-amber-500/20"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add New Make / Custom Brand</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Vehicle Model & Trim Dropdown */}
        <div className="relative">
          <div className="flex items-center justify-between mb-1">
            <label className="text-[11px] font-semibold text-slate-400">
              Model & Trim *
            </label>
            {selectedMake && (
              <span className="text-[10px] text-slate-500 font-medium">
                {availableModels.length} models available
              </span>
            )}
          </div>

          <div
            onClick={() => {
              if (!selectedMake) {
                setIsMakeOpen(true);
              } else {
                setIsModelOpen(!isModelOpen);
              }
            }}
            className={`w-full px-3 py-2.5 rounded-xl border text-xs font-semibold flex items-center justify-between cursor-pointer transition-all ${
              isDarkMode 
                ? 'bg-slate-950 border-slate-800 text-white hover:border-amber-500/50' 
                : 'bg-white border-slate-300 text-slate-900 hover:border-amber-500'
            } ${selectedModel ? 'border-amber-500/40 text-amber-300' : ''}`}
          >
            <div className="flex items-center space-x-2 truncate">
              <span className="truncate">
                {selectedModel || (selectedMake ? `Select ${selectedMake} Model...` : 'Select Make first...')}
              </span>
            </div>
            <ChevronDown className="w-4 h-4 text-slate-400 flex-shrink-0" />
          </div>

          {/* Model Dropdown Menu */}
          {isModelOpen && (
            <div className={`absolute left-0 right-0 mt-1.5 rounded-2xl shadow-2xl border p-2 z-40 max-h-72 flex flex-col ${
              isDarkMode ? 'bg-slate-900 border-slate-700 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
            }`}>
              <div className="relative mb-2">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
                <input
                  type="text"
                  placeholder={`Search ${selectedMake} models...`}
                  value={modelSearch}
                  onChange={(e) => setModelSearch(e.target.value)}
                  autoFocus
                  className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="overflow-y-auto space-y-1 pr-1 custom-scrollbar">
                {filteredModels.length > 0 ? (
                  filteredModels.map(model => (
                    <button
                      key={model.name}
                      type="button"
                      onClick={() => handleSelectModel(model)}
                      className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center justify-between transition-colors ${
                        selectedModel === model.name 
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' 
                          : 'hover:bg-slate-800 text-slate-300'
                      }`}
                    >
                      <div className="flex items-center space-x-2 truncate">
                        <span className="truncate">{model.name}</span>
                        {model.popular && (
                          <span className="text-[9px] px-1 py-0.2 rounded bg-amber-500/20 text-amber-300 font-bold">
                            Popular
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] text-slate-500 font-normal ml-2 flex-shrink-0">
                        {model.segment}
                      </span>
                    </button>
                  ))
                ) : (
                  <div className="p-3 text-center text-xs text-slate-500">
                    No matching model found for "{modelSearch}"
                  </div>
                )}
              </div>

              <div className="mt-2 pt-2 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => {
                    setIsModelOpen(false);
                    setCustomNewMake(selectedMake);
                    setCustomNewModel(modelSearch || '');
                    setIsAddCustomOpen(true);
                  }}
                  className="w-full py-1.5 px-2 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 text-[11px] font-bold flex items-center justify-center space-x-1.5 transition-colors border border-amber-500/20"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add "{modelSearch || 'Custom Model'}" to {selectedMake}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Quick Manual Override / Direct Text Inputs if preferred */}
      <div className="flex items-center justify-between text-[11px] text-slate-400">
        <span className="flex items-center space-x-1">
          <span>Current Selection:</span>
          <strong className="text-amber-400 font-mono">
            {selectedMake || 'None'} {selectedModel ? `• ${selectedModel}` : ''}
          </strong>
        </span>
        <span className="text-[10px] px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300">
          Segment: <strong className="text-amber-300">{selectedSegment}</strong>
        </span>
      </div>

      {/* Modal: Add Custom Make / Model on the fly */}
      {isAddCustomOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-150">
          <div className="w-full max-w-md bg-slate-900 border border-amber-500/40 rounded-2xl p-6 shadow-2xl relative text-slate-100">
            <button
              onClick={() => setIsAddCustomOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center space-x-2.5 mb-4">
              <div className="w-8 h-8 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-white">Add Custom Vehicle Make / Model</h3>
                <p className="text-xs text-slate-400">Expands vehicle catalog permanently</p>
              </div>
            </div>

            <form onSubmit={handleSaveCustom} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Brand / Make Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Lucid, Pagani, Brabus, Ineos"
                  value={customNewMake}
                  onChange={(e) => setCustomNewMake(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder:text-slate-600 focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Model & Trim Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Grenadier Trialmaster, Utopia V12"
                  value={customNewModel}
                  onChange={(e) => setCustomNewModel(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder:text-slate-600 focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Default Vehicle Segment *
                </label>
                <select
                  value={customNewSegment}
                  onChange={(e) => setCustomNewSegment(e.target.value as VehicleSegment)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-amber-400"
                >
                  <option value="Sedan">Sedan</option>
                  <option value="Coupe">Coupe / Sport</option>
                  <option value="SUV">SUV / 4x4</option>
                  <option value="Truck">Truck / Pickup</option>
                  <option value="Exotic / Supercar">Exotic / Supercar</option>
                  <option value="Van">Van / MPV</option>
                  <option value="Motorcycle">Motorcycle</option>
                </select>
              </div>

              <div className="flex items-center justify-end space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddCustomOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-400 hover:to-yellow-500 text-xs font-bold text-slate-950 shadow-md shadow-amber-500/20 transition-all flex items-center space-x-1.5"
                >
                  <Plus className="w-4 h-4" />
                  <span>Save & Select</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
