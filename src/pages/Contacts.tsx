import React, { useState } from 'react';
import { Search, Phone, UserPlus } from 'lucide-react';
import MobileLayout from '@/components/MobileLayout';

const MOCK_CONTACTS = [
  { id: 1, name: 'Jane Doe', relation: 'Daughter', phone: '555-0100' },
  { id: 2, name: 'Dr. Smith', relation: 'Cardiologist', phone: '555-0199' },
  { id: 3, name: 'Tom Smith', relation: 'Son', phone: '555-0102' },
  { id: 4, name: 'Neighbor Mary', relation: 'Neighbor', phone: '555-0103' },
];

export default function Contacts() {
  const [search, setSearch] = useState('');

  const filtered = MOCK_CONTACTS.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase()) || 
    c.phone.includes(search)
  );

  return (
    <MobileLayout title="Contacts & Call">
      <div className="p-4 flex flex-col h-full">
        
        {/* Search */}
        <div className="relative mb-8">
          <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
            <Search className="h-10 w-10 text-gray-500" />
          </div>
          <input
            type="text"
            className="block w-full pl-20 pr-6 py-6 border-4 border-gray-300 rounded-3xl text-3xl font-bold focus:ring-blue-600 focus:border-blue-600 bg-white text-gray-900 placeholder-gray-500 shadow-sm"
            placeholder="Search by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto space-y-6">
          {filtered.map(contact => (
            <div key={contact.id} className="bg-white rounded-3xl p-6 flex items-center shadow-strong border border-slate-100">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center text-blue-900 font-black text-4xl mr-6 flex-shrink-0 shadow-inner">
                {contact.name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-3xl font-black text-slate-900 truncate mb-1">{contact.name}</h3>
                <p className="text-2xl font-bold text-slate-500">{contact.relation}</p>
                <p className="text-2xl font-mono text-slate-400 mt-2">{contact.phone}</p>
              </div>
              <button 
                onClick={() => window.location.href = `tel:${contact.phone}`}
                className="ml-6 bg-gradient-to-b from-emerald-500 to-emerald-600 text-white p-6 rounded-2xl active:from-emerald-600 active:to-emerald-700 transition-all shadow-[0_4px_14px_0_rgba(16,185,129,0.39)] active:scale-95"
              >
                <Phone className="w-10 h-10" fill="currentColor" />
              </button>
            </div>
          ))}

          {filtered.length === 0 && (
            <div className="text-center py-12">
              <p className="text-3xl font-bold text-gray-500">No contacts found</p>
            </div>
          )}
        </div>

        {/* Add Contact (Mock) */}
        <button className="mt-8 w-full py-8 bg-blue-50 text-blue-800 border-4 border-blue-300 border-dashed rounded-3xl flex justify-center items-center text-3xl font-black active:bg-blue-100">
          <UserPlus className="w-10 h-10 mr-4" strokeWidth={2.5} />
          Add New Contact
        </button>

      </div>
    </MobileLayout>
  );
}
