import React, { useState } from 'react';
import { Navigation, MapPin } from 'lucide-react';
import MobileLayout from '@/components/MobileLayout';
import BigButton from '@/components/BigButton';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';

export default function SendLocationAlert() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success'>('idle');

  const handleSendLocation = async () => {
    setStatus('sending');
    try {
      let locationLink = "Location pending...";
      if ('geolocation' in navigator) {
        const position = await new Promise<GeolocationPosition>((resolve, reject) => {
          navigator.geolocation.getCurrentPosition(resolve, reject);
        });
        locationLink = `https://www.google.com/maps/search/?api=1&query=${position.coords.latitude},${position.coords.longitude}`;
      }

      await addDoc(collection(db, 'location_alerts'), {
        type: 'LOCATION_SHARE',
        location: locationLink,
        timestamp: serverTimestamp()
      });

      setStatus('success');
      setTimeout(() => setStatus('idle'), 4000);
    } catch (e) {
      console.error(e);
      setStatus('idle');
      alert("Failed to send location");
    }
  };

  return (
    <MobileLayout title="Share Location">
      <div className="p-6 flex flex-col h-full space-y-8">
        
        <div className="text-center mt-10">
          <div className="bg-gradient-to-br from-blue-100 to-blue-200 w-40 h-40 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner border-[6px] border-blue-50">
            <MapPin className="w-20 h-20 text-blue-700" strokeWidth={2.5} />
          </div>
          <h2 className="text-4xl font-black text-gray-900 mb-6 tracking-tight">Send Location</h2>
          <p className="text-2xl font-bold text-gray-700 leading-relaxed px-4">
            Share your exact GPS location with your 5 special contacts immediately.
          </p>
        </div>

        <div className="flex-1 flex items-center justify-center">
          {status === 'sending' ? (
             <div className="text-center p-10 bg-blue-50 border-4 border-blue-200 rounded-3xl w-full">
               <div className="animate-spin w-20 h-20 border-[10px] border-blue-200 border-t-blue-700 rounded-full mx-auto mb-6"></div>
               <p className="text-3xl font-black text-blue-900">Finding Location...</p>
             </div>
          ) : status === 'success' ? (
             <div className="text-center p-10 bg-green-50 border-4 border-green-600 rounded-3xl w-full">
               <p className="text-3xl font-black text-green-900 mb-4">Location Sent!</p>
               <p className="text-2xl font-bold text-green-800">Your contacts have received your map link.</p>
             </div>
          ) : (
            <BigButton 
              label="Send My Location Now"
              icon={Navigation}
              variant="primary"
              className="py-8"
              onClick={handleSendLocation}
            />
          )}
        </div>

      </div>
    </MobileLayout>
  );
}
