import { useAppStore } from '../store/useAppStore';
import { PersonaCard } from './PersonaCard';
import { HeatmapPanel } from './HeatmapPanel';
import { Loader2, ShieldCheck, Target, MessageCircle, BarChart3 } from 'lucide-react';

export function ResultsDashboard() {
  const { currentAnalysis, isAnalyzing } = useAppStore();

  if (isAnalyzing) {
    return (
      <div className="w-full max-w-6xl mx-auto mt-16 animate-in fade-in zoom-in-95 duration-500">
        <div className="glass-card rounded-[3rem] p-16 text-center border-blue-100 shadow-2xl shadow-blue-500/5">
          <div className="relative inline-block mb-8">
            <div className="absolute inset-0 bg-blue-400 blur-2xl opacity-20 animate-pulse" />
            <Loader2 size={64} className="animate-spin text-blue-600 relative z-10" />
          </div>
          <h3 className="text-2xl font-black text-slate-900 mb-3 tracking-tight">
            Synthesizing Perceptions
          </h3>
          <p className="text-slate-500 font-medium max-w-sm mx-auto leading-relaxed">
            Our 6 distinct personas are currently evaluating your message across 30 different dimensions...
          </p>
          
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {['Skeptic', 'Enthusiast', 'HR Manager', 'Stranger', 'Close Friend', 'Journalist'].map((name, i) => (
              <div
                key={name}
                className="px-5 py-2.5 glass-card bg-white/50 text-slate-600 rounded-2xl text-xs font-bold animate-pulse shadow-sm border-white/50"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                {name} Agent Active
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!currentAnalysis) {
    return (
      <div className="w-full max-w-5xl mx-auto mt-4 sm:mt-8 mb-12 sm:mb-20">
        <div className="relative p-1 gap-8 sm:gap-12 flex flex-col items-center justify-center min-h-[30vh] sm:min-h-[40vh]">
          <div className="text-center max-w-3xl animate-in fade-in slide-in-from-bottom-4 duration-1000 px-4">
            <h3 className="text-3xl sm:text-5xl font-black text-slate-900 mb-4 sm:mb-8 tracking-tighter leading-tight">
              Master Your Message Before <br className="hidden sm:block"/>
              <span className="text-transparent bg-clip-text premium-gradient">Public Launch</span>
            </h3>
            <p className="text-base sm:text-xl text-slate-500 font-medium leading-relaxed max-w-2xl mx-auto">
              Don't leave your reputation to chance. Simulate how different key audiences will react to your words with our advanced multi-persona engine.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full animate-in fade-in slide-in-from-bottom-8 duration-1000 stagger-2">
            {[
              { 
                icon: ShieldCheck, 
                title: 'Risk Discovery', 
                desc: 'Identify hidden double meanings or red flags that could lead to backlash.',
                color: 'text-rose-500'
              },
              { 
                icon: Target, 
                title: 'Intent Clarity', 
                desc: 'Ensure your primary goal is actually being communicated clearly.',
                color: 'text-amber-500'
              },
              { 
                icon: MessageCircle, 
                title: 'Emotional Tone', 
                desc: 'See how the warmth and energy of your writing lands with friends or strangers.',
                color: 'text-indigo-500'
              },
            ].map((feature, i) => (
              <div
                key={i}
                className="glass-card p-8 rounded-[2rem] border-white/40 hover:scale-105 transition-transform duration-500"
              >
                <div className={`p-3 rounded-2xl bg-white w-fit shadow-sm border border-slate-50 mb-6 ${feature.color}`}>
                  <feature.icon size={24} />
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h4>
                <p className="text-sm text-slate-500 leading-relaxed font-medium">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-6xl mx-auto mt-4 space-y-6 pb-12">
      <div className="flex items-center justify-between px-2">
        <div className="flex items-center gap-3">
          <div className="p-1.5 bg-blue-600 rounded text-white">
            <BarChart3 size={16} />
          </div>
          <h2 className="text-xl font-black text-slate-900 tracking-tight">Perception Breakdown</h2>
        </div>
        <div className="px-3 py-1 glass-card rounded-full text-[9px] font-black text-slate-400 uppercase tracking-widest border-blue-50">
          Analysis: {new Date().toLocaleTimeString()}
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {currentAnalysis.results.map(({ persona, response }, index) => (
          <PersonaCard key={persona.id} persona={persona} response={response} index={index} />
        ))}
      </div>

      <div className="pt-4">
        <HeatmapPanel analysis={currentAnalysis} />
      </div>
    </div>
  );
}
