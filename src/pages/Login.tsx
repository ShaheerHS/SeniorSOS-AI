import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';
import MobileLayout from '@/components/MobileLayout';
import BigButton from '@/components/BigButton';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '@/lib/firebase';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      // navigation is handled by AuthGate or App's ProtectedRoute
      navigate('/');
    } catch (err: any) {
      setError(err.message || 'Failed to sign in');
    } finally {
      setLoading(false);
    }
  };

  return (
    <MobileLayout title="SeniorSOS AI" showBack={false}>
      <div className="p-6 flex flex-col items-center justify-center min-h-[80vh]">
        <ShieldAlert className="w-24 h-24 text-blue-700 mb-8" />
        <h2 className="text-4xl font-black text-slate-900 mb-8 text-center">Welcome Back</h2>
        
        {error && (
          <div className="bg-red-50 text-red-800 p-6 rounded-3xl border-4 border-red-200 mb-8 w-full text-2xl font-bold">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="w-full space-y-8">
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
            label={loading ? 'Signing in...' : 'Sign In'} 
            variant="success" 
            className="w-full py-8 mt-4" 
            disabled={loading}
          />
        </form>

        <div className="mt-12 pt-10 border-t-4 border-slate-200 w-full text-center">
          <p className="text-3xl text-slate-600 font-bold mb-6">New to SeniorSOS?</p>
          <button 
            onClick={() => navigate('/signup')}
            className="w-full py-8 text-3xl font-black text-blue-800 bg-blue-50 border-4 border-blue-300 rounded-3xl active:bg-blue-100 shadow-sm transition-transform active:scale-95"
          >
            Create an Account
          </button>
        </div>
      </div>
    </MobileLayout>
  );
}
