import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api';
import { Mail, Lock, User, ArrowRight, ShieldCheck, KeyRound } from 'lucide-react';

export default function Register() {
  const [step, setStep] = useState(1);
  const [contact, setContact] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('researcher');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();

  const handleRequestOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await api.post('/auth/request-otp', { contact });
      setStep(2);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to send OTP.');
    } finally {
      setLoading(false);
    }
  };

  const verifyOtpAndContinue = (e: React.FormEvent) => {
    e.preventDefault();
    if(otpCode.length !== 6) {
        setError('OTP must be 6 digits');
        return;
    }
    setError('');
    setStep(3);
  };

  const handleCompleteRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await api.post('/auth/register', { name, contact, otpCode, password, role });
      navigate('/login');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-primary-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-96 h-96 bg-indigo-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md z-10">
        <div className="flex justify-center">
            <div className="w-14 h-14 bg-primary-600 rounded-2xl flex items-center justify-center shadow-lg transform -rotate-3">
                <span className="text-white font-bold text-2xl rotate-3">RP</span>
            </div>
        </div>
        <h2 className="mt-6 text-center text-3xl font-extrabold text-slate-900 tracking-tight">
          Create an account
        </h2>
        <p className="mt-2 text-center text-sm text-slate-600">
          Already have an account?{' '}
          <Link to="/login" className="font-medium text-primary-600 hover:text-primary-500 transition-colors">
            Sign in
          </Link>
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md z-10">
        <div className="bg-white/80 backdrop-blur-xl py-10 px-4 shadow-xl sm:rounded-2xl border border-white/50 sm:px-10 min-h-[400px]">
          
          <div className="flex justify-center mb-8">
            <div className="flex items-center gap-2">
              <div className={`w-3 h-3 rounded-full ${step >= 1 ? 'bg-primary-600' : 'bg-slate-200'}`}></div>
              <div className={`w-8 h-1 rounded-full ${step >= 2 ? 'bg-primary-600' : 'bg-slate-200'}`}></div>
              <div className={`w-3 h-3 rounded-full ${step >= 2 ? 'bg-primary-600' : 'bg-slate-200'}`}></div>
              <div className={`w-8 h-1 rounded-full ${step >= 3 ? 'bg-primary-600' : 'bg-slate-200'}`}></div>
              <div className={`w-3 h-3 rounded-full ${step >= 3 ? 'bg-primary-600' : 'bg-slate-200'}`}></div>
            </div>
          </div>

          {error && (
              <div className="mb-6 bg-red-50/80 border border-red-100 text-red-600 p-4 rounded-xl text-sm flex items-center">
                  <span className="block sm:inline">{error}</span>
              </div>
          )}

          {step === 1 && (
              <form className="space-y-6 animate-in fade-in slide-in-from-right-4" onSubmit={handleRequestOtp}>
                <div className="text-center mb-6">
                   <h3 className="text-lg font-bold text-slate-900">Step 1: Contact Details</h3>
                   <p className="text-sm text-slate-500 mt-1">We'll send you an OTP to verify.</p>
                </div>
                <div>
                  <label htmlFor="contact" className="block text-sm font-semibold text-slate-700">Email or Phone Number</label>
                  <div className="mt-2 relative rounded-xl shadow-sm">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                      <Mail className="h-5 w-5 text-slate-400" />
                    </div>
                    <input id="contact" type="text" required value={contact} onChange={(e)=>setContact(e.target.value)} className="focus:ring-2 focus:ring-primary-500 focus:border-primary-500 block w-full pl-11 sm:text-sm border border-slate-200 outline-none rounded-xl py-3 px-3 transition-all text-slate-800 bg-white" placeholder="you@example.com or +123456789" />
                  </div>
                </div>
                <button type="submit" disabled={loading} className="cursor-pointer w-full flex justify-center items-center gap-2 py-3 px-4 border border-transparent rounded-xl shadow-md text-sm font-bold text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-all active:scale-[0.98] disabled:opacity-70 mt-8">
                  {loading ? 'Sending OTP...' : 'Send OTP'} {!loading && <ArrowRight size={18} />}
                </button>
              </form>
          )}

          {step === 2 && (
              <form className="space-y-6 animate-in fade-in slide-in-from-right-4" onSubmit={verifyOtpAndContinue}>
                <div className="text-center mb-6">
                   <h3 className="text-lg font-bold text-slate-900">Step 2: Verification</h3>
                   <p className="text-sm text-slate-500 mt-1">Enter the 6-digit code sent to your contact.</p>
                </div>
                <div>
                  <label htmlFor="otp" className="block text-sm font-semibold text-slate-700 text-center">OTP Code</label>
                  <div className="mt-2 text-center">
                    <input id="otp" type="text" maxLength={6} required value={otpCode} onChange={(e)=>setOtpCode(e.target.value.replace(/[^0-9]/g, ''))} className="focus:ring-2 focus:ring-primary-500 focus:border-primary-500 block w-full text-center tracking-[1em] text-2xl font-bold border border-slate-200 outline-none rounded-xl py-4 transition-all text-slate-800 bg-white shadow-inner" placeholder="••••••" />
                  </div>
                </div>
                <button type="submit" className="cursor-pointer w-full flex justify-center items-center gap-2 py-3 px-4 border border-transparent rounded-xl shadow-md text-sm font-bold text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-all active:scale-[0.98] mt-8">
                  Verify & Continue <ArrowRight size={18} />
                </button>
              </form>
          )}

          {step === 3 && (
              <form className="space-y-6 animate-in fade-in slide-in-from-right-4" onSubmit={handleCompleteRegister}>
                <div className="text-center mb-6">
                   <h3 className="text-lg font-bold text-slate-900">Step 3: Setup Account</h3>
                   <p className="text-sm text-slate-500 mt-1">Finalize your profile details.</p>
                </div>
                
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-slate-700">Full Name</label>
                  <div className="mt-2 relative rounded-xl shadow-sm">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                      <User className="h-5 w-5 text-slate-400" />
                    </div>
                    <input id="name" type="text" required value={name} onChange={(e)=>setName(e.target.value)} className="focus:ring-2 focus:ring-primary-500 focus:border-primary-500 block w-full pl-11 sm:text-sm border border-slate-200 outline-none rounded-xl py-3 px-3 transition-all text-slate-800 bg-white" placeholder="John Doe" />
                  </div>
                </div>

                <div>
                  <label htmlFor="password" className="block text-sm font-semibold text-slate-700">Password</label>
                  <div className="mt-2 relative rounded-xl shadow-sm">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                      <KeyRound className="h-5 w-5 text-slate-400" />
                    </div>
                    <input id="password" type="password" required value={password} onChange={(e)=>setPassword(e.target.value)} className="focus:ring-2 focus:ring-primary-500 focus:border-primary-500 block w-full pl-11 sm:text-sm border border-slate-200 outline-none rounded-xl py-3 px-3 transition-all text-slate-800 bg-white" placeholder="••••••••" />
                  </div>
                </div>

                <div>
                  <label htmlFor="role" className="block text-sm font-semibold text-slate-700">Select Role</label>
                  <div className="mt-2 relative rounded-xl shadow-sm">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                      <ShieldCheck className="h-5 w-5 text-slate-400" />
                    </div>
                    <select id="role" value={role} onChange={(e)=>setRole(e.target.value)} className="focus:ring-2 focus:ring-primary-500 focus:border-primary-500 block w-full pl-11 sm:text-sm border border-slate-200 outline-none rounded-xl py-3 px-3 transition-all text-slate-800 bg-white cursor-pointer hover:bg-slate-50 appearance-none">
                       <option value="researcher">Researcher</option>
                       <option value="admin">Administrator</option>
                    </select>
                  </div>
                </div>

                <button type="submit" disabled={loading} className="cursor-pointer w-full flex justify-center items-center gap-2 py-3 px-4 border border-transparent rounded-xl shadow-md text-sm font-bold text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-all active:scale-[0.98] disabled:opacity-70 mt-8">
                  {loading ? 'Creating...' : 'Complete Registration'} {!loading && <ArrowRight size={18} />}
                </button>
              </form>
          )}

        </div>
      </div>
    </div>
  );
}
