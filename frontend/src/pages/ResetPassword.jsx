import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import * as authApi from '../api/auth';

export default function ResetPassword() {
  const { token } = useParams();
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [done, setDone] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await authApi.resetPassword(token, password);
      setDone(true);
    } catch (err) {
      setError(err.response?.data?.error || 'Something went wrong, please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="glass rounded-2xl p-7 shadow-[0_4px_32px_rgba(107,68,35,0.1)]">
          <h1 className="mb-1 font-display text-2xl font-semibold text-brown-800">
            Choose a new password
          </h1>
          {done ? (
            <div className="text-sm text-brown-500">
              <p className="mt-3">Your password has been updated.</p>
              <Link
                to="/login"
                className="mt-4 inline-block rounded-lg bg-brown-600 px-4 py-2 font-medium text-cream shadow shadow-brown-900/20 hover:bg-brown-500"
              >
                Go to login
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-4 space-y-4" noValidate>
              <div>
                <label
                  htmlFor="password"
                  className="mb-1.5 block text-xs font-medium text-brown-600"
                >
                  New password
                </label>
                <input
                  id="password"
                  type="password"
                  required
                  minLength={8}
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-lg border border-brown-200 bg-white/60 px-3 py-2.5 text-brown-800 placeholder-brown-300 outline-none focus:border-brown-500 focus:ring-1 focus:ring-brown-500"
                />
                <p className="mt-1.5 text-xs text-brown-300">At least 8 characters.</p>
              </div>
              {error && (
                <p
                  role="alert"
                  className="rounded-lg border border-terracotta/30 bg-terracotta-pale/60 px-3 py-2 text-sm text-terracotta"
                >
                  {error}
                </p>
              )}
              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-lg bg-brown-600 py-2.5 font-medium text-cream shadow-lg shadow-brown-900/20 transition-colors hover:bg-brown-500 disabled:opacity-50"
              >
                {submitting ? 'Saving...' : 'Update password'}
              </button>
            </form>
          )}
        </div>
        <p className="mt-6 text-center text-sm text-brown-400">
          <Link to="/login" className="font-medium text-brown-600 hover:text-brown-500">
            Back to login
          </Link>
        </p>
      </div>
    </div>
  );
}
