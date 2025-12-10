import React from 'react';
import FeedbackForm from './FeedbackForm.jsx';

const UserDashboard = () => {
  const raw = localStorage.getItem('sf_user');
  const user = raw ? JSON.parse(raw) : null;

  return (
    <div className="min-h-screen gradient-bg flex flex-col">
      <header className="w-full border-b border-slate-800 bg-slate-950/80 backdrop-blur">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-2xl bg-slate-900 flex items-center justify-center border border-slate-700">
              <span className="font-semibold text-xs text-primary">SF</span>
            </div>
            <div>
              <h1 className="text-sm sm:text-base font-semibold text-slate-50">
                Student Panel
              </h1>
              <p className="text-[11px] text-slate-400">
                Submit your course feedback securely.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {user && (
              <div className="text-right">
                <p className="text-xs text-slate-200">{user.name}</p>
                <p className="text-[11px] text-slate-400">{user.email}</p>
              </div>
            )}
            <button
              onClick={() => {
                localStorage.removeItem('sf_user');
                window.location.href = '/';
              }}
              className="text-[11px] px-3 py-1.5 rounded-full border border-slate-700 text-slate-300 hover:bg-slate-900"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-3 sm:px-4 py-6">
        <FeedbackForm />
      </main>
    </div>
  );
};

export default UserDashboard;
