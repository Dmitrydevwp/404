import React, { useEffect, useState, useRef } from 'react';

const generateLog = () => {
  const actions = ['Request initiated', 'Searching...', 'Handshake failed', 'Retrying connection', 'Packet lost', 'Accepting outcome', 'Void detected', 'Null pointer exception', 'System unstable'];
  const timestamp = new Date().toLocaleTimeString('en-US', { hour12: false });
  const action = actions[Math.floor(Math.random() * actions.length)];
  return `[${timestamp}] ${action}`;
};

export const SystemLog = () => {
  const [logs, setLogs] = useState<string[]>([
    '[00:00:01] Request initiated.',
    '[00:00:02] Searching...',
    '[00:00:03] Nothing found.',
    '[00:00:04] Accepting outcome.'
  ]);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setLogs(prev => {
        const newLogs = [...prev, generateLog()];
        if (newLogs.length > 20) newLogs.shift();
        return newLogs;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <section className="py-20 px-6 w-full border-b border-white/5">
      <div className="max-w-4xl mx-auto">
        <h3 className="font-mono text-xs text-muted-foreground mb-4 opacity-50">SYSTEM_LOGS // LIVE_FEED</h3>
        <div 
          ref={containerRef}
          className="h-64 overflow-hidden border border-white/10 bg-black/80 p-6 font-mono text-xs md:text-sm text-green-500/80 shadow-inner shadow-black relative"
        >
          <div className="absolute top-0 left-0 right-0 h-8 bg-gradient-to-b from-black/80 to-transparent pointer-events-none" />
          <div className="flex flex-col gap-2">
            {logs.map((log, i) => (
              <div key={i} className="opacity-70 hover:opacity-100 transition-opacity">
                <span className="text-white/30 mr-2">{'>'}</span>
                {log}
              </div>
            ))}
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-black/80 to-transparent pointer-events-none" />
        </div>
      </div>
    </section>
  );
};
