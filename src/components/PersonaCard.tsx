import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from 'recharts';
import {
  ShieldAlert,
  Heart,
  Shield,
  User,
  Users,
  Newspaper,
  ChevronDown,
} from 'lucide-react';
import { Persona, PersonaResponse } from '../agents/personas';

interface PersonaCardProps {
  persona: Persona;
  response: PersonaResponse;
  index: number;
}

const iconMap = {
  ShieldAlert,
  Heart,
  Shield,
  User,
  Users,
  Newspaper,
};

export function PersonaCard({ persona, response, index }: PersonaCardProps) {
  const Icon = iconMap[persona.icon as keyof typeof iconMap];

  const chartData = [
    { dimension: 'Tone', value: response.scores.tone, fullMark: 10 },
    { dimension: 'Trust', value: response.scores.trust, fullMark: 10 },
    { dimension: 'Clarity', value: response.scores.clarity, fullMark: 10 },
    { dimension: 'Risk', value: response.scores.risk, fullMark: 10 },
    { dimension: 'Intent', value: response.scores.intent, fullMark: 10 },
  ];

  const avgScore =
    Object.values(response.scores).reduce((a, b) => a + b, 0) / 5;

  const getScoreColor = (score: number) => {
    if (score >= 7) return 'text-emerald-600';
    if (score >= 5) return 'text-amber-600';
    return 'text-rose-600';
  };

  return (
    <div 
      className={`glass-card rounded-2xl overflow-hidden group/card hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-500 hover:-translate-y-1 animate-in fade-in slide-in-from-bottom-4 duration-700 fill-mode-backwards`}
      style={{ animationDelay: `${0.1 + index * 0.1}s` }}
    >
      <div
        className="px-5 py-3 flex items-center gap-3 border-b border-white/20 relative overflow-hidden"
      >
        <div 
          className="absolute inset-0 opacity-10"
          style={{ backgroundColor: persona.color }}
        />
        <div
          className="p-2 rounded-xl shadow-lg relative z-10 scale-95 group-hover/card:scale-100 transition-transform duration-500"
          style={{ backgroundColor: persona.color }}
        >
          <Icon size={18} className="text-white" />
        </div>
        <div className="flex-1 relative z-10">
          <h3 className="font-bold text-slate-900 leading-tight text-sm">{persona.name}</h3>
          <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-0.5 whitespace-nowrap overflow-hidden text-ellipsis">{persona.description}</p>
        </div>
        <div className="text-right relative z-10">
          <div className={`text-xl font-black tracking-tighter ${getScoreColor(avgScore)}`}>
            {avgScore.toFixed(1)}
          </div>
        </div>
      </div>

      <div className="p-3 sm:p-4">
        <div className="bg-slate-50/50 rounded-xl p-2.5 sm:p-3 mb-3 sm:mb-4 border border-slate-100 relative group-hover/card:bg-white transition-colors duration-500">
          <QuoteIcon className="absolute -top-1.5 -left-1.5 text-slate-200" size={16} />
          <p className="text-[10px] sm:text-xs text-slate-600 italic font-medium leading-relaxed relative z-10 line-clamp-3">
            "{response.quote}"
          </p>
        </div>

        <div className="h-28 sm:h-36 -mx-2 relative">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/50 to-transparent pointer-events-none opacity-0 group-hover/card:opacity-100 transition-opacity duration-700" />
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={chartData} margin={{ top: 0, right: 10, bottom: 0, left: 10 }}>
              <PolarGrid stroke="#f1f5f9" />
              <PolarAngleAxis
                dataKey="dimension"
                tick={{ fill: '#94a3b8', fontSize: 7, fontWeight: 700 }}
              />
              <PolarRadiusAxis
                angle={90}
                domain={[0, 10]}
                tick={false}
                axisLine={false}
              />
              <Radar
                name={persona.name}
                dataKey="value"
                stroke={persona.color}
                fill={persona.color}
                fillOpacity={0.2}
                strokeWidth={2}
                animationDuration={1500}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        <div className="grid grid-cols-5 gap-0.5 sm:gap-1 mt-3 sm:mt-4">
          {Object.entries(response.scores).map(([key, value]) => (
            <div key={key} className="text-center group/score">
              <div className={`text-xs sm:text-sm font-black tracking-tight ${getScoreColor(value as number)} transition-transform group-hover/score:scale-110`}>
                {value}
              </div>
              <div className="text-[7px] sm:text-[8px] font-black text-slate-400 uppercase tracking-tighter mt-0.5">{key}</div>
            </div>
          ))}
        </div>

        <details className="mt-4 sm:mt-6 group/details">
          <summary className="flex items-center gap-2 text-[9px] sm:text-[10px] font-bold text-slate-500 cursor-pointer hover:text-blue-600 transition-colors list-none uppercase tracking-widest">
            <ChevronDown size={12} className="group-open/details:rotate-180 transition-transform duration-300" />
            Analysis Reasoning
          </summary>
          <div className="mt-2 sm:mt-4 px-3 sm:px-4 py-2 sm:py-3 bg-white/50 rounded-xl border border-slate-100 animate-in fade-in slide-in-from-top-2 duration-300">
            <p className="text-[10px] sm:text-[11px] text-slate-600 font-medium leading-relaxed">
              {response.reasoning}
            </p>
          </div>
        </details>
      </div>
    </div>
  );
}

function QuoteIcon({ className, size }: { className?: string; size: number }) {
  return (
    <svg 
      className={className} 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="currentColor" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C20.1216 16 21.017 16.8954 21.017 18V21C21.017 22.1046 20.1216 23 19.017 23H16.017C14.9124 23 14.017 22.1046 14.017 21Z" fillOpacity="0.1" />
      <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C20.1216 16 21.017 16.8954 21.017 18V21C21.017 22.1046 20.1216 23 19.017 23H16.017C14.9124 23 14.017 22.1046 14.017 21Z" />
      <path d="M3.01703 21L3.01703 18C3.01703 16.8954 3.91241 16 5.01703 16H8.01703C9.1216 16 10.017 16.8954 10.017 18V21C10.017 22.1046 9.1216 23 8.01703 23H5.01703C3.91241 23 3.01703 22.1046 3.01703 21Z" fillOpacity="0.1" />
      <path d="M3.01703 21L3.01703 18C3.01703 16.8954 3.91241 16 5.01703 16H8.01703C9.1216 16 10.017 16.8954 10.017 18V21C10.017 22.1046 9.1216 23 8.01703 23H5.01703C3.91241 23 3.01703 22.1046 3.01703 21Z" />
      <path d="M10.017 10C10.017 5.58172 6.43531 2 2.01703 2V5C4.77845 5 7.01703 7.23858 7.01703 10H10.017Z" />
      <path d="M21.017 10C21.017 5.58172 17.4353 2 13.017 2V5C15.7785 5 18.017 7.23858 18.017 10H21.017Z" />
    </svg>
  );
}
