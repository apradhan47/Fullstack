import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';

const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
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
      const res = await api.post('/auth/login', form);
      const user = res.data;
      localStorage.setItem('sf_user', JSON.stringify(user));

      if (user.role === 'admin') {
        navigate('/admin', { replace: true });
      } else {
        navigate('/user', { replace: true });
      }
    } catch (err) {
      console.error(err);
      setStatus({
        type: 'error',
        message:
          err.response?.data?.message || 'Invalid credentials. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen gradient-bg flex items-center justify-center px-4">
      <div className="max-w-4xl w-full grid md:grid-cols-[1.1fr,1fr] gap-6">
        {/* Left: branding */}
        <div className="glass-card rounded-3xl shadow-soft p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="h-10 w-10 rounded-2xl bg-slate-900 flex items-center justify-center border border-slate-700">
                <span className="text-sm font-semibold text-primary">SF</span>
              </div>
              <div>
                <h1 className="text-lg sm:text-xl font-semibold text-slate-50">
                  Student Feedback Portal
                </h1>
                <p className="text-xs text-slate-400">
                  Web Full Stack Developer · MERN Stack Mini Project
                </p>
              </div>
            </div>

            <h2 className="text-xl sm:text-2xl font-semibold text-slate-50 mb-2">
              Welcome back
            </h2>
            <p className="text-sm text-slate-400">
              Login as <span className="text-sky-400">Admin</span> or{' '}
              <span className="text-indigo-400">Student User</span> to access your
              respective dashboard.
            </p>

            <ul className="mt-4 space-y-1.5 text-xs text-slate-300">
              <li>• Corporate blue-grey theme UI</li>
              <li>• Separate panels for Admin & Student</li>
              <li>• Built with React, Node.js, MongoDB & Tailwind CSS</li>
            </ul>
          </div>

          <p className="text-[11px] text-slate-500 mt-6">
            Admin sample credentials: <span className="text-slate-200">admin@gitam.edu</span> /
            <span className="text-slate-200"> Admin@123</span>
          </p>
        </div>

        {/* Right: login form */}
        <form
          onSubmit={handleSubmit}
          className="glass-card rounded-3xl shadow-soft p-6 flex flex-col gap-4"
        >
          <div>
            <h3 className="text-base sm:text-lg font-semibold text-slate-50">
              Login
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Use your registered email and password. Admin uses dedicated credentials.
            </p>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs text-slate-300">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              placeholder="you@example.com"
              className="w-full rounded-xl bg-slate-900/70 border border-slate-700/70 px-3 py-2 text-sm text-slate-50 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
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
              placeholder="••••••••"
              className="w-full rounded-xl bg-slate-900/70 border border-slate-700/70 px-3 py-2 text-sm text-slate-50 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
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
            {loading ? 'Signing in...' : 'Login'}
          </button>

          <p className="text-[11px] text-slate-400 text-center mt-1">
            New student user?{' '}
            <Link
              to="/register"
              className="text-sky-400 hover:text-sky-300 underline underline-offset-2"
            >
              Create an account
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
