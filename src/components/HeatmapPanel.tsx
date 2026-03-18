import { FullAnalysis } from '../agents/orchestrator';
import { AlertTriangle, CheckCircle, AlertCircle, LayoutGrid } from 'lucide-react';

interface HeatmapPanelProps {
  analysis: FullAnalysis;
}

export function HeatmapPanel({ analysis }: HeatmapPanelProps) {
  const dimensions = ['tone', 'trust', 'clarity', 'risk', 'intent'] as const;

  const getScoreColor = (score: number) => {
    if (score >= 7) return 'bg-emerald-500 shadow-lg shadow-emerald-500/20';
    if (score >= 5) return 'bg-amber-500 shadow-lg shadow-amber-500/20';
    return 'bg-rose-500 shadow-lg shadow-rose-500/20';
  };

  const getScoreOpacity = (score: number) => {
    const normalized = 0.4 + (score / 10) * 0.6;
    return normalized;
  };

  const getRiskLevel = (score: number) => {
    if (score >= 7) return { level: 'High Exposure', color: 'rose', Icon: AlertTriangle, desc: 'Critical perception risks identified.' };
    if (score >= 5) return { level: 'Moderate Sensitivity', color: 'amber', Icon: AlertCircle, desc: 'Some personas may react negatively.' };
    return { level: 'Safe Passage', color: 'emerald', Icon: CheckCircle, desc: 'Message appears stable and clear.' };
  };

  const riskInfo = getRiskLevel(analysis.compositeRiskScore);

  const averageScores = dimensions.map((dim) => {
    const avg =
      analysis.results.reduce((sum, r) => sum + r.response.scores[dim], 0) /
      analysis.results.length;
    return { dimension: dim, score: Math.round(avg * 10) / 10 };
  });

  const highestRisks = [...analysis.results]
    .sort((a, b) => b.response.scores.risk - a.response.scores.risk)
    .slice(0, 3);

  return (
    <div className="w-full max-w-5xl mx-auto stagger-6 animate-in fade-in slide-in-from-bottom-8 duration-1000">
      <div className="glass-card rounded-3xl overflow-hidden border-white/40">
        <div className="px-8 py-5 border-b border-white/20 bg-white/30 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-slate-900 rounded-lg text-white">
                <LayoutGrid size={16} />
              </div>
              <h2 className="text-lg font-black text-slate-900 tracking-tight">
                Composite Analytics
              </h2>
            </div>
          </div>
          
          <div className="text-right flex flex-col items-end">
            <div className="px-2.5 py-1 bg-slate-100 rounded-lg text-[9px] font-bold text-slate-500 uppercase tracking-tight">
              Ref: {new Date(analysis.timestamp).toLocaleTimeString()}
            </div>
          </div>
        </div>

        <div className="p-4 sm:p-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
            <div className="lg:col-span-4 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-slate-100 pb-6 lg:pb-0 lg:pr-8 text-center lg:text-left">
              <h3 className="text-[9px] sm:text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 sm:mb-4">
                Risk Index
              </h3>
              <div className="relative inline-flex flex-col items-center lg:items-start">
                <div className={`text-5xl sm:text-6xl font-black tracking-tighter text-${riskInfo.color}-600 mb-1`}>
                  {analysis.compositeRiskScore.toFixed(1)}
                </div>
                <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-${riskInfo.color}-50 border border-${riskInfo.color}-100 w-fit shadow-sm`}>
                  <riskInfo.Icon size={12} className={`text-${riskInfo.color}-600`} />
                  <span className={`text-[10px] sm:text-[11px] font-black text-${riskInfo.color}-700 uppercase tracking-tight`}>
                    {riskInfo.level}
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 lg:pl-4">
              <h3 className="text-[9px] sm:text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">
                Dimension Strength
              </h3>
              <div className="space-y-3 sm:space-y-3.5">
                {averageScores.map(({ dimension, score }) => (
                  <div key={dimension} className="group/prog">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[9px] sm:text-[10px] font-black text-slate-700 uppercase tracking-widest flex items-center gap-1.5">
                        <span className={`w-1 h-1 rounded-full ${getScoreColor(score)}`} />
                        {dimension}
                      </span>
                      <span className="text-[10px] sm:text-[11px] font-black text-slate-900 tracking-tighter">
                        {score}
                      </span>
                    </div>
                    <div className="w-full bg-slate-100/50 rounded-full h-1 sm:h-1.5 overflow-hidden p-0 border border-slate-50 shadow-inner">
                      <div
                        className={`h-full rounded-full ${getScoreColor(score)} transition-all duration-1000 ease-out`}
                        style={{ width: `${(score / 10) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-slate-100">
            <h3 className="text-[9px] sm:text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6">
              Perception Heatmap
            </h3>
            
            {/* Desktop Table */}
            <div className="hidden md:block glass-card rounded-2xl overflow-hidden border-slate-100 shadow-xl shadow-slate-200/50">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-slate-50/50 border-b border-slate-100 transition-colors">
                      <th className="text-left py-4 px-6 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                        Stakeholder
                      </th>
                      {dimensions.map((dim) => (
                        <th
                          key={dim}
                          className="text-center py-4 px-3 text-[10px] font-black text-slate-500 uppercase tracking-widest"
                        >
                          {dim}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {analysis.results.map(({ persona, response }) => (
                      <tr key={persona.id} className="border-b border-slate-50 hover:bg-white/60 transition-colors duration-300">
                        <td className="py-3.5 px-6">
                          <div className="flex items-center gap-2">
                            <div 
                              className="w-1.5 h-1.5 rounded-full" 
                              style={{ backgroundColor: persona.color }}
                            />
                            <span className="text-xs font-bold text-slate-900 tracking-tight">
                              {persona.name}
                            </span>
                          </div>
                        </td>
                        {dimensions.map((dim) => {
                          const score = response.scores[dim];
                          return (
                            <td key={dim} className="py-3.5 px-3 text-center">
                              <div
                                className={`inline-flex items-center justify-center w-8 h-8 rounded-lg text-white text-[11px] font-black tracking-tighter transition-all hover:scale-110 duration-300`}
                                style={{
                                  backgroundColor: persona.color,
                                  opacity: getScoreOpacity(score),
                                  boxShadow: `0 4px 8px -2px ${persona.color}40`
                                }}
                              >
                                {score}
                              </div>
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Mobile Stacked View */}
            <div className="md:hidden space-y-4">
              {analysis.results.map(({ persona, response }) => (
                <div key={persona.id} className="glass-card rounded-2xl p-4 border-slate-100 shadow-sm">
                  <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: persona.color }} />
                      <span className="text-sm font-bold text-slate-900">{persona.name}</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-5 gap-2">
                    {dimensions.map((dim) => {
                      const score = response.scores[dim];
                      return (
                        <div key={dim} className="flex flex-col items-center gap-1.5">
                          <div
                            className="w-8 h-8 rounded-lg text-white text-[10px] font-black flex items-center justify-center"
                            style={{
                              backgroundColor: persona.color,
                              opacity: getScoreOpacity(score),
                            }}
                          >
                            {score}
                          </div>
                          <span className="text-[7px] font-black text-slate-400 uppercase tracking-tighter truncate w-full text-center">
                            {dim}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 pt-12 border-t border-slate-100">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-8">
              Critical Risk Observations
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {highestRisks.map(({ persona, response }) => (
                <div
                  key={persona.id}
                  className="group/risk flex flex-col p-6 glass-card bg-rose-50/30 border-rose-100/50 rounded-[2rem] hover:bg-rose-50/50 transition-all duration-500"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                       <ShieldCircleIcon color={persona.color} />
                       <span className="text-xs font-black text-slate-900 uppercase tracking-tight">{persona.name}</span>
                    </div>
                    <div className="px-2 py-1 bg-rose-100/50 text-rose-600 rounded-lg text-[10px] font-black">
                       RISK {response.scores.risk}
                    </div>
                  </div>
                  <p className="text-xs font-medium text-slate-600 leading-relaxed italic border-l-2 border-rose-200 pl-4 py-1">
                    "{response.quote}"
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ShieldCircleIcon({ color }: { color: string }) {
  return (
    <div 
      className="w-4 h-4 rounded-full border-2 border-white shadow-sm"
      style={{ backgroundColor: color }}
    />
  );
}
