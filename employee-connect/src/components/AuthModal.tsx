import React, { useState } from 'react';
import { useShop } from '@/context/ShopContext';
import { X, Mail, Lock, User as UserIcon, LogIn, UserPlus, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

const AuthModal = () => {
  const { isAuthOpen, setIsAuthOpen, login, signup, user } = useShop();

  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  if (!isAuthOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'login') {
      if (!email || !password) return;
      login(email, password);
    } else {
      if (!name || !email || !password) return;
      signup(name, email, password);
    }
    setIsAuthOpen(false);
  };

  const fillDemoUser = () => {
    setEmail('aarav.sharma@example.com');
    setPassword('demo1234');
    setName('Aarav Sharma');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-card text-card-foreground w-full max-w-md rounded-xl shadow-2xl border border-border overflow-hidden relative p-6 lg:p-8">
        
        {/* Close Button */}
        <button
          onClick={() => setIsAuthOpen(false)}
          className="absolute top-4 right-4 text-muted-foreground hover:text-foreground p-1 rounded-full hover:bg-secondary transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Title */}
        <div className="text-center mb-6">
          <h2 className="text-2xl font-black tracking-tight">
            {mode === 'login' ? 'Welcome Back to TWIXES' : 'Create Your Account'}
          </h2>
          <p className="text-xs text-muted-foreground mt-1">
            {mode === 'login'
              ? 'Access your saved wishlist, orders, and express checkout.'
              : 'Join the street fashion revolution and enjoy exclusive drops.'}
          </p>
        </div>

        {/* Mode Toggle Tabs */}
        <div className="flex bg-secondary p-1 rounded-lg mb-6">
          <button
            onClick={() => setMode('login')}
            className={`flex-1 py-2 text-xs font-bold rounded-md transition-all ${
              mode === 'login' ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Login
          </button>
          <button
            onClick={() => setMode('signup')}
            className={`flex-1 py-2 text-xs font-bold rounded-md transition-all ${
              mode === 'signup' ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Sign Up
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'signup' && (
            <div className="space-y-1">
              <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Full Name</label>
              <div className="relative">
                <UserIcon className="w-4 h-4 absolute left-3 top-3 text-muted-foreground" />
                <input
                  type="text"
                  required
                  placeholder="e.g. Aarav Sharma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-background border border-border text-sm rounded-lg pl-9 pr-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
            </div>
          )}

          <div className="space-y-1">
            <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 absolute left-3 top-3 text-muted-foreground" />
              <input
                type="email"
                required
                placeholder="your.email@domain.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-background border border-border text-sm rounded-lg pl-9 pr-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 absolute left-3 top-3 text-muted-foreground" />
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-background border border-border text-sm rounded-lg pl-9 pr-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>

          <Button
            type="submit"
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-bold text-xs uppercase py-5 tracking-wider mt-2"
          >
            {mode === 'login' ? (
              <>
                <LogIn className="w-4 h-4 mr-2" /> Login
              </>
            ) : (
              <>
                <UserPlus className="w-4 h-4 mr-2" /> Register Account
              </>
            )}
          </Button>
        </form>

        {/* Demo User Quick Fill */}
        <div className="mt-5 pt-4 border-t border-border/60 text-center">
          <button
            type="button"
            onClick={fillDemoUser}
            className="inline-flex items-center gap-1.5 text-xs text-primary font-semibold hover:underline bg-primary/10 px-3 py-1.5 rounded-full"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Auto-fill Demo Credentials
          </button>
        </div>

      </div>
    </div>
  );
};

export default AuthModal;
