import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';

const Register = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    try {
      await api.post('/auth/register', form);
      setStatus({
        type: 'success',
        message: 'Account created successfully. You can login now.',
      });
      setTimeout(() => navigate('/', { replace: true }), 1200);
    } catch (err) {
      console.error(err);
      setStatus({
        type: 'error',
        message:
          err.response?.data?.message || 'Unable to register. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen gradient-bg flex items-center justify-center px-4">
      <div className="max-w-3xl w-full grid md:grid-cols-[1.1fr,1fr] gap-6">
        <div className="glass-card rounded-3xl shadow-soft p-6 hidden md:flex flex-col justify-between">
          <div>
            <h2 className="text-xl font-semibold text-slate-50 mb-2">
              Create a Student Account
            </h2>
            <p className="text-sm text-slate-400">
              Registered students can submit course feedback from their own panel.
            </p>
            <ul className="mt-4 space-y-1.5 text-xs text-slate-300">
              <li>• Role: <span className="text-sky-400">user</span></li>
              <li>• Can submit feedback</li>
              <li>• Admin still uses fixed credentials from faculty</li>
            </ul>
          </div>
          <p className="text-[11px] text-slate-500 mt-6">
            This registration is only for student users. Admin accounts are managed
            by the system.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="glass-card rounded-3xl shadow-soft p-6 flex flex-col gap-4"
        >
          <div>
            <h3 className="text-base sm:text-lg font-semibold text-slate-50">
              Student Registration
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Fill your details to create a login for the feedback portal.
            </p>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs text-slate-300">Full Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              className="w-full rounded-xl bg-slate-900/70 border border-slate-700/70 px-3 py-2 text-sm text-slate-50 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
              placeholder="Your name"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs text-slate-300">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full rounded-xl bg-slate-900/70 border border-slate-700/70 px-3 py-2 text-sm text-slate-50 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
              placeholder="you@example.com"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs text-slate-300">Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              required
              minLength={6}
              className="w-full rounded-xl bg-slate-900/70 border border-slate-700/70 px-3 py-2 text-sm text-slate-50 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
              placeholder="At least 6 characters"
            />
          </div>

          {status && (
            <div
              className={`text-xs px-3 py-2 rounded-xl border ${
                status.type === 'error'
                  ? 'bg-rose-900/40 border-rose-500/60 text-rose-200'
                  : 'bg-emerald-900/40 border-emerald-500/60 text-emerald-200'
              }`}
            >
              {status.message}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-1 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-primary to-secondary text-slate-50 text-xs sm:text-sm font-medium px-4 py-2 shadow-soft hover:opacity-95 disabled:opacity-60 disabled:cursor-not-allowed transition-all"
          >
            {loading ? 'Creating account...' : 'Register'}
          </button>

          <p className="text-[11px] text-slate-400 text-center mt-1">
            Already have an account?{' '}
            <Link
              to="/"
              className="text-sky-400 hover:text-sky-300 underline underline-offset-2"
            >
              Back to login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;
