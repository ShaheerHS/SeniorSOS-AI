import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldPlus } from 'lucide-react';
import MobileLayout from '@/components/MobileLayout';
import BigButton from '@/components/BigButton';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth, db } from '@/lib/firebase';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';

export default function SignUp() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      // Create user document
      await setDoc(doc(db, 'users', cred.user.uid), {
        name,
        email,
        createdAt: serverTimestamp()
      });
      navigate('/');
    } catch (err: any) {
      setError(err.message || 'Failed to create account');
    } finally {
      setLoading(false);
    }
  };

  return (
    <MobileLayout title="Create Account">
      <div className="p-6 flex flex-col items-center justify-center">
        <ShieldPlus className="w-24 h-24 text-blue-700 mb-8 mt-4" />
        <h2 className="text-4xl font-black text-slate-900 mb-8 text-center leading-tight">Join SeniorSOS AI</h2>
        
        {error && (
          <div className="bg-red-50 text-red-800 p-6 rounded-3xl border-4 border-red-200 mb-8 w-full text-2xl font-bold">
            {error}
          </div>
        )}

        <form onSubmit={handleSignUp} className="w-full space-y-8">
          <div>
            <label className="block text-3xl font-bold text-slate-700 mb-3">Full Name</label>
            <input 
              type="text" 
              required
              className="w-full p-6 text-3xl font-bold border-4 border-slate-300 rounded-3xl bg-white focus:border-blue-600 focus:ring-0 shadow-sm"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-3xl font-bold text-slate-700 mb-3">Email Address</label>
            <input 
              type="email" 
              required
              className="w-full p-6 text-3xl font-bold border-4 border-slate-300 rounded-3xl bg-white focus:border-blue-600 focus:ring-0 shadow-sm"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-3xl font-bold text-slate-700 mb-3">Password</label>
            <input 
              type="password" 
              required
              className="w-full p-6 text-3xl font-bold border-4 border-slate-300 rounded-3xl bg-white focus:border-blue-600 focus:ring-0 shadow-sm"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          
          <BigButton 
            type="submit"
            label={loading ? 'Creating...' : 'Sign Up'} 
            variant="success" 
            className="w-full py-8 mt-4" 
            disabled={loading}
          />
        </form>
      </div>
    </MobileLayout>
  );
}
