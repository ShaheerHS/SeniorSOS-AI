import React, { useState, useEffect } from 'react';
import { ShieldAlert, MapPin, Phone, Bell, Users, CheckCircle, AlertCircle, AlertTriangle } from 'lucide-react';
import MobileLayout from '@/components/MobileLayout';
import { cn } from '@/lib/utils';

export default function PermissionsSetup() {
  const [permissions, setPermissions] = useState<{ [key: string]: boolean | 'denied' | null }>({
    location: null,
    notifications: null,
    contacts: null // Cannot be checked on web without interacting, mock UI
  });
  
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    // Check location
    if ('permissions' in navigator) {
      navigator.permissions.query({ name: 'geolocation' }).then(status => {
        setPermissions(p => ({ 
          ...p, 
          location: status.state === 'granted' ? true : status.state === 'denied' ? 'denied' : null 
        }));
      });
      navigator.permissions.query({ name: 'notifications' as any }).then(status => {
         setPermissions(p => ({ 
           ...p, 
           notifications: status.state === 'granted' ? true : status.state === 'denied' ? 'denied' : null 
         }));
      }).catch(() => {});
    }
  }, []);

  const requestLocation = () => {
    setErrorMessage(null);
    navigator.geolocation.getCurrentPosition(
      () => setPermissions(p => ({ ...p, location: true })),
      (err) => {
        if (err.code === err.PERMISSION_DENIED) {
          setPermissions(p => ({ ...p, location: 'denied' }));
          setErrorMessage("Location access was denied. Please open your device or browser settings to allow location access so we can send help to the right place.");
        } else {
          setErrorMessage("We could not find your location. Please make sure your device's GPS or Location Services are turned on.");
        }
      }
    );
  };

  const requestNotifications = () => {
    setErrorMessage(null);
    if (!('Notification' in window)) {
      setErrorMessage("This browser does not support alert notifications.");
      return;
    }
    Notification.requestPermission().then(permission => {
      if (permission === 'granted') {
        setPermissions(p => ({ ...p, notifications: true }));
      } else if (permission === 'denied') {
        setPermissions(p => ({ ...p, notifications: 'denied' }));
        setErrorMessage("Notifications were blocked. Please go to your device settings and allow notifications to hear emergency alarms.");
      }
    });
  };

  const mockRequestContacts = () => {
    setErrorMessage(null);
    setTimeout(() => {
      setPermissions(p => ({ ...p, contacts: true }));
    }, 500);
  };

  return (
    <MobileLayout title="Allow Permissions">
      <div className="p-6 space-y-8">
        
        <div className="text-center mb-10">
          <ShieldAlert className="w-24 h-24 text-blue-700 mx-auto mb-6" />
          <h2 className="text-3xl font-black text-gray-900 leading-tight">
            We need your permission to help you in an emergency.
          </h2>
        </div>

        {errorMessage && (
          <div className="bg-red-50 border-4 border-red-200 rounded-3xl p-6 flex flex-col items-center text-center shadow-sm relative">
            <button 
              onClick={() => setErrorMessage(null)}
              className="absolute top-4 right-4 p-2 bg-red-100 rounded-full text-red-600 active:bg-red-200"
            >
              <AlertCircle className="w-6 h-6" />
            </button>
            <AlertTriangle className="w-16 h-16 text-red-600 mb-4" />
            <p className="text-2xl font-bold text-red-900 leading-snug mb-4">
              {errorMessage}
            </p>
            <p className="text-lg font-medium text-red-700">
              Go to your device or browser settings, find this app or website, and allow the permission. Then restart the app.
            </p>
          </div>
        )}

        <PermissionItem 
          icon={MapPin} 
          title="Location" 
          description="To send your exact address during SOS"
          status={permissions.location}
          onRequest={requestLocation}
        />

        <PermissionItem 
          icon={Bell} 
          title="Notifications" 
          description="To hear loud alarms and receive alerts"
          status={permissions.notifications}
          onRequest={requestNotifications}
        />

        <PermissionItem 
          icon={Users} 
          title="Contacts" 
          description="To quickly call family or doctors"
          status={permissions.contacts}
          onRequest={mockRequestContacts}
        />

        <PermissionItem 
          icon={Phone} 
          title="Phone Call" 
          description="Required to make quick phone calls"
          status={true /* Usually automatic on web when clicking tel: */}
          onRequest={() => {}}
        />

      </div>
    </MobileLayout>
  );
}

function PermissionItem({ 
  icon: Icon, 
  title, 
  description, 
  status, 
  onRequest 
}: { 
  icon: any, 
  title: string, 
  description: string, 
  status: boolean | 'denied' | null, 
  onRequest: () => void 
}) {
  return (
    <div className="bg-white rounded-3xl p-6 shadow-strong border border-slate-100 flex items-center mb-6">
      <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-5 rounded-2xl mr-5 flex-shrink-0 border border-blue-200/50 shadow-inner">
        <Icon className="w-10 h-10 text-blue-700" />
      </div>
      <div className="flex-1 min-w-0 pr-4">
        <h3 className="text-2xl font-black text-slate-900 mb-2">{title}</h3>
        <p className="text-xl font-medium text-slate-500 leading-snug">{description}</p>
      </div>
      <div>
        {status === true ? (
          <div className="flex flex-col items-center">
            <CheckCircle className="w-12 h-12 text-green-600 mb-2" />
            <span className="text-lg font-black text-green-800">Allowed</span>
          </div>
        ) : status === 'denied' ? (
          <button 
            onClick={onRequest}
            className="flex flex-col items-center active:scale-95 transition-transform"
          >
            <AlertTriangle className="w-12 h-12 text-amber-500 mb-2" />
            <span className="text-lg font-black text-amber-800 underline">Fix</span>
          </button>
        ) : (
          <button 
            onClick={onRequest}
            className="flex flex-col items-center active:scale-95 transition-transform"
          >
            <AlertCircle className="w-12 h-12 text-blue-600 mb-2" />
            <span className="text-lg font-black text-blue-800 underline">Enable</span>
          </button>
        )}
      </div>
    </div>
  );
}
