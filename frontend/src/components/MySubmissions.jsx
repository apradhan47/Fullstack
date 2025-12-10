import React, { useEffect, useMemo, useState } from 'react';
import api from '../services/api';

const MySubmissions = () => {
  const raw = localStorage.getItem('sf_user');
  const user = raw ? JSON.parse(raw) : null;

  const [feedbackList, setFeedbackList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const res = await api.get('/feedback');
        setFeedbackList(res.data || []);
      } catch (err) {
        console.error('Error loading feedback:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const myFeedback = useMemo(() => {
    if (!user) return [];
    return feedbackList.filter((fb) => fb.name === user.name);
  }, [feedbackList, user]);

  if (!user) {
    return null;
  }

  return (
    <div className="glass-card rounded-2xl border border-slate-800/80 flex-1 flex flex-col min-h-[240px]">
      <div className="p-3 sm:p-4 border-b border-slate-800/80 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-slate-100">My Submissions</h3>
          <p className="text-[11px] text-slate-400">
            Feedback submitted using your name ({user.name}).
          </p>
        </div>
      </div>
      <div className="flex-1 overflow-auto soft-scrollbar">
        {loading ? (
          <div className="flex items-center justify-center h-24 text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <span className="h-4 w-4 rounded-full border-2 border-slate-100 border-t-transparent animate-spin" />
              Loading your feedback...
            </div>
          </div>
        ) : myFeedback.length === 0 ? (
          <div className="flex items-center justify-center h-24 text-xs text-slate-400">
            You have not submitted any feedback yet.
          </div>
        ) : (
          <table className="min-w-full text-[11px] sm:text-xs text-left">
            <thead className="sticky top-0 bg-slate-900/95 border-b border-slate-800/80">
              <tr className="text-slate-400">
                <th className="py-2 px-3 font-medium">Course</th>
                <th className="py-2 px-3 font-medium">Rating</th>
                <th className="py-2 px-3 font-medium">Comments</th>
              </tr>
            </thead>
            <tbody>
              {myFeedback.map((fb) => (
                <tr
                  key={fb._id}
                  className="border-b border-slate-800/60 hover:bg-slate-900/70 transition-colors"
                >
                  <td className="py-2.5 px-3 text-slate-100 whitespace-nowrap">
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
  );
};

export default MySubmissions;
