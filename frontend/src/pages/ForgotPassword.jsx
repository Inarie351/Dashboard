import { useState } from 'react';
import { Link } from 'react-router-dom';
import * as authApi from '../api/auth';
import { MAILHOG_URL } from '../config';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState(null);
  const [done, setDone] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await authApi.forgotPassword(email);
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
            Forgot your password?
          </h1>
          {done ? (
            <div className="text-sm text-brown-500">
              <p className="mt-3">
                If an account exists for <span className="font-medium text-brown-700">{email}</span>
                , we sent a link to reset the password. It expires in 1 hour.
              </p>
              {MAILHOG_URL && (
                <a
                  href={MAILHOG_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-block font-medium text-brown-600 hover:text-brown-500"
                >
                  Open the inbox (MailHog)
                </a>
              )}
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-4 space-y-4" noValidate>
              <p className="text-sm text-brown-400">
                Enter your email and we will send you a link to choose a new one.
              </p>
              <div>
                <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-brown-600">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-lg border border-brown-200 bg-white/60 px-3 py-2.5 text-brown-800 placeholder-brown-300 outline-none focus:border-brown-500 focus:ring-1 focus:ring-brown-500"
                />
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
                {submitting ? 'Sending...' : 'Send reset link'}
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
