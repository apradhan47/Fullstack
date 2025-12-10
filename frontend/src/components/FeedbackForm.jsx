import React, { useState } from 'react';
import toast from 'react-hot-toast';
import api from '../services/api';

const initialForm = {
  name: '',
  regNo: '',
  course: '',
  rating: 5,
  comments: '',
};

const FeedbackForm = () => {
  const storedUser = (() => {
    try {
      const raw = localStorage.getItem('sf_user');
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  })();

  const [form, setForm] = useState({
    ...initialForm,
    name: storedUser?.name || '',
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/feedback', {
        ...form,
        rating: Number(form.rating),
      });
      toast.success('Feedback submitted successfully');
      setForm({
        ...initialForm,
        name: storedUser?.name || '',
      });
    } catch (error) {
      console.error(error);
      toast.error(
        error.response?.data?.message || 'Something went wrong. Please try again.',
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-2xl glass-card rounded-2xl border border-slate-700/80 shadow-soft p-4 sm:p-6 space-y-3 sm:space-y-4"
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="text-base sm:text-lg font-semibold text-slate-50">
            Course Feedback Form
          </h3>
          <p className="text-[11px] sm:text-xs text-slate-400 mt-1">
            Help us improve the course by sharing your honest feedback.
          </p>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <label className="text-xs text-slate-300">Student Name</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            placeholder="Enter your full name"
            className="w-full rounded-xl bg-slate-900/70 border border-slate-700/70 px-3 py-2 text-sm text-slate-50 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-xs text-slate-300">Register Number</label>
          <input
            type="text"
            name="regNo"
            value={form.regNo}
            onChange={handleChange}
            required
            placeholder="e.g., VU22CSEN0100571"
            className="w-full rounded-xl bg-slate-900/70 border border-slate-700/70 px-3 py-2 text-sm text-slate-50 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="text-xs text-slate-300">Course / Subject</label>
        <input
          type="text"
          name="course"
          value={form.course}
          onChange={handleChange}
          required
          placeholder="e.g., Web Technologies"
          className="w-full rounded-xl bg-slate-900/70 border border-slate-700/70 px-3 py-2 text-sm text-slate-50 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
        />
      </div>

      <div className="space-y-2">
        <label className="text-xs text-slate-300 flex items-center justify-between">
          <span>Overall Rating</span>
          <span className="text-[11px] text-slate-400">1 = Poor, 5 = Excellent</span>
        </label>
        <div className="flex items-center gap-2">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => setForm((prev) => ({ ...prev, rating: star }))}
              className={`h-8 w-8 rounded-full flex items-center justify-center text-sm border transition-all ${
                form.rating >= star
                  ? 'bg-gradient-to-br from-amber-400 to-yellow-300 text-slate-900 border-amber-300 shadow-soft scale-105'
                  : 'bg-slate-900/60 text-slate-400 border-slate-700 hover:border-slate-500'
              }`}
            >
              {star}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="text-xs text-slate-300">Comments (Optional)</label>
        <textarea
          name="comments"
          value={form.comments}
          onChange={handleChange}
          rows={3}
          placeholder="What went well? What can be improved?"
          className="w-full rounded-xl bg-slate-900/70 border border-slate-700/70 px-3 py-2 text-sm text-slate-50 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary soft-scrollbar resize-none"
        />
      </div>

      <div className="flex justify-end pt-1">
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-accent text-slate-50 text-xs sm:text-sm font-medium px-4 sm:px-5 py-2 shadow-soft hover:opacity-95 disabled:opacity-60 disabled:cursor-not-allowed transition-all"
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full border-2 border-slate-100 border-t-transparent animate-spin" />
              Submitting...
            </span>
          ) : (
            'Submit Feedback'
          )}
        </button>
      </div>
    </form>
  );
};

export default FeedbackForm;
