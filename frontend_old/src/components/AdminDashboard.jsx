import React, { useEffect, useMemo, useState } from 'react';
import api from '../services/api';
import StatsCard from './StatsCard.jsx';

const AdminDashboard = () => {
  const [feedbackList, setFeedbackList] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  const fetchData = async () => {
    try {
      setLoading(true);
      const [feedbackRes, statsRes] = await Promise.all([
        api.get('/feedback'),
        api.get('/feedback/stats'),
      ]);
      setFeedbackList(feedbackRes.data || []);
      setStats(statsRes.data || null);
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const filteredFeedback = useMemo(() => {
    if (!search) return feedbackList;
    const query = search.toLowerCase();
    return feedbackList.filter(
      (fb) =>
        fb.name.toLowerCase().includes(query) ||
        fb.regNo.toLowerCase().includes(query) ||
        fb.course.toLowerCase().includes(query)
    );
  }, [feedbackList, search]);

  const maxRatingCount =
    stats && stats.ratingCounts
      ? Math.max(...Object.values(stats.ratingCounts), 1)
      : 1;

  return (
    <div className="flex flex-col h-full gap-3 sm:gap-4">
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
        <StatsCard
          label="Total Feedback"
          value={stats?.total ?? 0}
          subLabel="Submissions"
          tone="primary"
        />
        <StatsCard
          label="Average Rating"
          value={stats?.avgRating ? stats.avgRating.toFixed(1) : '0.0'}
          subLabel="Out of 5"
          tone="amber"
        />
        <StatsCard
          label="Unique Courses"
          value={new Set(feedbackList.map((f) => f.course)).size}
          subLabel="Courses Covered"
          tone="indigo"
        />
      </div>

      <div className="glass-card rounded-2xl border border-slate-800/80 p-3 sm:p-4 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-semibold text-slate-100">Rating Distribution</h3>
            <p className="text-[11px] text-slate-400">
              Quick visual of how students are rating the course overall.
            </p>
          </div>
        </div>

        <div className="flex items-end gap-2 sm:gap-3 h-32 sm:h-40">
          {[1, 2, 3, 4, 5].map((rating) => {
            const count = stats?.ratingCounts?.[rating] || 0;
            const heightPercent = (count / maxRatingCount) * 100 || 10;
            return (
              <div key={rating} className="flex-1 flex flex-col items-center gap-1">
                <div
                  className="w-full max-w-[36px] rounded-t-xl bg-gradient-to-t from-slate-800 to-sky-500/70 border border-sky-500/60 transition-all"
                  style={{ height: `${heightPercent}%` }}
                >
                  <div className="w-full h-full rounded-t-xl bg-gradient-to-t from-slate-900/60 to-sky-500/80" />
                </div>
                <span className="text-[11px] text-slate-400">{rating}★</span>
                <span className="text-[10px] text-slate-500">{count}</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="glass-card rounded-2xl border border-slate-800/80 flex-1 flex flex-col min-h-[200px]">
        <div className="p-3 sm:p-4 border-b border-slate-800/80 flex flex-col sm:flex-row gap-2 sm:gap-3 sm:items-center justify-between">
          <div>
            <h3 className="text-sm font-semibold text-slate-100">All Feedback</h3>
            <p className="text-[11px] text-slate-400">
              Search by student name, register number, or course.
            </p>
          </div>
          <div className="flex items-center gap-1.5 bg-slate-900/70 border border-slate-700/80 rounded-full px-3 py-1.5">
            <span className="text-xs text-slate-500">Search</span>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="e.g. Web Tech, Pavan, VU22..."
              className="bg-transparent border-none outline-none text-xs text-slate-100 placeholder:text-slate-500 w-40 sm:w-56"
            />
          </div>
        </div>

        <div className="flex-1 overflow-auto soft-scrollbar">
          {loading ? (
            <div className="flex items-center justify-center h-32 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <span className="h-4 w-4 rounded-full border-2 border-slate-100 border-t-transparent animate-spin" />
                Loading feedback...
              </div>
            </div>
          ) : filteredFeedback.length === 0 ? (
            <div className="flex items-center justify-center h-32 text-xs text-slate-400">
              No feedback found. Try a different search.
            </div>
          ) : (
            <table className="min-w-full text-[11px] sm:text-xs text-left">
              <thead className="sticky top-0 bg-slate-900/95 border-b border-slate-800/80">
                <tr className="text-slate-400">
                  <th className="py-2 px-3 font-medium">Name</th>
                  <th className="py-2 px-3 font-medium">Reg No</th>
                  <th className="py-2 px-3 font-medium">Course</th>
                  <th className="py-2 px-3 font-medium">Rating</th>
                  <th className="py-2 px-3 font-medium">Comments</th>
                </tr>
              </thead>
              <tbody>
                {filteredFeedback.map((fb) => (
                  <tr
                    key={fb._id}
                    className="border-b border-slate-800/60 hover:bg-slate-900/70 transition-colors"
                  >
                    <td className="py-2.5 px-3 text-slate-100 whitespace-nowrap">
                      {fb.name}
                    </td>
                    <td className="py-2.5 px-3 text-slate-300 whitespace-nowrap">
                      {fb.regNo}
                    </td>
                    <td className="py-2.5 px-3 text-slate-300 whitespace-nowrap">
                      {fb.course}
                    </td>
                    <td className="py-2.5 px-3 text-slate-100 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] border ${
                          fb.rating >= 4
                            ? 'bg-emerald-900/50 border-emerald-500/60 text-emerald-200'
                            : fb.rating === 3
                            ? 'bg-amber-900/40 border-amber-500/60 text-amber-200'
                            : 'bg-rose-900/40 border-rose-500/60 text-rose-200'
                        }`}
                      >
                        {fb.rating} ★
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-slate-300 max-w-xs">
                      <span className="line-clamp-2">{fb.comments || '-'}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
