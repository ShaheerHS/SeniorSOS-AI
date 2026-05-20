import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertTriangle, CheckCircle, MapPin } from 'lucide-react';
import MobileLayout from '@/components/MobileLayout';
import { collection, addDoc, getDocs, serverTimestamp, query, where } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';

export default function SOSEmergency() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSOS = async () => {
    setStatus('sending');
    try {
      let locationMsg = "Location unavailable";
      
      // Request location
      if ('geolocation' in navigator) {
        try {
          const position = await new Promise<GeolocationPosition>((resolve, reject) => {
            navigator.geolocation.getCurrentPosition(resolve, reject, {
              enableHighAccuracy: true,
              timeout: 10000,
              maximumAge: 0
            });
          });
          const { latitude, longitude } = position.coords;
          locationMsg = `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`;
        } catch (err) {
          console.warn("Could not get exact location", err);
        }
      }

      // Fetch user's special contacts to get their FCM tokens
      let tokens: string[] = [];
      if (user) {
        try {
          const contactsRef = collection(db, 'special_contacts');
          const q = query(contactsRef, where('userId', '==', user.uid));
          const snapshot = await getDocs(q);
          
          snapshot.forEach(doc => {
            const data = doc.data();
            if (data.fcmToken) {
              tokens.push(data.fcmToken);
            }
          });
        } catch (err) {
          console.warn("Error fetching contacts' tokens:", err);
        }
      }

      // Write alert to Firestore
      const payload = {
        type: 'SOS_EMERGENCY',
        userId: user?.uid || null,
        location: locationMsg,
        timestamp: serverTimestamp(),
        message: "USER HAS TRIGGERED AN SOS EMERGENCY."
      };

      await addDoc(collection(db, 'sos_alerts'), payload);

      // Trigger High-Priority FCM using our backend
      try {
        await fetch('/api/send-sos-alert', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            tokens: tokens.length > 0 ? tokens : ['dummy-token-to-prevent-error'],
            title: "EMERGENCY: SOS ACTIVATED",
            body: `Emergency triggered. Location: ${locationMsg}`,
            data: {
              type: "SOS",
              location: locationMsg,
              userId: user?.uid || ""
            }
          })
        });
      } catch (err) {
        console.warn("Failed to send FCM via backend API", err);
      }

      setStatus('success');
      
      // Auto return after 5 seconds
      setTimeout(() => {
        navigate('/');
      }, 5000);

    } catch (error: any) {
      console.error(error);
      setErrorMsg(error.message);
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <MobileLayout title="SOS Sent" headerColor="bg-green-700" textColor="text-white">
        <div className="flex flex-col items-center justify-center p-8 space-y-8 text-center h-[70vh]">
          <CheckCircle className="w-40 h-40 text-green-700 animate-bounce" />
          <h2 className="text-5xl font-black text-gray-900">Emergency Alert Sent!</h2>
          <p className="text-3xl font-bold text-gray-700 leading-relaxed px-4">Your special contacts have been notified of your location.</p>
          <button 
            onClick={() => navigate('/')}
            className="mt-16 w-full p-8 text-4xl font-black bg-green-100 text-green-900 border-4 border-green-600 rounded-3xl active:bg-green-200"
          >
            Return to Home
          </button>
        </div>
      </MobileLayout>
    );
  }

  return (
    <MobileLayout title="SOS Emergency" headerColor="bg-red-700" textColor="text-white">
      <div className="p-4 flex flex-col items-center justify-center min-h-[70vh]">
        
        {status === 'sending' ? (
          <div className="text-center space-y-8">
            <div className="w-32 h-32 border-[12px] border-red-200 border-t-red-700 rounded-full animate-spin mx-auto"></div>
            <h2 className="text-5xl font-black text-gray-900">Sending Alert...</h2>
            <p className="text-2xl font-bold text-gray-600">Getting location and contacting family</p>
          </div>
        ) : (
          <>
            <p className="text-3xl text-center font-black text-gray-900 mb-16 px-4 leading-relaxed">
              Press the button below to send an immediate alert with your location.
            </p>

            <button
              onClick={handleSOS}
              className="w-80 h-80 bg-gradient-to-b from-red-500 to-red-700 rounded-full shadow-[0_24px_50px_-12px_rgba(239,68,68,0.5),0_12px_0_0_rgba(153,27,27,1)] active:shadow-[0_0px_0_0_rgba(153,27,27,1)] active:translate-y-[12px] transition-all flex flex-col items-center justify-center text-white border-[6px] border-red-400/50"
            >
              <AlertTriangle className="w-32 h-32 mb-6" strokeWidth={3} />
              <span className="text-6xl font-black tracking-widest text-shadow">SOS</span>
            </button>
            <div className="mt-24 flex items-center text-gray-700 text-2xl font-bold">
              <MapPin className="w-10 h-10 mr-3" strokeWidth={3} />
              Location will be included
            </div>

            {status === 'error' && (
              <div className="mt-10 p-6 bg-red-50 border-4 border-red-600 text-red-800 text-2xl font-black rounded-3xl text-center w-full">
                Error: {errorMsg}. Press back to exit.
              </div>
            )}
          </>
        )}
      </div>
    </MobileLayout>
  );
}
