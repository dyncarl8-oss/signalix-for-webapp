import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Terminal, 
  Activity, 
  Cpu, 
  Zap, 
  TrendingUp, 
  TrendingDown, 
  ShieldAlert,
  BrainCircuit,
  Hash,
  Scan,
  Radar,
  BarChart4,
  Target,
  Menu,
  RotateCcw,
  CheckCircle2,
  Database,
  Scale,
  Sparkles,
  Clock // Added import
} from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import heroBg from "@assets/generated_images/ultra-futuristic_cyberpunk_ai_core_background.png";

// --- Types & Mock Data ---

type Timeframe = "M1" | "M5" | "M15" | "H1" | "H4" | "D1";

type Message = {
  id: string;
  sender: "system" | "ai";
  type: "text" | "pair_selector" | "tf_selector" | "analysis_sequence";
  content: React.ReactNode;
  timestamp: string;
  pair?: string;
  tf?: string;
};

const CRYPTO_PAIRS: string[] = [
  "BTC/USDT", "ETH/USDT", "XRP/USDT", "BNB/USDT", "SOL/USDT", "TRX/USDT", "DOGE/USDT", "ADA/USDT",
  "LINK/USDT", "HYPE/USDT", "XMR/USDT", "LTC/USDT", "HBAR/USDT", "AVAX/USDT", "SUI/USDT", "SHIB/USDT",
  "WLFI/USDT", "UNI/USDT", "DOT/USDT", "AAVE/USDT", "PEPE/USDT", "XLM/USDT", "ONDO/USDT", "ALGO/USDT"
];

const FOREX_PAIRS: string[] = ["EUR/USD", "GBP/USD", "AUD/USD"];

const TIMEFRAMES: Timeframe[] = ["M1", "M5", "M15", "H1", "H4", "D1"];

// --- Sequence Components ---

