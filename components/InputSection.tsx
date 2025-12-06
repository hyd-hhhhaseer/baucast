import React from 'react';
import { SCENARIOS } from '../constants';
import { Scenario, DutyLevel } from '../types';
import { Anchor, Pickaxe, Activity } from 'lucide-react';

interface InputSectionProps {
  selectedScenario: Scenario;
  onScenarioChange: (scenario: Scenario) => void;
  dutyLevel: DutyLevel;
  onDutyChange: (level: DutyLevel) => void;
}

const InputSection: React.FC<InputSectionProps> = ({ 
  selectedScenario, 
  onScenarioChange, 
  dutyLevel, 
  onDutyChange 
}) => {

  const getIcon = (name: string) => {
    switch (name) {
      case 'anchor': return <Anchor className="w-8 h-8" />;
      case 'mountain': return <Pickaxe className="w-8 h-8" />;
      case 'workflow': return <Activity className="w-8 h-8" />;
      default: return <Anchor className="w-8 h-8" />;
    }
  };

  return (
    <div className="bg-[#1a1a1a]/90 backdrop-blur-md rounded border border-white/10 h-full flex flex-col font-sans relative overflow-hidden shadow-2xl">
      
      {/* Decorative Corner */}
      <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-[#007BFF] opacity-50 rounded-tr-lg"></div>

      {/* Header */}
      <div className="p-6 border-b border-white/10 bg-black/40">
        <div className="flex justify-between items-center">
          <div>
             <h2 className="text-[#007BFF] text-xs font-bold tracking-[0.2em] uppercase mb-1">Input Parameters</h2>
             <h1 className="text-xl font-bold text-white uppercase tracking-wider">工况配置系统 <span className="text-xs text-gray-400 block sm:inline sm:ml-2 normal-case tracking-normal opacity-80">Configuration System</span></h1>
          </div>
          <div className="bg-[#007BFF]/10 text-[#007BFF] text-[10px] font-mono px-2 py-1 border border-[#007BFF]/30 rounded animate-pulse">
            SYS.READY
          </div>
        </div>
      </div>

      <div className="p-6 flex-1 flex flex-col gap-8 overflow-y-auto">
        
        {/* Scenarios Grid */}
        <div className="space-y-4">
          <label className="text-xs text-[#6C757D] font-mono uppercase tracking-widest block flex items-center gap-2">
            <span className="w-2 h-2 bg-[#007BFF] rounded-full"></span>
            Select Scenario / 选择工况
          </label>
          <div className="grid grid-cols-1 gap-4">
            {SCENARIOS.map((scenario) => {
              const isSelected = selectedScenario.id === scenario.id;
              return (
                <button
                  key={scenario.id}
                  onClick={() => onScenarioChange(scenario)}
                  className={`group relative flex items-center gap-5 p-5 text-left transition-all duration-300 border backdrop-blur-sm ${
                    isSelected 
                      ? 'bg-[#007BFF]/10 border-[#007BFF] shadow-[0_0_20px_rgba(0,123,255,0.15)] translate-x-1' 
                      : 'bg-[#1E1E1E]/60 border-white/5 hover:border-white/20 hover:bg-[#252525]/80'
                  }`}
                >
                  {/* Selection Indicator */}
                  <div className={`w-1 h-full absolute left-0 top-0 transition-colors ${isSelected ? 'bg-[#007BFF]' : 'bg-transparent'}`}></div>

                  <div className={`${isSelected ? 'text-[#007BFF]' : 'text-[#6C757D] group-hover:text-gray-300'}`}>
                    {getIcon(scenario.iconName)}
                  </div>
                  
                  <div>
                    <h3 className={`text-base font-bold uppercase tracking-wider mb-1 ${isSelected ? 'text-white' : 'text-gray-400'}`}>
                      {scenario.title}
                    </h3>
                    <div className="text-[10px] font-mono text-[#007BFF] opacity-80 uppercase mb-2">{scenario.subtitle}</div>
                    <p className="text-xs text-gray-500 whitespace-pre-line leading-relaxed">
                      {scenario.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Duty Slider */}
        <div className="mt-auto pt-6 border-t border-white/10">
          <div className="flex justify-between items-end mb-6">
            <label className="text-xs text-[#6C757D] font-mono uppercase tracking-widest block">
              Duty Cycle / 作业负荷
            </label>
            <div className={`text-xl font-mono font-bold ${dutyLevel === 3 ? 'text-[#FFC107]' : 'text-white'}`}>
              {dutyLevel === 1 ? '1.0' : dutyLevel === 2 ? '1.5' : '2.0'} <span className="text-xs text-gray-500">m/s</span>
            </div>
          </div>

          <div className="relative h-12 flex items-center px-2">
            {/* Track */}
            <div className="absolute left-0 right-0 h-1 bg-[#333] rounded-full"></div>
            
            {/* Steps */}
            <div className="absolute left-0 right-0 flex justify-between px-1">
              {[1, 2, 3].map((step) => (
                <div 
                  key={step} 
                  className={`w-4 h-4 rounded-full z-10 transition-colors border-2 ${step <= dutyLevel ? 'bg-[#007BFF] border-[#007BFF] shadow-[0_0_10px_#007BFF]' : 'bg-[#1a1a1a] border-[#444]'}`}
                ></div>
              ))}
            </div>

            {/* Input */}
            <input
              type="range"
              min="1"
              max="3"
              step="1"
              value={dutyLevel}
              onChange={(e) => onDutyChange(Number(e.target.value) as DutyLevel)}
              className="w-full absolute inset-0 opacity-0 cursor-pointer z-20"
            />
          </div>

          <div className="flex justify-between mt-2 text-[10px] font-mono font-bold uppercase text-[#6C757D]">
            <span className={dutyLevel === 1 ? 'text-white' : ''}>Standard 标准</span>
            <span className={dutyLevel === 2 ? 'text-white' : ''}>Heavy 重载</span>
            <span className={dutyLevel === 3 ? 'text-[#FFC107]' : ''}>Extreme 极端</span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default InputSection;