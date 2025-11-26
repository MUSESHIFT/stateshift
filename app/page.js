'use client';

import React, { useState } from 'react';

export default function StateshiftInterface() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { type: 'system', text: 'STATESHIFT SONIC PROTOCOL ONLINE' },
    { type: 'system', text: 'describe your state or type \'help\' for commands' }
  ]);
  const [pathways, setPathways] = useState(null);
  const [loading, setLoading] = useState(false);
  
  // Use environment variable or fallback to localhost for development
  const webhookBase = process.env.NEXT_PUBLIC_WEBHOOK_URL || 'http://localhost:5678/webhook';

  const addMessage = (type, text) => {
    setMessages(prev => [...prev, { type, text, timestamp: Date.now() }]);
  };

  const detectState = async () => {
    if (!input.trim()) return;
    
    setLoading(true);
    addMessage('user', input);
    
    try {
      const response = await fetch(`${webhookBase}/stateshift`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_input: input,
          context: '',
          capacity: null
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();
      
      addMessage('system', `STATE DETECTED: ${data.detected_state.toUpperCase()}`);
      addMessage('system', data.reasoning);
      addMessage('system', '\nAVAILABLE PATHWAYS:');
      
      data.pathway_options.forEach((pathway, i) => {
        addMessage('pathway', 
          `${i + 1}. ${pathway.target_state.toUpperCase()}\n` +
          `   ${pathway.pathway}\n` +
          `   ${pathway.physical_effect}\n` +
          `   duration: ${pathway.duration}` +
          (pathway.warning ? `\n   ⚠️  ${pathway.warning}` : '')
        );
      });
      
      addMessage('system', '\ntype pathway number + optional params:');
      addMessage('system', 'examples: "1" or "1, 45 min, 95% new" or "2, all new"');
      
      setPathways(data);
      setInput('');
    } catch (error) {
      addMessage('error', `CONNECTION FAILED: ${error.message}`);
      addMessage('error', `Check webhook URL: ${webhookBase}/stateshift`);
    } finally {
      setLoading(false);
    }
  };

  const generatePlaylist = async (choice) => {
    if (!pathways) return;
    
    setLoading(true);
    
    const parts = choice.split(',').map(p => p.trim());
    const pathwayIndex = parseInt(parts[0]) - 1;
    
    if (pathwayIndex < 0 || pathwayIndex >= pathways.pathway_options.length) {
      addMessage('error', 'INVALID PATHWAY NUMBER');
      setLoading(false);
      return;
    }
    
    const selectedPathway = pathways.pathway_options[pathwayIndex];
    
    let duration = 40;
    let discovery = 90;
    
    parts.forEach(part => {
      if (part.includes('min')) {
        duration = parseInt(part);
      }
      if (part.includes('%') || part.includes('new')) {
        const match = part.match(/(\d+)/);
        if (match) discovery = parseInt(match[1]);
        if (part.includes('all new')) discovery = 100;
      }
    });
    
    addMessage('user', `generating: ${pathways.detected_state} → ${selectedPathway.target_state}, ${duration} min, ${discovery}% discovery`);
    
    try {
      const response = await fetch(`${webhookBase}/stateshift/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source_state: pathways.detected_state,
          target_state: selectedPathway.target_state,
          duration: duration,
          discovery_percentage: discovery,
          spotify_user_id: 'amonette8'
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const result = await response.text();
      
      addMessage('system', '\nPLAYLIST GENERATED:');
      addMessage('playlist', result);
      
      setPathways(null);
      setInput('');
    } catch (error) {
      addMessage('error', `GENERATION FAILED: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;
    
    if (input.toLowerCase() === 'help') {
      addMessage('system', 'COMMANDS:');
      addMessage('system', '• describe your state (freeform text)');
      addMessage('system', '• "direct: fraymark → clearmark, 40 min, 95% new"');
      addMessage('system', '• "surprise me, 60 min, all new"');
      addMessage('system', '• "clear" (reset conversation)');
      setInput('');
      return;
    }
    
    if (input.toLowerCase() === 'clear') {
      setMessages([
        { type: 'system', text: 'STATESHIFT SONIC PROTOCOL ONLINE' },
        { type: 'system', text: 'describe your state or type \'help\' for commands' }
      ]);
      setPathways(null);
      setInput('');
      return;
    }
    
    if (input.toLowerCase().includes('direct:')) {
      const command = input.replace(/direct:\s*/i, '');
      const [transition, ...params] = command.split(',').map(s => s.trim());
      const [source, target] = transition.split('→').map(s => s.trim());
      
      let duration = 40;
      let discovery = 90;
      
      params.forEach(param => {
        if (param.includes('min')) duration = parseInt(param);
        if (param.includes('%') || param.includes('new')) {
          const match = param.match(/(\d+)/);
          if (match) discovery = parseInt(match[1]);
          if (param.includes('all new')) discovery = 100;
        }
      });
      
      addMessage('user', input);
      
      const fakePathways = {
        detected_state: source,
        pathway_options: [{ target_state: target }]
      };
      setPathways(fakePathways);
      generatePlaylist('1, ' + duration + ' min, ' + discovery + '% new');
      return;
    }
    
    if (pathways && /^\d+/.test(input)) {
      generatePlaylist(input);
      return;
    }
    
    detectState();
  };

  return (
    <div className="min-h-screen bg-black text-green-400 p-4 flex flex-col">
      {/* Header */}
      <div className="border-2 border-green-400 p-4 mb-4">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h1 className="text-2xl font-bold tracking-wider">STATESHIFT_PROTOCOL</h1>
            <p className="text-green-500 text-sm">nervous system × sonic architecture v∆</p>
          </div>
          <div className="text-right text-xs">
            <div className="text-green-500">museshift.com</div>
            <div className={loading ? 'animate-pulse' : ''}>
              {loading ? '● PROCESSING' : '○ READY'}
            </div>
          </div>
        </div>
        <div className="h-1 bg-green-400 animate-pulse mt-2"></div>
      </div>

      {/* Terminal output */}
      <div className="flex-1 overflow-y-auto mb-4 space-y-2 text-sm max-h-[70vh]">
        {messages.map((msg, i) => (
          <div key={i} className={`
            ${msg.type === 'system' ? 'text-green-400' : ''}
            ${msg.type === 'user' ? 'text-cyan-400 ml-4' : ''}
            ${msg.type === 'pathway' ? 'text-yellow-400 ml-6 border-l-2 border-yellow-400 pl-4 whitespace-pre-line' : ''}
            ${msg.type === 'playlist' ? 'text-green-300 whitespace-pre-wrap' : ''}
            ${msg.type === 'error' ? 'text-red-400' : ''}
          `}>
            {msg.type === 'user' && '> '}
            {msg.type === 'system' && '[ '}
            {msg.text}
            {msg.type === 'system' && ' ]'}
          </div>
        ))}
        
        {loading && (
          <div className="text-green-400 animate-pulse">
            [ PROCESSING... ]
          </div>
        )}
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} className="border-2 border-green-400 p-3 mt-auto">
        <div className="flex items-center gap-2">
          <span className="text-green-400">$</span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={pathways ? "enter pathway number..." : "describe your state..."}
            className="flex-1 bg-transparent text-green-400 outline-none placeholder-green-700"
            disabled={loading}
            autoFocus
          />
          <button
            type="submit"
            className="px-4 py-1 border border-green-400 hover:bg-green-400 hover:text-black transition-colors disabled:opacity-50"
            disabled={loading}
          >
            {loading ? '...' : 'EXECUTE'}
          </button>
        </div>
        
        <div className="mt-2 flex gap-2 text-xs flex-wrap">
          <button
            type="button"
            onClick={() => setInput('help')}
            className="text-green-600 hover:text-green-400"
          >
            help
          </button>
          <button
            type="button"
            onClick={() => setInput('clear')}
            className="text-green-600 hover:text-green-400"
          >
            clear
          </button>
          <button
            type="button"
            onClick={() => setInput('scattered after session, chest tight')}
            className="text-green-600 hover:text-green-400"
          >
            test: fraymark
          </button>
          <button
            type="button"
            onClick={() => setInput('direct: fraymark → clearmark, 40 min, 90% new')}
            className="text-green-600 hover:text-green-400"
          >
            direct command
          </button>
        </div>
      </form>

      {/* Glitch overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-20">
        <div className="absolute inset-0 bg-gradient-to-b from-green-400/10 to-transparent animate-pulse"></div>
      </div>
    </div>
  );
}
