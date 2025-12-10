import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import api from '../services/api';

const Register = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/auth/register', form);
      toast.success('Account created. You can login now.');
      setTimeout(() => navigate('/', { replace: true }), 800);
    } catch (err) {
      console.error(err);
      toast.error(
        err.response?.data?.message || 'Unable to register. Please try again.',
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen gradient-bg flex items-center justify-center px-4 py-6">
      <div className="max-w-4xl w-full grid md:grid-cols-[1.1fr,1fr] gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="glass-card rounded-3xl shadow-soft p-6 hidden md:flex flex-col justify-between"
        >
          <div>
            <h2 className="text-xl font-semibold text-slate-50 mb-2">
              Create a Student Account
            </h2>
            <p className="text-sm text-slate-400">
              Registered students can log in and submit course feedback from their
              own dashboard.
            </p>
            <ul className="mt-4 space-y-1.5 text-xs text-slate-300">
              <li>• Role: <span className="text-sky-400">user</span></li>
              <li>• Can submit feedback</li>
              <li>• Admin credentials are managed separately</li>
            </ul>
          </div>
          <p className="text-[11px] text-slate-500 mt-6">
            This registration is only for student users. Admin accounts use a fixed
            institute email.
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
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

          <button
            type="submit"
            disabled={loading}
            className="mt-2 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-primary to-accent text-slate-50 text-xs sm:text-sm font-medium px-4 py-2 shadow-soft hover:opacity-95 disabled:opacity-60 disabled:cursor-not-allowed transition-all"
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
        </motion.form>
      </div>
    </div>
  );
};

export default Register;
