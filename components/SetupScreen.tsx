
import React, { useState } from 'react';
import { Agent, AGENT_COLORS, PRESETS } from '../types';
import { Plus, Trash2, Monitor, Users, Globe, Play, ChevronDown, Brain, MessageSquare, MousePointer2 } from 'lucide-react';

interface SetupScreenProps {
  onStart: (agents: Agent[]) => void;
}

interface LogoProps {
  className?: string;
  animateFast?: boolean;
}

const Logo: React.FC<LogoProps> = ({ className = "mb-12", animateFast = false }) => (
  <div className={`flex flex-col items-center select-none relative z-10 ${className}`}>
    {/* Logo Mark */}
    <div className="relative w-32 h-32 md:w-40 md:h-40 mb-8 group perspective-1000">
      {/* Glow Effect */}
      <div className="absolute inset-0 bg-blue-500/20 blur-[60px] rounded-full group-hover:bg-blue-500/30 transition-all duration-700"></div>
      
      {/* Swirling Shapes */}
      <div className={`w-full h-full relative ${animateFast ? 'animate-[spin_3s_linear_infinite]' : 'animate-[spin_20s_linear_infinite] hover:animate-[spin_5s_linear_infinite]'} transition-all duration-700`}>
        {[0, 90, 180, 270].map((deg, i) => (
          <div 
            key={i}
            className="absolute top-0 left-0 w-full h-full flex items-center justify-center opacity-90"
            style={{ transform: `rotate(${deg}deg)` }}
          >
             <div 
                className={`
                  w-[50%] h-[50%] -translate-y-1/2 
                  rounded-tr-[40px] rounded-bl-[40px] rounded-tl-[10px] rounded-br-[20px] 
                  bg-gradient-to-br ${i % 2 === 0 ? 'from-cyan-500 to-blue-600' : 'from-violet-500 to-purple-600'}
                  shadow-lg backdrop-blur-sm transform ${animateFast ? 'scale-105' : 'hover:scale-110'} transition-transform duration-300
                `} 
             />
          </div>
        ))}
      </div>

      {/* Center Brain Icon */}
      <div className="absolute inset-0 flex items-center justify-center">
         <div className={`w-20 h-20 bg-slate-900 rounded-full border-4 border-slate-800 shadow-[0_0_30px_rgba(0,0,0,0.6)] flex items-center justify-center z-10 relative ${animateFast ? 'border-blue-500/50 shadow-[0_0_50px_rgba(59,130,246,0.4)]' : 'group-hover:border-slate-700'} transition-all duration-500`}>
            <Brain className={`w-10 h-10 ${animateFast ? 'text-blue-400 animate-pulse' : 'text-slate-200'} transition-colors`} strokeWidth={1.5} />
         </div>
      </div>
    </div>

    {/* Text Logo */}
    <div className="flex items-center gap-4 relative">
      <span className="text-4xl md:text-5xl font-black tracking-tighter text-slate-200 drop-shadow-lg">
        LLM
      </span>
      
      <div className="relative flex items-center">
         <span className="text-4xl md:text-5xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 drop-shadow-sm">
           C
         </span>
         
         {/* Stylized 'O' replacement */}
         <div className="relative mx-1 self-center mt-1 flex items-center justify-center">
             <MessageSquare className="w-8 h-8 md:w-9 md:h-9 text-blue-500 fill-blue-500/10 transform -rotate-6" strokeWidth={2.5} />
             <div className="absolute -bottom-2 -right-2 transform translate-x-0.5 -translate-y-0.5 z-10">
                <MousePointer2 className="w-5 h-5 md:w-6 md:h-6 text-purple-400 fill-purple-400 stroke-slate-900 stroke-[3px]" />
             </div>
         </div>

         <span className="text-4xl md:text-5xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400 drop-shadow-sm">
           NFERENCE
         </span>
      </div>
    </div>
    
    <div className="h-1 w-24 bg-gradient-to-r from-transparent via-slate-700 to-transparent mt-4 mb-2"></div>
    <p className="text-slate-500 font-mono text-xs uppercase tracking-[0.3em]">
       Orchestrate Local Intelligence
    </p>
  </div>
);

