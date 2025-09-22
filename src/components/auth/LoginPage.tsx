import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Button, Input, Card } from '../ui';

export const LoginPage: React.FC = () => {
  const { login, isLoading } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      await login({ email, password });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
    }
  };

  const quickLogin = (userEmail: string) => {
    setEmail(userEmail);
    setPassword('demo-password');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-gray-50 to-university-blue/5">
      {/* University Header */}
      <div className="university-header relative overflow-hidden">
        <div className="relative z-10 max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-primary font-bold text-xl">BU</span>
            </div>
            <div className="text-white">
              <h1 className="text-xl font-bold">Binghamton University</h1>
              <p className="text-sm opacity-90">Housing Management System</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex items-center justify-center px-4 py-12">
        <div className="max-w-md w-full space-y-8">
          {/* Enhanced Header */}
          <div className="text-center">
            <div className="mx-auto w-20 h-20 bg-white rounded-2xl shadow-professional flex items-center justify-center mb-6 border border-gray-100">
              <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xl">🏠</span>
              </div>
            </div>
            <h2 className="text-3xl font-bold text-gray-900 text-display">
              Welcome Back
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              Sign in to access your housing portal
            </p>
          </div>

          {/* Enhanced Login Card */}
          <Card className="shadow-professional border-0">
            <Card.Body className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <Input
                  label="University Email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your @binghamton.edu email"
                  isRequired
                  error={error}
                />

                <Input
                  label="Password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  isRequired
                />

                <Button
                  type="submit"
                  className="w-full bg-gradient-primary hover:bg-primary-hover shadow-university"
                  isLoading={isLoading}
                  disabled={!email || !password}
                >
                  <span className="flex items-center justify-center space-x-2">
                    <span>Sign In to Portal</span>
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </Button>
              </form>

              <div className="mt-8">
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-200" />
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-4 bg-white text-gray-500 font-medium">Demo Access</span>
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  <Button
                    variant="outline"
                    className="w-full group hover:border-primary hover:bg-primary-light transition-all"
                    onClick={() => quickLogin('admin@binghamton.edu')}
                  >
                    <span className="flex items-center justify-center space-x-3">
                      <span className="text-2xl">👤</span>
                      <div className="text-left">
                        <div className="font-medium">Administrative Portal</div>
                        <div className="text-xs text-gray-500">Full system access</div>
                      </div>
                    </span>
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full group hover:border-primary hover:bg-primary-light transition-all"
                    onClick={() => quickLogin('housing.director@binghamton.edu')}
                  >
                    <span className="flex items-center justify-center space-x-3">
                      <span className="text-2xl">👥</span>
                      <div className="text-left">
                        <div className="font-medium">Staff Portal</div>
                        <div className="text-xs text-gray-500">Housing management</div>
                      </div>
                    </span>
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full group hover:border-primary hover:bg-primary-light transition-all"
                    onClick={() => quickLogin('student@binghamton.edu')}
                  >
                    <span className="flex items-center justify-center space-x-3">
                      <span className="text-2xl">🎓</span>
                      <div className="text-left">
                        <div className="font-medium">Student Portal</div>
                        <div className="text-xs text-gray-500">Housing services</div>
                      </div>
                    </span>
                  </Button>
                </div>
              </div>
            </Card.Body>
          </Card>

          {/* Footer */}
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center space-x-6 text-xs text-gray-500">
              <span className="flex items-center space-x-1">
                <span>🔒</span>
                <span>Secure Login</span>
              </span>
              <span className="flex items-center space-x-1">
                <span>🖥️</span>
                <span>Demo System</span>
              </span>
              <span className="flex items-center space-x-1">
                <span>⚡</span>
                <span>Any Password Works</span>
              </span>
            </div>

            <div className="border-t border-gray-200 pt-4">
              <p className="text-xs text-gray-400">
                © 2024 Binghamton University Housing System • Student Affairs IT
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Background Decoration */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-1/2 -right-1/2 w-full h-full bg-gradient-to-bl from-primary/5 to-transparent rounded-full"></div>
        <div className="absolute -bottom-1/2 -left-1/2 w-full h-full bg-gradient-to-tr from-university-blue/5 to-transparent rounded-full"></div>
      </div>
    </div>
  );
};