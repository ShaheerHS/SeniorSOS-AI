import React, { useState, useEffect } from 'react';
import { BellRing, XCircle } from 'lucide-react';
import MobileLayout from '@/components/MobileLayout';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { cn } from '@/lib/utils';

export default function HelpBell() {
  const [ringing, setRinging] = useState(false);
  const [flash, setFlash] = useState(false);
  const [soundType, setSoundType] = useState<'siren' | 'beep' | 'buzzer'>('siren');
  
  // Setup audio tone using Web Audio API
  const [audioCtx, setAudioCtx] = useState<AudioContext | null>(null);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (ringing) {
      interval = setInterval(() => {
        setFlash(f => !f);
        playBeep(soundType);
      }, 500);

      // Send to Firestore once
      addDoc(collection(db, 'help_bell_alerts'), {
         timestamp: serverTimestamp(),
         status: 'ringing',
         soundType
      }).catch(console.error);

    } else {
      setFlash(false);
    }
    return () => clearInterval(interval);
  }, [ringing, soundType]);

  const playBeep = (type: 'siren' | 'beep' | 'buzzer') => {
    try {
      const ctx = audioCtx || new AudioContext();
      if (!audioCtx) setAudioCtx(ctx);
      
      const osc = ctx.createOscillator();
      const gainId = ctx.createGain();
      
      if (type === 'siren') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(600, ctx.currentTime);
        osc.frequency.linearRampToValueAtTime(1200, ctx.currentTime + 0.25);
        osc.frequency.linearRampToValueAtTime(600, ctx.currentTime + 0.5);
        
        gainId.gain.setValueAtTime(1, ctx.currentTime);
        gainId.gain.setValueAtTime(1, ctx.currentTime + 0.4);
        gainId.gain.linearRampToValueAtTime(0.01, ctx.currentTime + 0.5);
      } else if (type === 'buzzer') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(150, ctx.currentTime);
        
        gainId.gain.setValueAtTime(1, ctx.currentTime);
        gainId.gain.linearRampToValueAtTime(1, ctx.currentTime + 0.3);
        gainId.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4);
      } else {
        // default beep
        osc.type = 'square';
        osc.frequency.setValueAtTime(800, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + 0.1);
        
        gainId.gain.setValueAtTime(1, ctx.currentTime);
        gainId.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4);
      }
      
      osc.connect(gainId);
      gainId.connect(ctx.destination);
      
      osc.start();
      osc.stop(ctx.currentTime + 0.5);
    } catch (e) {
      console.warn("Audio disabled until interaction", e);
    }
  };

  const toggleBell = () => {
    setRinging(!ringing);
  };

  return (
    <MobileLayout 
      title="Help Bell" 
      headerColor={ringing ? 'bg-red-600' : 'bg-white'} 
      textColor={ringing ? 'text-white' : 'text-gray-900'}
      className={cn("transition-colors duration-200", flash ? 'bg-yellow-300' : 'bg-white')}
    >
      <div className="p-6 flex flex-col items-center justify-center min-h-[70vh]">
        
        {ringing ? (
          <>
            <h1 className="text-6xl font-black text-red-700 mb-12 animate-pulse text-center leading-tight">
              HELP NEEDED
            </h1>
            
            <button
              onClick={toggleBell}
              className="mt-12 p-10 px-16 bg-gray-900 text-white rounded-3xl flex flex-col items-center shadow-xl active:scale-95 transition-transform"
            >
              <XCircle className="w-24 h-24 mb-6" />
              <span className="text-4xl font-black tracking-wide">Stop Alarm</span>
            </button>
          </>
        ) : (
          <>
            <p className="text-3xl text-center font-black text-gray-900 mb-16 leading-relaxed">
              Press this button to play a loud alarm and notify contacts.
            </p>
            
            <button
              onClick={toggleBell}
              className="w-80 h-80 bg-gradient-to-b from-amber-400 to-amber-500 rounded-full flex flex-col items-center justify-center text-amber-950 shadow-[0_24px_50px_-12px_rgba(245,158,11,0.5),0_12px_0_0_#b45309] active:shadow-[0_0px_0_0_#b45309] active:translate-y-[12px] transition-all border-[6px] border-amber-300"
            >
              <BellRing className="w-32 h-32 mb-6" strokeWidth={3} />
              <span className="text-5xl font-black text-center leading-tight tracking-wide">RING<br/>BELL</span>
            </button>

            <div className="mt-16 w-full max-w-sm mx-auto">
              <h3 className="text-xl font-bold text-slate-500 mb-4 text-center">Select Alarm Sound</h3>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'siren', label: 'Siren' },
                  { id: 'beep', label: 'Beep' },
                  { id: 'buzzer', label: 'Buzzer' },
                ].map(sound => (
                  <button
                    key={sound.id}
                    onClick={() => setSoundType(sound.id as 'siren' | 'beep' | 'buzzer')}
                    className={cn(
                      "py-4 rounded-xl font-bold text-lg border-4 transition-colors",
                      soundType === sound.id 
                        ? "bg-amber-100 border-amber-500 text-amber-900" 
                        : "bg-white border-slate-200 text-slate-500 active:bg-slate-50"
                    )}
                  >
                    {sound.label}
                  </button>
                ))}
              </div>
            </div>
          </>
        )}

      </div>
    </MobileLayout>
  );
}
