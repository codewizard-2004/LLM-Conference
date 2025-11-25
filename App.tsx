import React, { useState, useEffect, useCallback } from 'react';
import SetupScreen from './components/SetupScreen';
import Stage from './components/Stage';
import ChatInterface from './components/ChatInterface';
import PerformanceMonitor from './components/PerformanceMonitor';
import { Agent, ViewMode, Message } from './types';
import { Settings, LogOut } from 'lucide-react';

// Simulated dummy responses for frontend demo
const DUMMY_RESPONSES = [
  "That is a complex issue. From my perspective, we must consider the economic implications first.",
  "I strongly disagree with my colleague. The historical precedence suggests otherwise.",
  "We need to prioritize unity and international cooperation on this matter.",
  "Let's look at the data. The statistics clearly show a different trend.",
  "Could you clarify the parameters of that question? It seems hypothetically flawed.",
  "This aligns perfectly with our party's platform of growth and stability.",
  "Absolutely preposterous! The people demand real action, not just words.",
];

function App() {
  const [viewMode, setViewMode] = useState<ViewMode>('setup');
  const [agents, setAgents] = useState<Agent[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showPerformance, setShowPerformance] = useState(false);

  // Initialize metrics
  useEffect(() => {
     if (viewMode === 'conference') {
        setAgents(prev => prev.map(a => ({
           ...a,
           metrics: {
              gpuUtil: Math.floor(Math.random() * 30),
              memory: 2048 + Math.floor(Math.random() * 1000),
              tps: 0,
              latency: 20 + Math.floor(Math.random() * 30),
              temperature: 60,
              totalTokens: 0
           }
        })));
        setShowPerformance(true); // Default to open for the demo
     }
  }, [viewMode]);

  // Simulation Loop for Metrics
  useEffect(() => {
    if (viewMode !== 'conference') return;

    const interval = setInterval(() => {
      setAgents(currentAgents => 
        currentAgents.map(agent => {
            const isThinking = agent.isTyping;
            // Simulate realistic fluctuation
            const targetGpu = isThinking ? 85 + Math.random() * 14 : 5 + Math.random() * 10;
            const targetTps = isThinking ? 45 + Math.random() * 20 : 0;
            const memoryFluctuation = Math.random() * 50 - 25;
            
            // Smooth transitions would require more state, doing jumpy updates for now is fine for "live" feel
            return {
                ...agent,
                metrics: {
                    gpuUtil: Math.round(targetGpu),
                    memory: Math.max(1024, (agent.metrics?.memory || 2048) + memoryFluctuation),
                    tps: Math.round(targetTps),
                    latency: Math.max(5, (agent.metrics?.latency || 30) + (Math.random() * 10 - 5)),
                    temperature: isThinking ? Math.min(90, (agent.metrics?.temperature || 60) + 2) : Math.max(40, (agent.metrics?.temperature || 60) - 1),
                    totalTokens: (agent.metrics?.totalTokens || 0) + (isThinking ? Math.floor(targetTps / 2) : 0) // rough approx since interval is 500ms? No, 1000ms.
                }
            };
        })
      );
    }, 1000);

    return () => clearInterval(interval);
  }, [viewMode]);

  const handleStart = (configAgents: Agent[]) => {
    setAgents(configAgents);
    setViewMode('conference');
    setMessages([{
      id: 'init',
      senderId: 'system',
      text: `Conference initialized with ${configAgents.length} participants.`,
      timestamp: Date.now(),
      type: 'system'
    }]);
  };

  const handleReset = () => {
    setViewMode('setup');
    setMessages([]);
    setAgents([]);
  };

  const simulateAgentResponse = useCallback(async () => {
    setIsProcessing(true);
    
    // Pick 1-2 random agents to respond
    const responders = agents
      .sort(() => 0.5 - Math.random())
      .slice(0, Math.floor(Math.random() * 2) + 1);

    for (const agent of responders) {
      // Set typing state
      setAgents(prev => prev.map(a => a.id === agent.id ? { ...a, isTyping: true } : a));
      
      // Artificial delay for "thinking"
      await new Promise(resolve => setTimeout(resolve, 1500 + Math.random() * 2000));

      const responseText = DUMMY_RESPONSES[Math.floor(Math.random() * DUMMY_RESPONSES.length)];
      
      const newMessage: Message = {
        id: crypto.randomUUID(),
        senderId: agent.id,
        text: responseText,
        timestamp: Date.now(),
        type: 'text'
      };

      setMessages(prev => [...prev, newMessage]);
      setAgents(prev => prev.map(a => a.id === agent.id ? { ...a, isTyping: false } : a));
      
      // Small pause between multiple speakers
      await new Promise(resolve => setTimeout(resolve, 800));
    }
    
    setIsProcessing(false);
  }, [agents]);

  const handleUserMessage = (text: string) => {
    const newMessage: Message = {
      id: crypto.randomUUID(),
      senderId: 'moderator',
      text,
      timestamp: Date.now(),
      type: 'text'
    };
    setMessages(prev => [...prev, newMessage]);
    
    // Trigger simulation
    setTimeout(simulateAgentResponse, 1000);
  };

  if (viewMode === 'setup') {
    return <SetupScreen onStart={handleStart} />;
  }

  return (
    <div className="h-screen w-screen flex flex-col bg-slate-950 overflow-hidden text-slate-200 font-sans">
      {/* Top Bar */}
      <header className="h-14 border-b border-slate-800 bg-slate-900 flex items-center justify-between px-6 z-10 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
          <h1 className="font-bold tracking-wider text-sm uppercase text-slate-300">
            Live Simulation <span className="text-slate-600 mx-2">|</span> {agents.length} Nodes Active
          </h1>
        </div>
        <button 
          onClick={handleReset}
          className="flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-red-400 transition-colors"
        >
          <LogOut size={14} /> End Session
        </button>
      </header>

      {/* Main Content Area - Split View */}
      <div className="flex-1 flex overflow-hidden">
        {/* Stage Area (Left/Top) */}
        <div className="flex-1 relative shadow-inner overflow-hidden flex flex-col">
           <div className="flex-1 relative">
             <Stage agents={agents} />
             
             {/* Simple Top Left Info */}
             <div className="absolute top-4 left-4 bg-black/20 backdrop-blur-sm p-3 rounded-lg border border-slate-800/50 text-[10px] text-slate-500 font-mono pointer-events-none">
                <div className="mb-1">HOST: localhost</div>
                <div className="mb-1">RENDER: WEBGL-SIM</div>
                <div className="text-blue-500">SECURE CONNECTION</div>
             </div>
           </div>

           {/* Performance Monitor Overlay */}
           <PerformanceMonitor 
              agents={agents} 
              visible={showPerformance} 
              onToggle={() => setShowPerformance(!showPerformance)} 
           />
        </div>

        {/* Chat Panel (Right/Bottom) */}
        <div className="w-[400px] shrink-0 z-20 h-full border-l border-slate-800">
          <ChatInterface 
            messages={messages} 
            agents={agents}
            onSendMessage={handleUserMessage}
            isProcessing={isProcessing}
          />
        </div>
      </div>
    </div>
  );
}

export default App;