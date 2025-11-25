import React from 'react';
import { Agent } from '../types';
import { Activity, Cpu, Database, Zap, Clock, Thermometer } from 'lucide-react';

interface PerformanceMonitorProps {
  agents: Agent[];
  visible: boolean;
  onToggle: () => void;
}

const PerformanceMonitor: React.FC<PerformanceMonitorProps> = ({ agents, visible, onToggle }) => {
  return (
    <div className={`absolute bottom-0 left-0 right-0 bg-slate-900/90 backdrop-blur-xl border-t border-slate-700 transition-all duration-500 ease-in-out z-30 flex flex-col ${visible ? 'h-64' : 'h-10'}`}>
      
      {/* Header / Toggle Handle */}
      <button 
        onClick={onToggle}
        className="h-10 w-full flex items-center justify-between px-6 bg-slate-800/50 hover:bg-slate-800 transition-colors border-b border-slate-700/50 cursor-pointer"
      >
         <div className="flex items-center gap-3 text-slate-300 font-mono text-xs uppercase tracking-widest">
            <Activity size={14} className="text-emerald-400" />
            System Performance
            <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] bg-slate-800 border border-slate-700 text-slate-500">
              {agents.length} INSTANCES ACTIVE
            </span>
         </div>
         <div className="text-[10px] text-slate-500 font-mono">
            {visible ? 'HIDE METRICS' : 'EXPAND METRICS'}
         </div>
      </button>

      {/* Content Grid */}
      <div className={`flex-1 overflow-x-auto overflow-y-hidden p-4 ${!visible && 'hidden'}`}>
        <div className="flex gap-4 h-full min-w-full">
           {agents.map(agent => (
             <div key={agent.id} className="w-64 shrink-0 bg-slate-950 rounded-lg border border-slate-800 p-3 flex flex-col gap-3 shadow-lg relative overflow-hidden">
                {/* Agent Header */}
                <div className="flex justify-between items-center pb-2 border-b border-slate-800">
                    <div className="flex items-center gap-2">
                         <div className={`w-2 h-2 rounded-full ${agent.isTyping ? `bg-${agent.color}-500 animate-pulse` : 'bg-slate-700'}`}></div>
                         <span className={`text-xs font-bold text-${agent.color}-400 truncate max-w-[100px]`}>{agent.name}</span>
                    </div>
                    <span className="text-[10px] font-mono text-slate-500">:{agent.port}</span>
                </div>

                {/* Metrics */}
                <div className="space-y-3 flex-1">
                    
                    {/* GPU */}
                    <div>
                       <div className="flex justify-between text-[10px] text-slate-400 mb-1 font-mono">
                          <span className="flex items-center gap-1"><Cpu size={10} /> GPU Load</span>
                          <span>{Math.round(agent.metrics?.gpuUtil || 0)}%</span>
                       </div>
                       <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden">
                          <div 
                             className={`h-full transition-all duration-500 ${agent.metrics?.gpuUtil && agent.metrics.gpuUtil > 80 ? 'bg-red-500' : 'bg-blue-500'}`} 
                             style={{ width: `${agent.metrics?.gpuUtil || 0}%` }}
                          />
                       </div>
                    </div>

                    {/* VRAM */}
                    <div>
                       <div className="flex justify-between text-[10px] text-slate-400 mb-1 font-mono">
                          <span className="flex items-center gap-1"><Database size={10} /> VRAM</span>
                          <span>{(agent.metrics?.memory || 0).toFixed(0)}MB</span>
                       </div>
                       <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden">
                          <div 
                             className="h-full bg-purple-500 transition-all duration-500" 
                             style={{ width: `${Math.min(100, (agent.metrics?.memory || 0) / 8192 * 100)}%` }}
                          />
                       </div>
                    </div>

                    {/* Stats Row */}
                    <div className="grid grid-cols-2 gap-2 mt-auto">
                        <div className="bg-slate-900 rounded p-1.5 flex flex-col items-center">
                            <span className="text-[9px] text-slate-500 font-mono mb-0.5 flex items-center gap-1"><Zap size={8} /> SPEED</span>
                            <span className="text-xs font-bold text-slate-200">{agent.metrics?.tps || 0} <span className="text-[8px] font-normal text-slate-600">t/s</span></span>
                        </div>
                        <div className="bg-slate-900 rounded p-1.5 flex flex-col items-center">
                            <span className="text-[9px] text-slate-500 font-mono mb-0.5 flex items-center gap-1"><Clock size={8} /> LATENCY</span>
                            <span className={`text-xs font-bold ${agent.metrics?.latency && agent.metrics.latency > 50 ? 'text-amber-400' : 'text-emerald-400'}`}>
                               {agent.metrics?.latency || 0} <span className="text-[8px] font-normal text-slate-600">ms</span>
                            </span>
                        </div>
                    </div>
                </div>

                {/* BG Decoration */}
                <div className={`absolute -right-4 -bottom-4 w-16 h-16 rounded-full bg-${agent.color}-500/5 blur-xl pointer-events-none`}></div>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
};

export default PerformanceMonitor;
