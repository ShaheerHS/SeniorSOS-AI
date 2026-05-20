import React, { useState } from 'react';
import { Phone, Delete } from 'lucide-react';
import MobileLayout from '@/components/MobileLayout';

export default function BigDialer() {
  const [number, setNumber] = useState('');

  const handlePress = (val: string) => {
    if (number.length < 15) {
      setNumber(prev => prev + val);
    }
  };

  const handleDelete = () => {
    setNumber(prev => prev.slice(0, -1));
  };

  const handleCall = () => {
    if (number) {
      window.location.href = `tel:${number}`;
    }
  };

  const quickCall = (num: string) => {
    window.location.href = `tel:${num}`;
  };

  const buttons = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'];

  return (
    <MobileLayout title="Big Dialer">
      <div className="flex flex-col h-full bg-white p-4">
        
        {/* Display */}
        <div className="bg-white rounded-3xl p-6 mb-8 flex justify-between items-center shadow-strong border border-slate-100 min-h-[120px]">
          <span className="text-6xl font-mono tracking-widest font-black text-slate-800 truncate">
            {number || " "}
          </span>
          {number && (
            <button 
              onClick={handleDelete}
              className="p-5 text-red-600 active:bg-slate-100 rounded-full ml-4 flex-shrink-0 transition-colors"
              aria-label="Delete"
            >
              <Delete className="w-12 h-12" />
            </button>
          )}
        </div>

        {/* Quick Contacts */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <button onClick={() => quickCall('911')} className="py-6 bg-gradient-to-b from-red-50 to-red-100 border-[3px] border-red-500/30 text-red-900 rounded-2xl font-black text-2xl active:from-red-100 active:to-red-200">Police</button>
          <button onClick={() => quickCall('911')} className="py-6 bg-gradient-to-b from-red-50 to-red-100 border-[3px] border-red-500/30 text-red-900 rounded-2xl font-black text-2xl active:from-red-100 active:to-red-200">Ambulance</button>
          <button onClick={() => setNumber('5550199')} className="py-6 bg-gradient-to-b from-blue-50 to-blue-100 border-[3px] border-blue-500/30 text-blue-900 rounded-2xl font-black text-2xl active:from-blue-100 active:to-blue-200">Doctor</button>
          <button onClick={() => setNumber('5550100')} className="py-6 bg-gradient-to-b from-green-50 to-green-100 border-[3px] border-green-500/30 text-green-900 rounded-2xl font-black text-2xl active:from-green-100 active:to-green-200">Family</button>
        </div>

        {/* Keypad */}
        <div className="grid grid-cols-3 gap-6 mb-8">
          {buttons.map(btn => (
            <button
              key={btn}
              onClick={() => handlePress(btn)}
              className="aspect-square bg-white rounded-3xl flex items-center justify-center text-6xl font-black text-slate-800 active:bg-slate-100 transition-all shadow-strong border border-slate-100 active:scale-95"
            >
              {btn}
            </button>
          ))}
        </div>

        {/* Call Button */}
        <button
          onClick={handleCall}
          className="w-full py-8 mt-auto bg-gradient-to-b from-emerald-500 to-emerald-700 rounded-3xl flex items-center justify-center text-white border-2 border-emerald-600/50 active:from-emerald-600 active:to-emerald-800 shadow-[0_8px_30px_-4px_rgba(16,185,129,0.3)] transition-all duration-200 active:scale-[0.97]"
          disabled={!number}
          style={{ opacity: number ? 1 : 0.5 }}
        >
          <Phone className="w-14 h-14 mr-4" fill="currentColor" />
          <span className="text-5xl font-black tracking-wide">Call</span>
        </button>

      </div>
    </MobileLayout>
  );
}
