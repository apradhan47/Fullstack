import React, { useState } from 'react';
import api from '../services/api';

const initialForm = {
  name: '',
  regNo: '',
  course: '',
  rating: 5,
  comments: '',
};

const FeedbackForm = () => {
  const [form, setForm] = useState(initialForm);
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
      await api.post('/feedback', {
        ...form,
        rating: Number(form.rating),
      });
      setStatus({ type: 'success', message: 'Feedback submitted successfully!' });
      setForm(initialForm);
    } catch (error) {
      console.error(error);
      setStatus({
        type: 'error',
        message: error.response?.data?.message || 'Something went wrong. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-full flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-xl mx-auto glass-card rounded-2xl border border-slate-700/80 shadow-soft p-4 sm:p-6 space-y-3 sm:space-y-4"
      >
        <div>
          <h3 className="text-base sm:text-lg font-semibold text-slate-50">
            Course Feedback Form
          </h3>
          <p className="text-[11px] sm:text-xs text-slate-400 mt-1">
            Please share your honest feedback. This will help us improve the teaching experience.
          </p>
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
              className="w-full rounded-xl bg-slate-900/70 border border-slate-700/70 px-3 py-2 text-sm text-slate-50 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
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
              className="w-full rounded-xl bg-slate-900/70 border border-slate-700/70 px-3 py-2 text-sm text-slate-50 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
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
            className="w-full rounded-xl bg-slate-900/70 border border-slate-700/70 px-3 py-2 text-sm text-slate-50 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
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
                    ? 'bg-gradient-to-br from-amber-400 to-yellow-300 text-slate-900 border-amber-300 shadow-soft'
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
            className="w-full rounded-xl bg-slate-900/70 border border-slate-700/70 px-3 py-2 text-sm text-slate-50 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 soft-scrollbar resize-none"
          />
        </div>

        {status && (
          <div
            className={`text-xs px-3 py-2 rounded-xl border ${
              status.type === 'success'
                ? 'bg-emerald-900/40 border-emerald-500/60 text-emerald-200'
                : 'bg-rose-900/40 border-rose-500/60 text-rose-200'
            }`}
          >
            {status.message}
          </div>
        )}

        <div className="flex justify-end pt-1">
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-indigo-500 text-slate-50 text-xs sm:text-sm font-medium px-4 sm:px-5 py-2 shadow-soft hover:opacity-95 disabled:opacity-60 disabled:cursor-not-allowed transition-all"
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
    </div>
  );
};

export default FeedbackForm;
