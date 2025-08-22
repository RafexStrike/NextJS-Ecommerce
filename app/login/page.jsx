'use client';

import { signIn } from 'next-auth/react';
import { useState } from 'react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleDemoLogin = async (e) => {
    e.preventDefault();
    try {
      await signIn('credentials', {
        email,
        password,
        callbackUrl: '/products',
      });
    } catch (error) {
      console.error('Login failed:', error);
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <div className="card bg-base-200 shadow-xl">
        <div className="card-body">
          <h1 className="card-title text-2xl mb-6">Login</h1>
          
          <button
            onClick={() => signIn('google', { callbackUrl: '/products' })}
            className="btn btn-primary mb-6"
          >
            Sign in with Google
          </button>
          
          <div className="divider">OR</div>
          
          <form onSubmit={handleDemoLogin} className="space-y-4">
            <div className="form-control">
              <label className="label">
                <span className="label-text">Email</span>
              </label>
              <input
                type="email"
                placeholder="Enter any email"
                className="input input-bordered"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text">Password</span>
              </label>
              <input
                type="password"
                placeholder="Enter any password"
                className="input input-bordered"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            
            <button type="submit" className="btn btn-secondary w-full">
              Demo Login
            </button>
          </form>
          
          <p className="text-sm text-center mt-4">
            Demo mode: Any email/password combination will work
          </p>
        </div>
      </div>
    </div>
  );
}
