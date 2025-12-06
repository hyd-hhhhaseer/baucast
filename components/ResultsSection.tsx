import React from 'react';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { SimulationResult, Scenario, DutyLevel } from '../types';
import { ChevronRight, Zap, Clock, ShieldAlert } from 'lucide-react';

interface ResultsSectionProps {
  result: SimulationResult;
  scenario: Scenario;
  dutyLevel: DutyLevel;
}

const ResultsSection: React.FC<ResultsSectionProps> = ({ result, scenario, dutyLevel }) => {
  // Fix precision issues (e.g., 1.81999999998 -> 1.82)
  const formattedCompetitorWear = result.competitorWear.toFixed(2);
  const formattedBaucastWear = result.baucastWear.toFixed(2);

  const maxValue = Math.max(result.competitorWear, result.baucastWear) * 1.2; // 20% buffer for visual scaling

  // Derived radar data to visualize holistic performance
  // Normalizing to 100 scale where higher is better for visual impact
  const radarData = [
    { subject: 'Wear Res.', label: '耐磨性', A: 100, B: (result.baucastWear / result.competitorWear) * 80 + 20, fullMark: 150 },
    { subject: 'Impact Res.', label: '抗冲击', A: 120, B: 90, fullMark: 150 },
    { subject: 'Corrosion', label: '耐腐蚀', A: scenario.params.medium === 'Seawater' ? 130 : 100, B: 80, fullMark: 150 },
    { subject: 'Cost Eff.', label: '性价比', A: 100 + result.improvementPercentage, B: 80, fullMark: 150 },
    { subject: 'Longevity', label: '使用寿命', A: (result.projectedLifeHours.baucast / result.projectedLifeHours.competitor) * 100, B: 80, fullMark: 150 },
  ];

  const estimatedRuntime = result.projectedLifeHours.baucast;

  return (
    <div className="bg-[#1a1a1a]/90 backdrop-blur-md rounded border border-white/10 h-full flex flex-col font-sans relative overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="p-6 border-b border-white/10 bg-black/40 flex justify-between items-center">
            <div>
                 <h2 className="text-[#007BFF] text-xs font-bold tracking-[0.2em] uppercase mb-1">Analysis Output</h2>
                 <h1 className="text-xl font-bold text-white uppercase tracking-wider">性能模拟结果 <span className="text-xs text-gray-400 block sm:inline sm:ml-2 normal-case tracking-normal opacity-80">Simulation Results</span></h1>
            </div>
            <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-[#007BFF] rounded-full animate-pulse"></div>
                <span className="text-[10px] font-mono text-[#007BFF]">LIVE_CALC</span>
            </div>
        </div>

        <div className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-8 h-full overflow-y-auto">
            
            {/* Left Column: Stats & Recommendation */}
            <div className="flex flex-col gap-6">
                
                {/* Primary Metric */}
                <div className="bg-[#1E1E1E]/50 p-6 rounded border border-white/10 relative overflow-hidden group hover:border-[#FFC107]/50 transition-colors">
                    <div className="absolute top-0 left-0 w-1 h-full bg-[#FFC107]"></div>
                    <div className="flex justify-between items-start mb-2">
                        <span className="text-xs font-mono text-[#6C757D] uppercase">Advantage / 对比优势</span>
                        <Zap className="w-4 h-4 text-[#FFC107]" />
                    </div>
                    <div className="text-5xl md:text-6xl font-mono font-bold text-white tracking-tighter">
                        {result.improvementPercentage.toFixed(1)}<span className="text-2xl text-[#FFC107]">%</span>
                    </div>
                    <div className="text-xs font-bold text-[#FFC107] uppercase mt-2 tracking-widest flex items-center gap-2">
                        Wear Rate Reduced <span className="w-1 h-1 bg-[#FFC107] rounded-full"></span> 磨损降低
                    </div>
                </div>

                {/* Secondary Metric */}
                <div className="bg-[#1E1E1E]/50 p-6 rounded border border-white/10 flex-1 flex flex-col justify-center">
                    <div className="flex justify-between items-start mb-1">
                      <div className="text-xs font-mono text-[#6C757D] uppercase">Est. Runtime / 预估寿命</div>
                      <Clock className="w-4 h-4 text-[#007BFF]" />
                    </div>
                    <div className="flex items-baseline gap-2">
                         <span className="text-4xl font-mono font-bold text-[#007BFF]">{estimatedRuntime}</span>
                         <span className="text-sm text-gray-400">Hours (小时)</span>
                    </div>
                    <div className="text-xs text-gray-500 mt-2">
                        Based on 500g max wear limit. <br/> 基于500g最大磨损极限计算。
                    </div>
                </div>

                 {/* Recommendation Text */}
                 <div className="bg-[#007BFF]/10 border border-[#007BFF]/20 p-4 rounded backdrop-blur-sm">
                    <div className="flex gap-2 items-center text-[#007BFF] text-xs font-bold uppercase mb-2">
                        <ChevronRight className="w-3 h-3" /> System Recommendation / 系统建议
                    </div>
                    <p className="text-sm text-gray-300 leading-relaxed">
                        Under <span className="text-white font-bold">{scenario.title}</span> conditions at <span className="text-white font-bold">{dutyLevel === 1 ? 'Standard' : dutyLevel === 2 ? 'Heavy' : 'Extreme'}</span> load, Baucast demonstrates superior structural integrity.
                        <br/><br/>
                        <span className="text-white/60 text-xs">在当前{scenario.title}及{dutyLevel === 1 ? '标准' : dutyLevel === 2 ? '重载' : '极端'}负荷下，Baucast展现出卓越的结构完整性，预计寿命延长 {result.projectedLifeHours.baucast - result.projectedLifeHours.competitor} 小时。</span>
                    </p>
                 </div>
            </div>

            {/* Right Column: Charts */}
            <div className="flex flex-col gap-6">
                
                {/* Custom HTML/CSS Bar Chart (Fixed alignment and decimals) */}
                <div className="w-full relative bg-[#1E1E1E]/30 p-4 rounded border border-white/5">
                    <div className="flex justify-between items-center mb-6">
                      <h3 className="text-[10px] font-mono text-[#6C757D] uppercase">Mass Loss (g/120min) <br/> 质量损失 (越低越好)</h3>
                      <ShieldAlert className="w-4 h-4 text-gray-600"/>
                    </div>
                    
                    <div className="space-y-6">
                      {/* Competitor Bar */}
                      <div>
                        <div className="flex justify-between text-xs font-bold mb-1">
                          <span className="text-[#6C757D]">Kencast (Competitor)</span>
                          <span className="text-white font-mono">{formattedCompetitorWear}g</span>
                        </div>
                        <div className="w-full h-8 bg-[#333] rounded-sm overflow-hidden relative">
                          <div 
                            className="h-full bg-[#6C757D] transition-all duration-500 ease-out flex items-center justify-end px-2"
                            style={{ width: `${(result.competitorWear / maxValue) * 100}%` }}
                          >
                          </div>
                        </div>
                      </div>

                      {/* Baucast Bar */}
                      <div>
                        <div className="flex justify-between text-xs font-bold mb-1">
                          <span className="text-[#007BFF]">Baucast (Selected)</span>
                          <span className="text-white font-mono">{formattedBaucastWear}g</span>
                        </div>
                        <div className="w-full h-8 bg-[#333] rounded-sm overflow-hidden relative shadow-[0_0_15px_rgba(0,123,255,0.2)]">
                          <div 
                            className="h-full bg-[#007BFF] transition-all duration-500 ease-out flex items-center justify-end px-2 relative"
                            style={{ width: `${(result.baucastWear / maxValue) * 100}%` }}
                          >
                             <div className="absolute right-0 top-0 bottom-0 w-1 bg-white/30 animate-pulse"></div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 flex justify-between text-[10px] text-gray-500 font-mono">
                      <span>0g</span>
                      <span>MAX: {maxValue.toFixed(1)}g</span>
                    </div>
                </div>

                {/* Radar Chart */}
                <div className="flex-1 min-h-[220px] relative border-t border-white/10 pt-4">
                     <h3 className="text-[10px] font-mono text-[#6C757D] uppercase absolute top-4 right-0 text-right">
                       Holistic Performance<br/>综合性能分析
                     </h3>
                     <ResponsiveContainer width="100%" height="100%">
                        <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                            <PolarGrid stroke="#333" />
                            <PolarAngleAxis 
                              dataKey="subject" 
                              tick={({ payload, x, y, textAnchor, stroke, radius }) => (
                                <g className="recharts-layer recharts-polar-angle-axis-tick">
                                  <text
                                    x={x}
                                    y={y}
                                    textAnchor={textAnchor}
                                    fill="#6C757D"
                                    fontSize={10}
                                    fontFamily="monospace"
                                  >
                                    <tspan x={x} dy="0em">{payload.value}</tspan>
                                    <tspan x={x} dy="1.2em">{radarData.find(d => d.subject === payload.value)?.label}</tspan>
                                  </text>
                                </g>
                              )} 
                            />
                            <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
                            <Radar
                                name="Baucast"
                                dataKey="A"
                                stroke="#007BFF"
                                strokeWidth={2}
                                fill="#007BFF"
                                fillOpacity={0.4}
                            />
                            <Radar
                                name="Competitor"
                                dataKey="B"
                                stroke="#6C757D"
                                strokeWidth={1}
                                fill="#6C757D"
                                fillOpacity={0.1}
                            />
                        </RadarChart>
                    </ResponsiveContainer>
                </div>
            </div>

        </div>
    </div>
  );
};

export default ResultsSection;