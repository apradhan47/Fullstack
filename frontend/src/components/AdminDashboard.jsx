import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import StatsCard from './StatsCard.jsx';
import api from '../services/api';

const RATING_COLORS = ['#f97373', '#fb923c', '#eab308', '#22c55e', '#2dd4bf'];

const AdminDashboard = () => {
  const raw = localStorage.getItem('sf_user');
  const admin = raw ? JSON.parse(raw) : null;

  const [feedbackList, setFeedbackList] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [activeMenu, setActiveMenu] = useState('overview');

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
    const q = search.toLowerCase();
    return feedbackList.filter(
      (fb) =>
        fb.name.toLowerCase().includes(q) ||
        fb.regNo.toLowerCase().includes(q) ||
        fb.course.toLowerCase().includes(q),
    );
  }, [feedbackList, search]);

  const courseStats = useMemo(() => {
    const map = {};
    feedbackList.forEach((fb) => {
      if (!map[fb.course]) {
        map[fb.course] = { course: fb.course, total: 0, sum: 0 };
      }
      map[fb.course].total += 1;
      map[fb.course].sum += fb.rating || 0;
    });
    return Object.values(map)
      .map((c) => ({
        course: c.course,
        avgRating: c.total ? c.sum / c.total : 0,
      }))
      .sort((a, b) => b.avgRating - a.avgRating);
  }, [feedbackList]);

  const ratingChartData = useMemo(() => {
    if (!stats?.ratingCounts) return [];
    return Object.entries(stats.ratingCounts).map(([rating, count]) => ({
      rating: `${rating}★`,
      count,
    }));
  }, [stats]);

  const handleLogout = () => {
    localStorage.removeItem('sf_user');
    window.location.href = '/';
  };

  return (
    <div className="min-h-screen gradient-bg flex">
      {/* Sidebar */}
      <aside className="hidden md:flex flex-col w-60 bg-slate-950/80 border-r border-slate-800/80 backdrop-blur">
        <div className="px-4 py-4 border-b border-slate-800/80 flex items-center gap-2">
          <div className="h-9 w-9 rounded-2xl bg-slate-900 flex items-center justify-center border border-slate-700">
            <span className="text-xs font-semibold text-primary">ADM</span>
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-100">Admin Panel</p>
            <p className="text-[11px] text-slate-400">Student Feedback Portal</p>
          </div>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1 text-sm">
          <button
            onClick={() => setActiveMenu('overview')}
            className={`w-full text-left px-3 py-2 rounded-xl transition-colors ${
              activeMenu === 'overview'
                ? 'bg-sky-500/20 text-sky-100 border border-sky-500/50'
                : 'text-slate-300 hover:bg-slate-900/80'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveMenu('analytics')}
            className={`w-full text-left px-3 py-2 rounded-xl transition-colors ${
              activeMenu === 'analytics'
                ? 'bg-sky-500/20 text-sky-100 border border-sky-500/50'
                : 'text-slate-300 hover:bg-slate-900/80'
            }`}
          >
            Analytics
          </button>
          <button
            onClick={() => setActiveMenu('feedback')}
            className={`w-full text-left px-3 py-2 rounded-xl transition-colors ${
              activeMenu === 'feedback'
                ? 'bg-sky-500/20 text-sky-100 border border-sky-500/50'
                : 'text-slate-300 hover:bg-slate-900/80'
            }`}
          >
            All Feedback
          </button>
        </nav>
        <div className="px-4 py-4 border-t border-slate-800/80 text-[11px] text-slate-400">
          <p>Logged in as:</p>
          <p className="text-slate-200 truncate">{admin?.email}</p>
          <button
            onClick={handleLogout}
            className="mt-2 text-[11px] px-3 py-1.5 rounded-full border border-slate-700 text-slate-200 hover:bg-slate-900"
          >
            Logout
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 flex flex-col">
        <header className="w-full border-b border-slate-800/80 bg-slate-950/70 backdrop-blur">
          <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
            <div>
              <h1 className="text-sm sm:text-base font-semibold text-slate-50">
                Admin Dashboard
              </h1>
              <p className="text-[11px] text-slate-400">
                Monitor student feedback, rating distribution, and course-wise trends.
              </p>
            </div>
            <div className="flex items-center gap-3">
              {admin && (
                <div className="hidden sm:flex flex-col items-end">
                  <p className="text-xs text-slate-200">{admin.name || 'Admin'}</p>
                  <p className="text-[11px] text-slate-400">{admin.email}</p>
                </div>
              )}
              <button
                onClick={handleLogout}
                className="md:hidden text-[11px] px-3 py-1.5 rounded-full border border-slate-700 text-slate-200 hover:bg-slate-900"
              >
                Logout
              </button>
            </div>
          </div>
        </header>

        <motion.section
          key={activeMenu}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="flex-1 px-3 sm:px-4 py-4 sm:py-5"
        >
          <div className="max-w-6xl mx-auto flex flex-col gap-4 sm:gap-5">
            {activeMenu === 'overview' && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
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
                  <StatsCard
                    label="Recent Entries"
                    value={feedbackList.slice(0, 5).length}
                    subLabel="Last 5 submissions"
                    tone="primary"
                  />
                </div>

                <div className="glass-card rounded-2xl border border-slate-800/80 p-4 flex flex-col lg:flex-row gap-4">
                  <div className="flex-1">
                    <h3 className="text-sm font-semibold text-slate-100 mb-1">
                      Rating Distribution
                    </h3>
                    <p className="text-[11px] text-slate-400 mb-3">
                      Visual breakdown of how students have rated the courses.
                    </p>
                    <div className="h-56">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={ratingChartData}>
                          <XAxis dataKey="rating" stroke="#9ca3af" fontSize={11} />
                          <YAxis stroke="#9ca3af" fontSize={11} allowDecimals={false} />
                          <Tooltip
                            contentStyle={{
                              background: '#020617',
                              border: '1px solid #1f2937',
                              fontSize: 11,
                            }}
                          />
                          <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                            {ratingChartData.map((entry, idx) => (
                              <Cell
                                key={`cell-${idx}`}
                                fill={RATING_COLORS[idx % RATING_COLORS.length]}
                              />
                            ))}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-sm font-semibold text-slate-100 mb-1">
                      Top Courses by Rating
                    </h3>
                    <p className="text-[11px] text-slate-400 mb-3">
                      Course-wise average rating based on student feedback.
                    </p>
                    <div className="h-56 flex items-center justify-center">
                      {courseStats.length === 0 ? (
                        <p className="text-[11px] text-slate-400">
                          Not enough data to display course analytics yet.
                        </p>
                      ) : (
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie
                              data={courseStats}
                              dataKey="avgRating"
                              nameKey="course"
                              innerRadius={45}
                              outerRadius={75}
                              paddingAngle={2}
                            >
                              {courseStats.map((entry, idx) => (
                                <Cell
                                  key={`slice-${idx}`}
                                  fill={RATING_COLORS[idx % RATING_COLORS.length]}
                                />
                              ))}
                            </Pie>
                            <Tooltip
                              contentStyle={{
                                background: '#020617',
                                border: '1px solid #1f2937',
                                fontSize: 11,
                              }}
                              formatter={(value) => `Avg Rating: ${value.toFixed(2)}`}
                            />
                          </PieChart>
                        </ResponsiveContainer>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeMenu === 'analytics' && (
              <div className="space-y-4">
                <div className="glass-card rounded-2xl border border-slate-800/80 p-4">
                  <h3 className="text-sm font-semibold text-slate-100 mb-1">
                    Analytics Overview
                  </h3>
                  <p className="text-[11px] text-slate-400 mb-3">
                    Summary of current feedback trends that you can talk about during
                    your viva.
                  </p>
                  <ul className="text-[11px] text-slate-300 space-y-1.5">
                    <li>
                      • <span className="text-slate-100">Average rating:</span>{' '}
                      {stats?.avgRating ? stats.avgRating.toFixed(2) : '0.00'} / 5
                    </li>
                    <li>
                      • <span className="text-slate-100">Highest rated course:</span>{' '}
                      {courseStats[0]?.course || 'N/A'} (
                      {courseStats[0]?.avgRating?.toFixed(2) || '0.00'} / 5)
                    </li>
                    <li>
                      • <span className="text-slate-100">Total responses:</span>{' '}
                      {stats?.total ?? 0}
                    </li>
                  </ul>
                </div>
              </div>
            )}

            {activeMenu === 'feedback' && (
              <div className="glass-card rounded-2xl border border-slate-800/80 flex-1 flex flex-col min-h-[260px]">
                <div className="p-3 sm:p-4 border-b border-slate-800/80 flex flex-col sm:flex-row gap-2 sm:gap-3 sm:items-center justify-between">
                  <div>
                    <h3 className="text-sm font-semibold text-slate-100">
                      All Feedback
                    </h3>
                    <p className="text-[11px] text-slate-400">
                      Search by student name, register number, or course.
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 bg-slate-900/70 border border-slate-700/80 rounded-full px-3 py-1.5">
                    <span className="text-[11px] text-slate-500">Search</span>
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
                              <span className="line-clamp-2">
                                {fb.comments || '-'}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>
            )}
          </div>
        </motion.section>
      </main>
    </div>
  );
};

export default AdminDashboard;