const SetupScreen: React.FC<SetupScreenProps> = ({ onStart }) => {
  const [agents, setAgents] = useState<Agent[]>([
    { id: '1', name: 'Agent Alpha', role: 'Debater', persona: 'You are a helpful assistant participating in a discussion.', port: '11434', color: 'blue', avatar: 'https://picsum.photos/seed/1/200' },
    { id: '2', name: 'Agent Beta', role: 'Debater', persona: 'You are a critical thinker analyzing the discussion.', port: '12345', color: 'red', avatar: 'https://picsum.photos/seed/2/200' }
  ]);
  const [isInitializing, setIsInitializing] = useState(false);

  const addAgent = () => {
    if (agents.length >= 4) return;
    const nextId = (agents.length + 1).toString();
    const color = AGENT_COLORS[agents.length % AGENT_COLORS.length].value;
    setAgents([
      ...agents,
      { 
        id: crypto.randomUUID(), 
        name: `Agent ${String.fromCharCode(65 + agents.length)}`, 
        role: 'Participant', 
        persona: 'You are a participant in the conference.',
        port: '8080', 
        color, 
        avatar: `https://picsum.photos/seed/${Math.random()}/200` 
      }
    ]);
  };

  const removeAgent = (id: string) => {
    if (agents.length <= 1) return;
    setAgents(agents.filter(a => a.id !== id));
  };

  const updateAgent = (id: string, field: keyof Agent, value: string) => {
    setAgents(agents.map(a => a.id === id ? { ...a, [field]: value } : a));
  };

  const loadPreset = (presetName: 'DEBATE' | 'UN_COUNCIL') => {
    const presetData = PRESETS[presetName];
    const newAgents = presetData.map((p, idx) => ({
      id: crypto.randomUUID(),
      name: p.name,
      role: p.role,
      persona: p.persona,
      color: p.color,
      port: (11434 + idx).toString(),
      avatar: p.avatar,
      isTyping: false
    }));
    setAgents(newAgents);
  };

  const handleStartSimulation = async () => {
    setIsInitializing(true);
    // Simulate initialization delay
    await new Promise(resolve => setTimeout(resolve, 3000));
    onStart(agents);
  };

  if (isInitializing) {
     return (
       <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6 relative overflow-hidden">
          {/* Grid Background */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20 pointer-events-none"></div>
          
          <div className="scale-125 animate-pulse duration-[3000ms]">
            <Logo animateFast />
          </div>
          
          <div className="mt-8 flex flex-col items-center gap-3 relative z-10">
             <div className="text-blue-400 font-mono text-sm tracking-[0.5em] animate-pulse">INITIALIZING SWARM PROTOCOLS</div>
             <div className="flex gap-1.5">
                <div className="w-2 h-2 rounded-full bg-blue-500 animate-[bounce_1s_infinite_0ms]"></div>
                <div className="w-2 h-2 rounded-full bg-blue-500 animate-[bounce_1s_infinite_200ms]"></div>
                <div className="w-2 h-2 rounded-full bg-blue-500 animate-[bounce_1s_infinite_400ms]"></div>
             </div>
          </div>
       </div>
     );
  }

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6 font-sans relative overflow-hidden">
      {/* Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20 pointer-events-none"></div>

      <div className="max-w-5xl w-full space-y-8 relative z-10">
        <Logo />

        {/* Presets */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <button 
            onClick={() => loadPreset('DEBATE')}
            className="flex items-center justify-center gap-4 p-6 rounded-2xl bg-slate-900/80 backdrop-blur-md border border-slate-800 hover:border-blue-500/50 hover:bg-slate-800 transition-all group shadow-lg"
          >
            <div className="p-3 rounded-full bg-blue-500/10 text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-colors">
              <Users size={28} />
            </div>
            <div className="text-left">
              <div className="font-semibold text-slate-100 text-lg">Presidential Debate</div>
              <div className="text-sm text-slate-500">2 Participants (Dem vs Rep)</div>
            </div>
          </button>

          <button 
            onClick={() => loadPreset('UN_COUNCIL')}
            className="flex items-center justify-center gap-4 p-6 rounded-2xl bg-slate-900/80 backdrop-blur-md border border-slate-800 hover:border-emerald-500/50 hover:bg-slate-800 transition-all group shadow-lg"
          >
            <div className="p-3 rounded-full bg-emerald-500/10 text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white transition-colors">
              <Globe size={28} />
            </div>
            <div className="text-left">
              <div className="font-semibold text-slate-100 text-lg">Security Council</div>
              <div className="text-sm text-slate-500">4 Participants (Roundtable)</div>
            </div>
          </button>
        </div>

        {/* Active Instances Panel */}
        <div className="bg-slate-900/90 backdrop-blur-xl rounded-3xl border border-slate-800 p-8 shadow-2xl">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-slate-200 flex items-center gap-3">
              <Monitor size={24} className="text-blue-500" />
              Active Instances
            </h2>
            <button 
              onClick={addAgent}
              disabled={agents.length >= 4}
              className="flex items-center gap-2 px-5 py-2.5 bg-slate-800 hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg text-sm font-medium text-slate-200 transition-colors border border-slate-700"
            >
              <Plus size={18} /> Add Instance
            </button>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            {agents.map((agent) => (
              <div key={agent.id} className="bg-slate-950/50 border border-slate-800 rounded-2xl p-6 relative group hover:border-slate-700 transition-colors shadow-sm">
                 {/* Delete Button */}
                <button 
                  onClick={() => removeAgent(agent.id)}
                  className="absolute top-4 right-4 p-2 text-slate-600 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors"
                  title="Remove Agent"
                >
                  <Trash2 size={18} />
                </button>

                <div className="flex flex-col gap-6">
                  {/* Header Row: Avatar + Name */}
                  <div className="flex items-center gap-5">
                     <div className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold bg-${agent.color}-500/10 text-${agent.color}-500 border border-${agent.color}-500/20 shadow-[0_0_20px_rgba(0,0,0,0.3)] shrink-0 overflow-hidden`}>
                        {agent.avatar.startsWith('http') ? (
                          <img src={agent.avatar} alt={agent.name} className="w-full h-full object-cover opacity-80" />
                        ) : (
                          agent.name.charAt(0)
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <input 
                          type="text" 
                          value={agent.name}
                          onChange={(e) => updateAgent(agent.id, 'name', e.target.value)}
                          placeholder="Agent Name"
                          className="w-full bg-transparent border-b-2 border-transparent focus:border-slate-700 hover:border-slate-800 outline-none text-xl font-bold text-slate-100 placeholder-slate-600 pb-1 transition-colors"
                        />
                        <div className="mt-2">
                            <input 
                                type="text" 
                                value={agent.role}
                                onChange={(e) => updateAgent(agent.id, 'role', e.target.value)}
                                placeholder="Role (e.g. Debater)"
                                className="w-full bg-transparent text-sm text-slate-400 placeholder-slate-600 outline-none border-b border-slate-800 focus:border-blue-500 py-1"
                            />
                        </div>
                      </div>
                  </div>

                  {/* Detailed Persona */}
                   <div className="bg-slate-900/50 rounded-xl p-3 border border-slate-800/50 focus-within:border-slate-700 transition-colors">
                      <label className="text-[10px] uppercase tracking-wider text-slate-500 font-bold mb-2 block">Detailed Persona / System Prompt</label>
                      <textarea 
                          value={agent.persona || ""} 
                          onChange={(e) => updateAgent(agent.id, 'persona', e.target.value)}
                          className="w-full bg-transparent text-sm text-slate-300 placeholder-slate-600 focus:outline-none resize-none scrollbar-thin h-20 leading-relaxed"
                          placeholder="Describe how this agent should behave..."
                      />
                   </div>

                  {/* Settings Row */}
                  <div className="grid grid-cols-2 gap-4">
                      <div>
                         <label className="text-[10px] uppercase tracking-wider text-slate-500 font-bold mb-1.5 block">Local Port</label>
                         <div className="bg-slate-900 rounded-lg border border-slate-800 px-3 py-2 focus-within:border-blue-500/50 transition-colors">
                             <input 
                              type="text" 
                              value={agent.port}
                              onChange={(e) => updateAgent(agent.id, 'port', e.target.value)}
                              className="w-full bg-transparent text-sm font-mono text-slate-300 outline-none placeholder-slate-600"
                              placeholder="11434"
                            />
                         </div>
                      </div>
                      <div className="relative">
                        <label className="text-[10px] uppercase tracking-wider text-slate-500 font-bold mb-1.5 block">Color Theme</label>
                        <div className="relative bg-slate-900 rounded-lg border border-slate-800 px-3 py-2 focus-within:border-blue-500/50 transition-colors">
                             <select 
                                value={agent.color}
                                onChange={(e) => updateAgent(agent.id, 'color', e.target.value)}
                                className="w-full bg-transparent text-sm text-slate-300 outline-none appearance-none relative z-10 cursor-pointer capitalize"
                            >
                                {AGENT_COLORS.map(c => (
                                <option key={c.value} value={c.value}>{c.name}</option>
                                ))}
                            </select>
                            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 z-0" size={14} />
                        </div>
                      </div>
                    </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center pt-8">
          <button 
            onClick={handleStartSimulation}
            className="group relative flex items-center gap-4 px-10 py-5 bg-blue-600 hover:bg-blue-500 text-white rounded-full font-bold text-xl shadow-[0_0_40px_rgba(37,99,235,0.3)] hover:shadow-[0_0_60px_rgba(37,99,235,0.5)] hover:scale-105 transition-all duration-300"
          >
            <span>Initialize Swarm</span>
            <div className="bg-white/20 rounded-full p-1">
                <Play size={24} fill="currentColor" className="ml-0.5" />
            </div>
            <div className="absolute inset-0 rounded-full ring-4 ring-white/10 group-hover:ring-white/20 transition-all"></div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default SetupScreen;
