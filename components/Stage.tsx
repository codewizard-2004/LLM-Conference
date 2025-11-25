import React from 'react';
import { Agent } from '../types';
import { Mic, Globe } from 'lucide-react';

interface StageProps {
  agents: Agent[];
}

const Stage: React.FC<StageProps> = ({ agents }) => {
  const isDebate = agents.length <= 2;

  if (isDebate) {
    return (
      <div className="h-full w-full flex items-center justify-center gap-4 md:gap-12 lg:gap-20 bg-slate-950 relative overflow-hidden px-4">
        {/* Background Atmosphere */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,_#1e293b_0%,_#020617_60%)]" />
        <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-800 to-transparent opacity-50" />

        {agents.map((agent) => (
          <div key={agent.id} className="relative z-10 flex flex-col items-center group max-w-[45%]">
            
            {/* Avatar Circle Container */}
            <div className="relative mb-2 md:mb-4 transition-transform duration-500 hover:-translate-y-2">
               <div className={`
                  w-32 h-32 md:w-56 md:h-56 lg:w-72 lg:h-72 rounded-full 
                  border-[4px] md:border-[6px] border-${agent.color}-900/40 
                  relative overflow-hidden bg-slate-900 
                  shadow-[0_0_30px_rgba(0,0,0,0.5)] md:shadow-[0_0_60px_rgba(0,0,0,0.6)]
                  group-hover:border-${agent.color}-500/30 
                  group-hover:shadow-[0_0_80px_rgba(var(--${agent.color}),0.2)]
                  transition-all duration-700
               `}>
                  {/* Image */}
                  <img 
                    src={agent.avatar} 
                    alt={agent.name} 
                    className={`
                      w-full h-full object-cover 
                      opacity-80 group-hover:opacity-100 
                      transition-all duration-700 
                      scale-105 group-hover:scale-100
                      grayscale-[30%] group-hover:grayscale-0
                    `}
                  />
                  
                  {/* Inner Gradient Overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-t from-${agent.color}-950/90 via-transparent to-transparent opacity-90`} />

                  {/* Active Speaking Ring */}
                  {agent.isTyping && (
                    <div className={`absolute inset-0 border-[6px] border-${agent.color}-500/80 rounded-full animate-pulse shadow-[inset_0_0_30px_rgba(var(--${agent.color}),0.5)]`}></div>
                  )}
               </div>

               {/* Mic Icon Badge */}
               <div className="absolute -bottom-4 md:-bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center z-20">
                   <div className={`
                      w-8 h-8 md:w-12 md:h-12 rounded-full bg-slate-800 border-[2px] md:border-[3px] border-slate-900 
                      flex items-center justify-center shadow-xl
                      transition-all duration-300 group-hover:scale-110
                      ${agent.isTyping ? `bg-${agent.color}-600 text-white border-${agent.color}-900` : 'text-slate-500'}
                   `}>
                       <Mic size={16} className="md:w-5 md:h-5" />
                   </div>
               </div>
            </div>

            {/* Connecting Line */}
            <div className="h-8 md:h-16 w-0.5 bg-gradient-to-b from-slate-700 to-slate-800/0 my-2 md:my-4 opacity-50"></div>

            {/* Candidate Card */}
            <div className={`
                w-full min-w-[160px] md:w-64 lg:w-72 bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 
                border border-slate-800/50
                rounded-lg p-4 md:p-6 md:pb-8
                flex flex-col items-center justify-center text-center 
                shadow-2xl relative overflow-hidden
            `}>
                 {/* Top Colored Accent Line */}
                 <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-1/3 h-[3px] bg-${agent.color}-500 shadow-[0_0_15px_rgba(var(--${agent.color}),1)]`}></div>
                 
                 {/* Bottom Glow */}
                 <div className={`absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-${agent.color}-900/10 to-transparent pointer-events-none`}></div>

                 <div className="space-y-0.5 z-10">
                    {agent.name.split(' ').map((word, i, arr) => (
                      <span key={i} className={`
                        block uppercase tracking-wider font-bold leading-none
                        ${i === arr.length - 1 
                          ? `text-${agent.color}-500 text-2xl md:text-5xl pt-1 md:pt-2 drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]` 
                          : 'text-blue-100/70 text-xs md:text-xl'}
                      `}>
                        {word}
                      </span>
                    ))}
                 </div>

                 <div className={`h-px w-8 bg-slate-800 my-3 md:my-5`}></div>

                 <p className="text-[10px] md:text-xs text-slate-500 font-mono uppercase tracking-[0.25em] truncate max-w-full px-2">
                    {agent.role}
                 </p>
            </div>

          </div>
        ))}
      </div>
    );
  }

  // Roundtable Layout for > 2 agents
  return (
    <div className="h-full w-full relative bg-slate-950 overflow-hidden flex items-center justify-center">
        {/* Table Surface */}
        <div className="w-[120px] h-[120px] md:w-[220px] md:h-[220px] lg:w-[300px] lg:h-[300px] rounded-full border-[8px] md:border-[16px] border-slate-800 bg-slate-900/50 backdrop-blur-sm relative shadow-[0_0_100px_rgba(59,130,246,0.1)] flex items-center justify-center transition-all duration-500">
             <div className="absolute inset-0 rounded-full border border-slate-700 opacity-50"></div>
             {/* Center Logo/Holo */}
             <div className="w-12 h-12 md:w-20 md:h-20 rounded-full bg-slate-800 flex items-center justify-center border border-slate-700 shadow-inner">
                <Globe className="text-slate-600 animate-pulse w-6 h-6 md:w-10 md:h-10" />
             </div>
        </div>

        {/* Agents positioned around circle using CSS transform for better responsiveness */}
        {agents.map((agent, index) => {
          const total = agents.length;
          // Rotate to distribute evenly
          const rotation = (index / total) * 360;

          // Reduced radius to fit within viewports when sidebar is present
          return (
            <div 
              key={agent.id}
              className="absolute top-1/2 left-1/2 w-0 h-0 flex items-center justify-center transition-all duration-500 [--radius:100px] md:[--radius:160px] lg:[--radius:220px]"
              style={{ 
                // Rotate the container to the angle, push out by radius, then un-rotate the content
                transform: `rotate(${rotation}deg) translateY(calc(-1 * var(--radius))) rotate(-${rotation}deg)`
              }}
            >
              <div className="flex flex-col items-center gap-2 md:gap-3 w-28 md:w-36 lg:w-44 text-center group">
                <div className={`relative p-1 rounded-full border-4 transition-colors duration-300 bg-slate-950 z-10 ${agent.isTyping ? `border-${agent.color}-500 shadow-[0_0_30px_rgba(var(--${agent.color}),0.6)]` : `border-slate-800 group-hover:border-${agent.color}-500/50`}`}>
                  <img 
                    src={agent.avatar} 
                    className="w-12 h-12 md:w-16 md:h-16 lg:w-20 lg:h-20 rounded-full bg-slate-800 object-cover"
                    alt={agent.name}
                  />
                  {agent.isTyping && (
                     <div className={`absolute -right-1 -top-1 md:-right-2 md:-top-2 bg-${agent.color}-500 text-white rounded-full p-1.5 shadow-lg animate-bounce`}>
                       <Mic size={12} className="md:w-3.5 md:h-3.5" />
                     </div>
                  )}
                </div>
                
                <div className="bg-slate-900/90 backdrop-blur px-2 py-1.5 md:px-4 md:py-2 rounded-lg border border-slate-700 shadow-xl group-hover:scale-105 transition-transform w-full max-w-[120px] md:max-w-[160px]">
                  <div className={`font-bold text-${agent.color}-400 text-xs md:text-sm truncate`}>{agent.name}</div>
                  <div className="text-[9px] md:text-[10px] text-slate-500 uppercase font-semibold truncate">{agent.role}</div>
                </div>
              </div>
            </div>
          );
        })}
    </div>
  );
};

export default Stage;