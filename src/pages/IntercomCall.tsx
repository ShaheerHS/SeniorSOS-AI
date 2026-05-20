import React, { useState } from 'react';
import { PhoneCall, AlertCircle, ShieldAlert } from 'lucide-react';
import MobileLayout from '@/components/MobileLayout';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';

const SPECIAL_CONTACTS = [
  { id: 1, name: 'Jane Doe (Daughter)', phone: '555-0100' },
  { id: 2, name: 'Dr. Smith', phone: '555-0199' },
  { id: 3, name: 'Neighbor Mary', phone: '555-0103' },
];

export default function IntercomCall() {
  const [selected, setSelected] = useState<number | null>(null);

  const handleUrgentCall = async () => {
    if (selected === null) return;
    const contact = SPECIAL_CONTACTS.find(c => c.id === selected);
    if (!contact) return;

    try {
      // 1. Log urgent call
      await addDoc(collection(db, 'urgent_calls'), {
        timestamp: serverTimestamp(),
        contactId: contact.id,
        contactName: contact.name
      });
      // 2. Start phone call intent
      window.location.href = `tel:${contact.phone}`;
    } catch (e) {
      console.error(e);
      window.location.href = `tel:${contact.phone}`;
    }
  };

  return (
    <MobileLayout title="Urgent Intercom">
      <div className="p-4 flex flex-col h-full bg-gray-50">
        
        <div className="bg-red-50 border-l-[12px] border-red-600 p-6 rounded-r-2xl mb-10 flex items-start shadow-sm">
          <ShieldAlert className="w-12 h-12 text-red-700 mr-4 flex-shrink-0" />
          <p className="text-2xl text-red-900 font-bold leading-snug">
            This will trigger a high-priority call and bypass silent mode for contacts who have allowed Emergency Override.
          </p>
        </div>

        <h3 className="text-3xl font-black text-gray-900 mb-6">Select Contact</h3>

        <div className="space-y-6 mb-10">
          {SPECIAL_CONTACTS.map(contact => (
            <button
              key={contact.id}
              onClick={() => setSelected(contact.id)}
              className={`w-full p-8 text-left rounded-3xl border-[6px] transition-all ${
                selected === contact.id 
                  ? 'bg-blue-50 border-blue-600 shadow-md' 
                  : 'bg-white border-gray-200 shadow-sm'
              }`}
            >
              <div className="flex items-center">
                <div className={`w-10 h-10 rounded-full border-[6px] mr-6 flex-shrink-0 ${
                  selected === contact.id ? 'border-blue-600 bg-white' : 'border-gray-300'
                }`}>
                  {selected === contact.id && <div className="w-full h-full bg-blue-600 rounded-full" />}
                </div>
                <span className="text-3xl font-black text-gray-900">{contact.name}</span>
              </div>
            </button>
          ))}
        </div>

        <button
          onClick={handleUrgentCall}
          disabled={selected === null}
          className={`w-full mt-auto py-10 rounded-3xl flex items-center justify-center text-white transition-all shadow-xl ${
            selected !== null 
              ? 'bg-red-700 active:bg-red-800 active:scale-95' 
              : 'bg-gray-300 cursor-not-allowed'
          }`}
        >
          <PhoneCall className="w-14 h-14 mr-6" />
          <span className="text-4xl font-black tracking-wide">Urgent Call</span>
        </button>

      </div>
    </MobileLayout>
  );
}
