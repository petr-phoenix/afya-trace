import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Activity } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import {
  loginSchema,
  registerSchema,
  type LoginFormValues,
  type RegisterFormValues,
} from '../lib/validation';
import { Button } from '../components/ui/Button';
import { Card, CardBody } from '../components/ui/Card';

export function LoginPage() {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [serverError, setServerError] = useState<string | null>(null);
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const loginForm = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: 'clinician@jujahealth.org', password: '' },
  });

  const registerForm = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { fullName: '', email: '', password: '', role: 'CLINICIAN' },
  });

  const onLogin = async (values: LoginFormValues) => {
    setServerError(null);
    try {
      await login(values);
      navigate('/');
    } catch {
      setServerError('Invalid credentials or API unreachable. Verify your email and password.');
    }
  };

  const onRegister = async (values: RegisterFormValues) => {
    setServerError(null);
    try {
      await register(values);
      navigate('/');
    } catch {
      setServerError('Registration failed. Email may already be in use.');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 p-4">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-700 text-white shadow-sm">
            <Activity className="h-6 w-6" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900">Afya-Trace Portal</h1>
          <p className="mt-1 text-sm text-slate-500">
            Maternal, Newborn &amp; Child Health Tracking (UN SDG 3)
          </p>
        </div>

        <Card>
          <CardBody className="space-y-5">
            <div className="grid grid-cols-2 rounded-lg bg-slate-100 p-1 text-sm font-medium">
              <button
                type="button"
                onClick={() => setMode('login')}
                className={`rounded-md py-1.5 ${
                  mode === 'login' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => setMode('register')}
                className={`rounded-md py-1.5 ${
                  mode === 'register' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                }`}
              >
                Create Account
              </button>
            </div>

            {serverError && (
              <div className="rounded-lg bg-rose-50 px-3 py-2 text-xs text-rose-700">
                {serverError}
              </div>
            )}

            {mode === 'login' ? (
              <form onSubmit={loginForm.handleSubmit(onLogin)} className="space-y-4">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">Email</label>
                  <input
                    type="email"
                    {...loginForm.register('email')}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-brand-600 focus:outline-none"
                  />
                  {loginForm.formState.errors.email && (
                    <p className="mt-1 text-xs text-rose-600">
                      {loginForm.formState.errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">Password</label>
                  <input
                    type="password"
                    {...loginForm.register('password')}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-brand-600 focus:outline-none"
                  />
                  {loginForm.formState.errors.password && (
                    <p className="mt-1 text-xs text-rose-600">
                      {loginForm.formState.errors.password.message}
                    </p>
                  )}
                </div>

                <Button type="submit" className="w-full" disabled={loginForm.formState.isSubmitting}>
                  {loginForm.formState.isSubmitting ? 'Signing in...' : 'Sign In'}
                </Button>
              </form>
            ) : (
              <form onSubmit={registerForm.handleSubmit(onRegister)} className="space-y-4">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">Full Name</label>
                  <input
                    type="text"
                    {...registerForm.register('fullName')}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-brand-600 focus:outline-none"
                  />
                  {registerForm.formState.errors.fullName && (
                    <p className="mt-1 text-xs text-rose-600">
                      {registerForm.formState.errors.fullName.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">Email</label>
                  <input
                    type="email"
                    {...registerForm.register('email')}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-brand-600 focus:outline-none"
                  />
                  {registerForm.formState.errors.email && (
                    <p className="mt-1 text-xs text-rose-600">
                      {registerForm.formState.errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">Role</label>
                  <select
                    {...registerForm.register('role')}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-brand-600 focus:outline-none"
                  >
                    <option value="CLINICIAN">Clinician</option>
                    <option value="CHW">Community Health Worker (CHW)</option>
                    <option value="ADMIN">Admin</option>
                    <option value="PATIENT">Patient / Client</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">Password</label>
                  <input
                    type="password"
                    {...registerForm.register('password')}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-brand-600 focus:outline-none"
                  />
                  {registerForm.formState.errors.password && (
                    <p className="mt-1 text-xs text-rose-600">
                      {registerForm.formState.errors.password.message}
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  className="w-full"
                  disabled={registerForm.formState.isSubmitting}
                >
                  {registerForm.formState.isSubmitting ? 'Creating account...' : 'Create Account'}
                </Button>
              </form>
            )}
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
