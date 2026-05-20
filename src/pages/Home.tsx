import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Phone, Navigation, BellRing, Users, Settings, AlertCircle, PhoneCall, MapPin, LogOut } from 'lucide-react';
import MobileLayout from '@/components/MobileLayout';
import BigButton from '@/components/BigButton';
import { useAuth } from '@/contexts/AuthContext';

export default function Home() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  return (
    <MobileLayout title="SeniorSOS AI" showBack={false}>
      <div className="p-6 space-y-6">
        {/* Main Action Buttons */}
        <BigButton 
          label="SOS Emergency" 
          icon={AlertCircle} 
          variant="danger" 
          onClick={() => navigate('/sos')}
          className="py-10" // Make the SOS button even bigger
        />
        
        <BigButton 
          label="Big Dialer" 
          icon={Phone} 
          variant="primary" 
          onClick={() => navigate('/dialer')}
        />
        
        <BigButton 
          label="Contacts & Direct Call" 
          icon={Users} 
          variant="primary" 
          onClick={() => navigate('/contacts')}
        />
        
        <BigButton 
          label="Send Location Alert" 
          icon={Navigation} 
          variant="primary" 
          onClick={() => navigate('/location')}
        />
        
        <BigButton 
          label="Help Bell" 
          icon={BellRing} 
          variant="warning" 
          onClick={() => navigate('/help')}
        />
        
        <BigButton 
          label="Intercom / Urgent Call" 
          icon={PhoneCall} 
          variant="primary" 
          onClick={() => navigate('/intercom')}
        />
        
        <BigButton 
          label="Permissions Setup" 
          icon={Settings} 
          variant="secondary" 
          onClick={() => navigate('/permissions')}
        />

        <BigButton 
          label="Sign Out" 
          icon={LogOut} 
          variant="secondary" 
          onClick={async () => {
            await logout();
            navigate('/login');
          }}
          className="mt-4 mb-2"
        />

        {/* Special Contacts Section */}
        <div className="mt-10 pt-10 border-t-4 border-gray-200">
          <h2 className="text-4xl font-black mb-8 text-gray-900">Special Contacts</h2>
          
          <div className="space-y-6">
            {[
              { id: 1, name: 'Jane Doe', relation: 'Daughter (Priority 1)', phone: '555-0100' },
              { id: 2, name: 'Dr. Smith', relation: 'Cardiologist (Priority 2)', phone: '555-0199' },
              { id: 3, name: 'Tom Smith', relation: 'Son (Priority 3)', phone: '555-0102' },
              { id: 4, name: 'Neighbor Mary', relation: 'Neighbor (Priority 4)', phone: '555-0103' },
              { id: 5, name: 'Police', relation: 'Emergency (Priority 5)', phone: '911' },
            ].map(contact => (
              <div key={contact.id} className="bg-white rounded-3xl p-6 shadow-strong border border-slate-100 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-2 h-full bg-blue-500"></div>
                <h3 className="text-3xl font-black text-slate-900 mb-2 pl-4">{contact.name}</h3>
                <p className="text-2xl font-bold text-slate-500 mb-8 pl-4">{contact.relation}</p>
                
                <div className="grid grid-cols-3 gap-4">
                  <button 
                    onClick={() => window.location.href = `tel:${contact.phone}`}
                    className="flex flex-col items-center justify-center py-5 rounded-2xl bg-gradient-to-b from-emerald-50 to-emerald-100 border-[3px] border-emerald-500/20 text-emerald-900 active:from-emerald-100 active:to-emerald-200 transition-all active:scale-[0.97]"
                  >
                    <Phone className="w-10 h-10 mb-3 text-emerald-600" strokeWidth={2.5} />
                    <span className="text-xl font-black">Call</span>
                  </button>
                  <button 
                    onClick={() => navigate('/location')}
                    className="flex flex-col items-center justify-center py-5 rounded-2xl bg-gradient-to-b from-blue-50 to-blue-100 border-[3px] border-blue-500/20 text-blue-900 active:from-blue-100 active:to-blue-200 transition-all active:scale-[0.97]"
                  >
                    <MapPin className="w-10 h-10 mb-3 text-blue-600" strokeWidth={2.5} />
                    <span className="text-xl font-black">Location</span>
                  </button>
                  <button 
                    onClick={() => navigate('/sos')}
                    className="flex flex-col items-center justify-center py-5 rounded-2xl bg-gradient-to-b from-red-50 to-red-100 border-[3px] border-red-500/20 text-red-900 active:from-red-100 active:to-red-200 transition-all active:scale-[0.97]"
                  >
                    <AlertCircle className="w-10 h-10 mb-3 text-red-600" strokeWidth={2.5} />
                    <span className="text-xl font-black">Alert</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </MobileLayout>
  );
}
