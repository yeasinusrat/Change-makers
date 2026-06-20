import React, { useState } from 'react';
import Navbar from './Navbar';

export default function AuthLayout() {
  const [view, setView] = useState('signin'); // Options: signin, signup, forgot
  const [activeTab, setActiveTab] = useState('user'); // Options: user, admin

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 py-20">
        {/* The overall layout wrapper: structured but minimalistic */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-black tracking-tighter text-black mb-4">
            {view === 'signin' && 'Welcome Back'}
            {view === 'signup' && 'Create Account'}
            {view === 'forgot' && 'Reset Password'}
          </h1>
          <p className="text-lg text-gray-600 max-w-lg mx-auto">
            Join the change-making movement today. Access our secure and centralized ecosystem.
          </p>
        </div>

        {/* This white container is the core focus block matching the reference page aesthetic */}
        <div className="max-w-xl mx-auto p-12 bg-white rounded-3xl shadow-xl border border-gray-50/50">
          
          {/* User / Admin Toggle Switch (as seen in the original image layout) */}
          <div className="flex bg-gray-100 rounded-xl p-1 max-w-[200px] mx-auto mb-12">
            {['user', 'admin'].map((tab) => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 text-sm font-bold py-2.5 px-4 rounded-lg transition-all capitalize ${activeTab === tab ? 'bg-white text-emerald-800 shadow-sm' : 'text-gray-400'}`}>
                {tab}
              </button>
            ))}
          </div>

          {/* =========================================================
              VIEW A: SIGN IN FORM
              ========================================================= */}
          {view === 'signin' && (
            <form className="space-y-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-1.5">Email Address</label>
                  <input type="email" required placeholder="hello@changemakers.org" className="w-full px-4 py-3 border border-gray-200 placeholder-gray-400 text-gray-900 rounded-xl focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-1.5">Password</label>
                  <input type="password" required placeholder="••••••••" className="w-full px-4 py-3 border border-gray-200 placeholder-gray-400 text-gray-900 rounded-xl focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600 text-sm" />
                </div>
              </div>

              <div className="flex items-center justify-between text-xs font-medium text-gray-500">
                <button type="button" onClick={() => setView('signup')} className="text-emerald-700 hover:text-emerald-600">Need an account?</button>
                <button type="button" onClick={() => setView('forgot')} className="text-emerald-700 hover:text-emerald-600">Forgot password?</button>
              </div>

              <button type="submit" className="w-full py-4 text-sm font-bold rounded-xl text-white bg-emerald-800 hover:bg-emerald-700 shadow-lg shadow-emerald-900/10 active:scale-98 transition transform">
                Sign In
              </button>
            </form>
          )}

          {/* =========================================================
              VIEW B: SIGN UP FORM
              ========================================================= */}
          {view === 'signup' && (
            <form className="space-y-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-1.5">Full Name</label>
                  <input type="text" required placeholder="Usrat Yeasin" className="w-full px-4 py-3 border border-gray-200 placeholder-gray-400 text-gray-900 rounded-xl focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-1.5">Work Email Address</label>
                  <input type="email" required placeholder="name@example.com" className="w-full px-4 py-3 border border-gray-200 placeholder-gray-400 text-gray-900 rounded-xl focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-1.5">Create Secure Password</label>
                  <input type="password" required placeholder="Use letters & numbers" className="w-full px-4 py-3 border border-gray-200 placeholder-gray-400 text-gray-900 rounded-xl focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600 text-sm" />
                </div>
              </div>

              <button type="submit" className="w-full py-4 text-sm font-bold rounded-xl text-white bg-emerald-800 hover:bg-emerald-700 shadow-lg shadow-emerald-900/10 active:scale-98 transition transform">
                Register Account
              </button>

              <div className="text-center text-xs font-medium text-gray-500 mt-6">
                Already have an account?{' '}
                <button type="button" onClick={() => setView('signin')} className="font-bold text-emerald-700 hover:text-emerald-600">Sign In Now</button>
              </div>
            </form>
          )}

          {/* =========================================================
              VIEW C: FORGOT PASSWORD
              ========================================================= */}
          {view === 'forgot' && (
            <form className="space-y-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-1.5">Recovery Email Address</label>
                <input type="email" required placeholder="Enter your registered email" className="w-full px-4 py-3 border border-gray-200 placeholder-gray-400 text-gray-900 rounded-xl focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600 text-sm" />
              </div>

              <button type="submit" className="w-full py-4 text-sm font-bold rounded-xl text-white bg-emerald-800 hover:bg-emerald-700 shadow-lg shadow-emerald-900/10 active:scale-98 transition transform">
                Send Recovery Link
              </button>

              <div className="text-center">
                <button type="button" onClick={() => setView('signin')} className="text-xs font-semibold text-gray-400 hover:text-gray-500">Back to Sign In</button>
              </div>
            </form>
          )}

        </div>
      </main>
    </div>
  );
}