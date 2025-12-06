import React, { useState, useMemo } from 'react';
import InputSection from './components/InputSection';
import ResultsSection from './components/ResultsSection';
import { SimulationParams, Scenario, DutyLevel } from './types';
import { SCENARIOS, DUTY_LEVELS } from './constants';
import { calculateSimulation } from './utils/calculations';

function App() {
  const [selectedScenario, setSelectedScenario] = useState<Scenario>(SCENARIOS[0]);
  const [dutyLevel, setDutyLevel] = useState<DutyLevel>(2); // Default to 'Heavy' (1.5)

  // Auto-calculate results whenever Scenario or Duty Level changes
  const result = useMemo(() => {
    // Map Scenario + Duty Level to SimulationParams
    const params: SimulationParams = {
      medium: selectedScenario.params.medium,
      abrasive: selectedScenario.params.abrasive,
      angle: selectedScenario.params.angle,
      velocity: DUTY_LEVELS[dutyLevel].velocity
    };
    
    return calculateSimulation(params);
  }, [selectedScenario, dutyLevel]);

  return (
    <div className="min-h-screen bg-[#050505] font-sans text-gray-100 selection:bg-[#007BFF] selection:text-white relative">
      
      {/* Dredging Ship Background */}
      <div 
        className="fixed inset-0 z-0 opacity-40 bg-cover bg-center bg-no-repeat grayscale-[50%] contrast-125 pointer-events-none"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1541963463532-d68292c34b19?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')` 
          // Alternative industrial sea image if the above fails: https://images.unsplash.com/photo-1516937941344-00b4ec2846f7
        }}
      ></div>
      <div className="fixed inset-0 z-0 bg-gradient-to-b from-black/80 via-black/50 to-black/90 pointer-events-none"></div>

      {/* Grid Overlay for "Bridge" feel */}
      <div className="fixed inset-0 z-0 bg-[linear-gradient(rgba(0,123,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,123,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>

      <div className="relative z-10 flex flex-col min-h-screen pb-12">
        {/* Navbar */}
        <div className="border-b border-white/10 bg-black/60 backdrop-blur-sm sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex justify-between items-center">
              <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-[#007BFF] flex items-center justify-center font-black font-mono text-lg rounded shadow-[0_0_15px_rgba(0,123,255,0.6)]">B</div>
                  <div>
                      <h1 className="text-lg font-bold tracking-tight uppercase text-white">Baucast<span className="text-[#007BFF]">.Selector</span></h1>
                      <div className="text-[9px] text-gray-400 tracking-widest hidden sm:block">INDUSTRIAL WEAR SOLUTIONS</div>
                  </div>
              </div>
              <div className="hidden md:flex flex-col items-end">
                <div className="text-[10px] font-mono text-[#007BFF] uppercase tracking-widest border border-[#007BFF]/30 bg-[#007BFF]/5 px-2 py-0.5 rounded">
                    SYS.ONLINE // 实验室数据直连
                </div>
              </div>
          </div>
        </div>

        <main className="flex-1 max-w-7xl mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mt-4 w-full">
          
          {/* Input Panel - 5 Columns */}
          <div className="lg:col-span-5 w-full h-full min-h-[550px]">
            <InputSection 
              selectedScenario={selectedScenario}
              onScenarioChange={setSelectedScenario}
              dutyLevel={dutyLevel}
              onDutyChange={setDutyLevel}
            />
          </div>

          {/* Results Panel - 7 Columns */}
          <div className="lg:col-span-7 w-full h-full min-h-[550px]">
            <ResultsSection 
              result={result} 
              scenario={selectedScenario}
              dutyLevel={dutyLevel}
            />
          </div>

        </main>
      </div>
    </div>
  );
}

export default App;