const AnalysisStep = ({ title, description, time, icon: Icon, children, isComplete }: { 
  title: string; 
  description: string; 
  time: string; 
  icon: any; 
  children?: React.ReactNode;
  isComplete: boolean;
}) => (
  <div className={`border rounded-xl transition-all duration-500 mb-6 group ${isComplete ? 'border-success/30 bg-success/5' : 'border-primary/30 bg-primary/5 shadow-[0_0_15px_-5px_hsl(270_100%_60%_/_0.2)]'}`}>
    <div className="p-5 flex items-center justify-between border-b border-white/5 backdrop-blur-md">
      <div className="flex items-center gap-4">
        <div className={`p-3 rounded-xl transition-all duration-500 ${isComplete ? 'bg-success/20 text-success shadow-[0_0_10px_hsl(150_100%_50%_/_0.3)]' : 'bg-primary/20 text-primary animate-pulse shadow-[0_0_15px_hsl(270_100%_60%_/_0.3)]'}`}>
          <Icon className="w-6 h-6" />
        </div>
        <div>
          <h4 className="text-sm font-display font-bold text-white flex items-center gap-2 uppercase tracking-wider">
            {title}
            {isComplete && <CheckCircle2 className="w-4 h-4 text-success" />}
          </h4>
          <p className="text-[10px] text-muted-foreground font-mono uppercase tracking-widest mt-0.5">{description} // {time}</p>
        </div>
      </div>
      <div className="h-5 w-5 rounded-full border border-white/10 flex items-center justify-center">
        {isComplete && <div className="w-2.5 h-2.5 rounded-full bg-success shadow-[0_0_10px_hsl(150_100%_50%)]" />}
      </div>
    </div>
    <AnimatePresence>
      {children && (
        <motion.div 
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          className="p-5 bg-black/60 backdrop-blur-sm"
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

const SequenceExecution = ({ pair, tf }: { pair: string; tf: string }) => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setStep(1), 1500),
      setTimeout(() => setStep(2), 4000),
      setTimeout(() => setStep(3), 7000),
      setTimeout(() => setStep(4), 10000),
      setTimeout(() => setStep(5), 13000),
    ];
    return () => timers.forEach(t => clearTimeout(t));
  }, []);

  return (
    <div className="max-w-3xl w-full">
      <AnalysisStep 
        title="Data Collection" 
        description="Connecting to global exchange hubs" 
        time="1.5s" 
        icon={Database}
        isComplete={step > 0}
      >
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 font-mono">
          <div className="bg-white/5 p-3 rounded-lg border border-white/5">
            <div className="text-[9px] text-muted-foreground mb-1 uppercase tracking-tighter">Live Price</div>
            <div className="text-lg font-bold text-white">$98,420.50</div>
          </div>
          <div className="bg-white/5 p-3 rounded-lg border border-white/5">
            <div className="text-[9px] text-muted-foreground mb-1 uppercase tracking-tighter">24h Delta</div>
            <div className="text-lg font-bold text-destructive">-1.83%</div>
          </div>
          <div className="bg-white/5 p-3 rounded-lg border border-white/5">
            <div className="text-[9px] text-muted-foreground mb-1 uppercase tracking-tighter">Volume Intensity</div>
            <div className="text-lg font-bold text-primary">HIGH</div>
          </div>
          <div className="bg-white/5 p-3 rounded-lg border border-white/5">
            <div className="text-[9px] text-muted-foreground mb-1 uppercase tracking-tighter">Market Depth</div>
            <div className="text-lg font-bold text-secondary">DEEP</div>
          </div>
        </div>
      </AnalysisStep>

      {step >= 1 && (
        <AnalysisStep 
          title="Technical Analysis" 
          description="Neural processing of 23+ vectors" 
          time="4.0s" 
          icon={Activity}
          isComplete={step > 1}
        >
          <div className="space-y-4">
            <div className="text-[10px] font-bold text-secondary uppercase tracking-widest flex items-center gap-2">
              <Sparkles className="w-3 h-3" /> Momentum Matrix
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex justify-between items-center bg-white/5 p-2.5 rounded border border-white/5">
                <span className="text-xs text-white/60 font-display">RSI <Badge variant="outline" className="text-[9px] ml-2 bg-white/5 border-white/10">NEUTRAL</Badge></span>
                <span className="font-mono text-xs text-white">67.4</span>
              </div>
              <div className="flex justify-between items-center bg-white/5 p-2.5 rounded border border-white/5">
                <span className="text-xs text-white/60 font-display">MACD <Badge variant="outline" className="text-primary border-primary/30 text-[9px] ml-2 bg-primary/5">UP</Badge></span>
                <span className="font-mono text-xs text-primary">0.0012</span>
              </div>
            </div>
          </div>
        </AnalysisStep>
      )}

      {step >= 2 && (
        <AnalysisStep 
          title="Signal Aggregation" 
          description="Synthesizing probability clusters" 
          time="3.0s" 
          icon={Scale}
          isComplete={step > 2}
        >
          <div className="flex gap-4 mb-5">
            <div className="flex-1 bg-success/10 border border-success/30 rounded-xl p-4 text-center shadow-[0_0_15px_-5px_hsl(150_100%_50%_/_0.3)]">
              <div className="text-3xl font-display font-bold text-success">5</div>
              <div className="text-[10px] text-success/70 uppercase tracking-widest mt-1">Bullish</div>
            </div>
            <div className="flex-1 bg-destructive/10 border border-destructive/30 rounded-xl p-4 text-center">
              <div className="text-3xl font-display font-bold text-destructive">0</div>
              <div className="text-[10px] text-destructive/70 uppercase tracking-widest mt-1">Bearish</div>
            </div>
            <div className="flex-1 bg-white/5 border border-white/10 rounded-xl p-4 text-center">
              <div className="text-3xl font-display font-bold text-white/40">4</div>
              <div className="text-[10px] text-white/30 uppercase tracking-widest mt-1">Neutral</div>
            </div>
          </div>
          <div className="space-y-3 font-mono text-xs bg-white/5 p-4 rounded-xl border border-white/5">
             <div className="flex justify-between">
               <span className="text-muted-foreground uppercase tracking-tighter">Signal Alignment</span>
               <span className="text-primary font-bold">55.6%</span>
             </div>
             <div className="flex justify-between">
               <span className="text-muted-foreground uppercase tracking-tighter">Consensus Level</span>
               <span className="text-secondary">OPTIMAL</span>
             </div>
          </div>
        </AnalysisStep>
      )}

      {step >= 3 && (
        <AnalysisStep 
          title="AI Deep Analysis" 
          description="Quantum reasoning protocol active" 
          time="12.2s" 
          icon={BrainCircuit}
          isComplete={step > 3}
        >
          <div className="text-sm leading-relaxed text-white/80 font-ui bg-black/60 p-5 rounded-xl border border-accent/20 italic shadow-[inset_0_0_20px_rgba(320,100,60,0.1)]">
            "Initiating forecasting protocol... analyzing {pair} market structure. I have identified a dominant local uptrend. The {tf} timeframe shows clear accumulation patterns near psychological support levels. Technical oscillators are aligning for a volatility breakout. Probability matrix suggests an immediate upward resolution targeting recent liquidity highs. Confidence level exceeds standard deviation."
          </div>
        </AnalysisStep>
      )}

      {step >= 4 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          className="mt-8"
        >
          <div className="border-2 border-primary/50 rounded-3xl bg-primary/10 p-8 relative overflow-hidden shadow-[0_0_50px_-10px_hsl(270_100%_60%_/_0.3)] backdrop-blur-xl">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-transparent via-primary to-transparent animate-scanline opacity-50" />
            <div className="absolute inset-0 holographic-grid opacity-10 pointer-events-none" />
            
            <div className="flex justify-between items-start mb-10 relative z-10">
              <div>
                <div className="text-[11px] text-primary font-bold uppercase tracking-[0.3em] mb-2 flex items-center gap-2 drop-shadow-[0_0_10px_currentColor]">
                  <Scan className="w-4 h-4" /> Final AI Verdict
                </div>
                <h2 className="text-7xl font-display font-black text-success tracking-tighter drop-shadow-[0_0_20px_hsl(150_100%_50%)]">UP</h2>
                <div className="text-sm text-white/60 font-mono mt-2 flex items-center gap-2">
                  <Radar className="w-4 h-4 text-primary" /> HORIZON: 3-5m (HIGH INTENSITY)
                </div>
              </div>
              <div className="text-right">
                <div className="text-7xl font-mono font-black text-success tracking-tighter drop-shadow-[0_0_20px_hsl(150_100%_50%)]">97%</div>
                <div className="text-[11px] text-white/40 uppercase tracking-[0.3em] mt-2">AI Confidence</div>
              </div>
            </div>

            <div className="space-y-6 relative z-10">
              <div>
                <div className="text-[11px] text-success font-bold uppercase tracking-[0.2em] mb-4 flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4" /> Bullish Drivers
                </div>
                <div className="space-y-2.5">
                  <div className="bg-success/10 border border-success/30 rounded-xl p-4 text-sm text-white/90 flex items-center gap-4 transition-all hover:bg-success/20">
                    <div className="w-2 h-2 rounded-full bg-success shadow-[0_0_10px_hsl(150_100%_50%)]" /> 
                    <span>Market regime is confirmed <span className="text-success font-bold underline decoration-success/30">TRENDING</span> with 327.0 buy pressure.</span>
                  </div>
                  <div className="bg-success/10 border border-success/30 rounded-xl p-4 text-sm text-white/90 flex items-center gap-4 transition-all hover:bg-success/20">
                    <div className="w-2 h-2 rounded-full bg-success shadow-[0_0_10px_hsl(150_100%_50%)]" /> 
                    <span>Neural analysis identifies confirmed bullish cross on the H1 matrix.</span>
                  </div>
                </div>
              </div>

              <div>
                <div className="text-[11px] text-warning font-bold uppercase tracking-[0.2em] mb-4 flex items-center gap-3">
                  <ShieldAlert className="w-4 h-4" /> Critical Risks
                </div>
                <div className="space-y-2.5">
                  <div className="bg-warning/10 border border-warning/30 rounded-xl p-4 text-sm text-white/90 flex items-center gap-4">
                    <div className="w-2 h-2 rounded-full bg-warning shadow-[0_0_10px_hsl(40_100%_50%)]" /> 
                    <span>Local RSI is peaking at 67.4 - potential for minor exhaustion before expansion.</span>
                  </div>
                </div>
              </div>

              <div className="pt-8 flex justify-between items-center border-t border-white/10 mt-10">
                <span className="text-xs text-muted-foreground font-mono uppercase tracking-[0.4em]">Signal Integrity Score</span>
                <span className="text-3xl font-display font-black text-primary drop-shadow-[0_0_15px_hsl(270_100%_60%)]">94.8</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default function Dashboard() {
  const [messages, setMessages] = useState<Message[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  const now = () => new Date().toLocaleTimeString([], { hour12: false, hour: '2-digit', minute:'2-digit' });

  useEffect(() => {
    setMessages([
      {
        id: "welcome",
        sender: "ai",
        type: "text",
        content: "Welcome to SignalixAI! I provide real-time crypto and forex predictions powered by AI analysis. Simply pick a trading pair below to get started.",
        timestamp: now()
      },
      {
        id: "pair-selector",
        sender: "system",
        type: "pair_selector",
        content: null,
        timestamp: now()
      }
    ]);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
    }
  }, [messages]);

  const handlePairSelect = (pair: string) => {
    setMessages(prev => [
      ...prev.filter(m => m.type !== "pair_selector"),
      {
        id: `sel-${pair}`,
        sender: "system",
        type: "text",
        content: <div className="text-primary font-bold drop-shadow-[0_0_10px_hsl(270_100%_60%)] flex items-center gap-2"><Target className="w-4 h-4" /> Target Acquisition: {pair}</div>,
        timestamp: now()
      },
      {
        id: "tf-selector",
        sender: "ai",
        type: "tf_selector",
        content: `Initiating deep scan for ${pair}. Define temporal horizon:`,
        pair,
        timestamp: now()
      }
    ]);
  };

  const handleTfSelect = (tf: string, pair: string) => {
    setMessages(prev => [
      ...prev.filter(m => m.type !== "tf_selector"),
      {
        id: `tf-sel-${tf}`,
        sender: "system",
        type: "text",
        content: <div className="text-secondary font-bold drop-shadow-[0_0_10px_hsl(190_100%_50%)] flex items-center gap-2"><Clock className="w-4 h-4" /> Timeframe Horizon: {tf}</div>,
        timestamp: now()
      },
      {
        id: `sequence-${Date.now()}`,
        sender: "ai",
        type: "analysis_sequence",
        content: <SequenceExecution pair={pair} tf={tf} />,
        pair,
        tf,
        timestamp: now()
      }
    ]);

    setTimeout(() => {
       setMessages(prev => [...prev, {
         id: "after-msg",
         sender: "ai",
         type: "text",
         content: "Scan cycle complete. Awaiting new target initialization.",
         timestamp: now()
       }, {
         id: `pair-selector-${Date.now()}`,
         sender: "system",
         type: "pair_selector",
         content: null,
         timestamp: now()
       }]);
    }, 15000);
  };

  return (
    <div className="flex flex-col h-screen bg-[#020205] text-white font-ui selection:bg-primary/40 relative overflow-hidden">
      {/* Immersive Background */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-10 blur-sm scale-105"
          style={{ backgroundImage: `url(${heroBg})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#020205]/80 via-transparent to-[#020205]" />
        <div className="absolute inset-0 holographic-grid opacity-10 pointer-events-none" />
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[120px] animate-pulse delay-1000" />
      </div>

      {/* Header */}
      <header className="h-16 border-b border-white/5 flex items-center justify-between px-6 bg-black/40 backdrop-blur-xl shrink-0 z-50">
        <div className="flex items-center gap-6">
          <Button variant="ghost" size="icon" className="text-white/40 hover:text-white transition-colors">
            <Menu className="w-6 h-6" />
          </Button>
          <div className="flex items-center gap-3">
             <div className="w-9 h-9 bg-gradient-to-tr from-primary to-accent rounded-xl flex items-center justify-center p-0.5 shadow-[0_0_15px_rgba(270,100,60,0.3)]">
                <div className="w-full h-full rounded-[10px] overflow-hidden border border-white/20">
                   <img src="https://api.dicebear.com/7.x/bottts/svg?seed=Signalix" alt="Avatar" className="w-full h-full object-cover" />
                </div>
             </div>
             <div>
               <div className="text-sm font-display font-black leading-none tracking-tight">PRINCE6A</div>
               <div className="text-[10px] text-primary font-mono uppercase tracking-widest mt-1 opacity-70">Authenticated // Tier 0</div>
             </div>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl px-4 py-2 h-10 backdrop-blur-md">
            <Zap className="w-4 h-4 text-primary fill-current drop-shadow-[0_0_8px_currentColor]" />
            <span className="text-xs font-mono font-bold text-white/90">9,964 CREDITS</span>
          </div>
          <Button size="sm" className="h-10 bg-primary hover:bg-primary/90 text-white font-black text-xs px-5 rounded-xl border border-white/10 shadow-[0_0_15px_rgba(270,100,60,0.3)] uppercase tracking-widest transition-all hover:scale-105 active:scale-95">
            Get Unlimited
          </Button>
          <Button variant="ghost" size="sm" onClick={() => window.location.reload()} className="h-10 text-white/50 gap-2 text-xs hover:bg-white/5 px-4">
            <RotateCcw className="w-4 h-4" /> Reset
          </Button>
        </div>
      </header>

      {/* Chat Area */}
      <ScrollArea ref={scrollRef} className="flex-1 px-6 py-10 relative z-10">
        <div className="max-w-4xl mx-auto space-y-12 pb-24">
          <AnimatePresence mode="popLayout">
            {messages.map((msg) => (
              <motion.div 
                key={msg.id}
                initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                className="flex gap-6"
              >
                {/* Avatar */}
                <div className="shrink-0 pt-2">
                  {msg.sender === "ai" ? (
                    <div className="w-10 h-10 rounded-2xl bg-primary/20 border border-primary/40 flex items-center justify-center shadow-[0_0_15px_hsl(270_100%_60%_/_0.3)] relative group">
                       <div className="absolute inset-0 bg-primary/10 rounded-2xl animate-pulse" />
                       <Zap className="w-5 h-5 text-primary fill-current relative z-10" />
                    </div>
                  ) : (
                    <div className="w-10 h-10 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center opacity-50">
                       <Terminal className="w-5 h-5 text-white" />
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2.5">
                    <span className={`text-[11px] font-display font-black uppercase tracking-[0.2em] ${msg.sender === "ai" ? "text-primary drop-shadow-[0_0_8px_currentColor]" : "text-white/30"}`}>
                      {msg.sender === "ai" ? "SIGNALIX_AI" : "SYS_LOG"}
                    </span>
                    <div className="h-px w-10 bg-white/10" />
                    <span className="text-[10px] text-white/10 font-mono">{msg.timestamp}</span>
                  </div>

                  <div className="max-w-full">
                    {msg.type === "text" && (
                      <div className="text-base text-white/90 leading-relaxed max-w-2xl bg-white/[0.04] p-6 rounded-3xl rounded-tl-none border border-white/10 backdrop-blur-xl shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)]">
                        {msg.content}
                      </div>
                    )}

                    {msg.type === "tf_selector" && (
                      <div className="space-y-6">
                         <div className="text-base text-white/90 bg-white/[0.04] p-6 rounded-3xl rounded-tl-none border border-white/10 backdrop-blur-xl shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)]">
                            {msg.content}
                         </div>
                         <div className="flex flex-wrap gap-3">
                           {TIMEFRAMES.map(tf => (
                             <Button
                               key={tf}
                               onClick={() => handleTfSelect(tf, msg.pair!)}
                               variant="outline"
                               className="h-12 min-w-[80px] border-white/10 hover:border-primary hover:bg-primary/10 font-display font-bold text-xs bg-black/60 rounded-xl transition-all hover:shadow-[0_0_15px_rgba(270,100,60,0.2)] hover:scale-105 active:scale-95"
                             >
                               {tf}
                             </Button>
                           ))}
                         </div>
                      </div>
                    )}

                    {msg.type === "pair_selector" && (
                      <div className="bg-white/[0.04] rounded-[2.5rem] p-8 border border-white/10 space-y-10 backdrop-blur-xl shadow-[0_20px_50px_-10px_rgba(0,0,0,0.5)]">
                         <div className="relative">
                           <div className="text-[11px] font-display font-black text-white/30 uppercase tracking-[0.4em] mb-6 flex items-center gap-4">
                             <div className="h-px flex-1 bg-gradient-to-r from-transparent to-white/10" /> 
                             CRYPTO ASSETS 
                             <div className="h-px flex-1 bg-gradient-to-l from-transparent to-white/10" />
                           </div>
                           <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                             {CRYPTO_PAIRS.map(pair => (
                               <Button
                                 key={pair}
                                 onClick={() => handlePairSelect(pair)}
                                 variant="outline"
                                 className="h-11 border-white/10 hover:border-primary hover:bg-primary/10 font-mono text-[11px] bg-black/40 rounded-xl transition-all hover:scale-105 active:scale-95 group overflow-hidden"
                               >
                                 <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                                 <span className="relative z-10 font-bold">{pair}</span>
                               </Button>
                             ))}
                           </div>
                         </div>
                         <div className="relative">
                           <div className="text-[11px] font-display font-black text-white/30 uppercase tracking-[0.4em] mb-6 flex items-center gap-4">
                             <div className="h-px flex-1 bg-gradient-to-r from-transparent to-white/10" /> 
                             FOREX MARKETS 
                             <div className="h-px flex-1 bg-gradient-to-l from-transparent to-white/10" />
                           </div>
                           <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                             {FOREX_PAIRS.map(pair => (
                               <Button
                                 key={pair}
                                 onClick={() => handlePairSelect(pair)}
                                 variant="outline"
                                 className="h-11 border-white/10 hover:border-secondary hover:bg-secondary/10 font-mono text-[11px] bg-black/40 rounded-xl transition-all hover:scale-105 active:scale-95 group"
                               >
                                 <div className="absolute inset-0 bg-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                                 <span className="relative z-10 font-bold">{pair}</span>
                               </Button>
                             ))}
                           </div>
                         </div>
                      </div>
                    )}

                    {msg.type === "analysis_sequence" && msg.content}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </ScrollArea>
    </div>
  );
}
