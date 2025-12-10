import React, { useState } from 'react';
import { motion } from 'framer-motion';
import FeedbackForm from './FeedbackForm.jsx';
import MySubmissions from './MySubmissions.jsx';

const UserDashboard = () => {
  const raw = localStorage.getItem('sf_user');
  const user = raw ? JSON.parse(raw) : null;

  const [activeTab, setActiveTab] = useState('submit');

  const handleLogout = () => {
    localStorage.removeItem('sf_user');
    window.location.href = '/';
  };

  return (
    <div className="min-h-screen gradient-bg flex flex-col">
      <header className="w-full border-b border-slate-800/80 bg-slate-950/80 backdrop-blur">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-2xl bg-slate-900 flex items-center justify-center border border-slate-700">
              <span className="font-semibold text-xs text-primary">STU</span>
            </div>
            <div>
              <h1 className="text-sm sm:text-base font-semibold text-slate-50">
                Student Panel
              </h1>
              <p className="text-[11px] text-slate-400">
                Submit feedback and review your previous responses.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {user && (
              <div className="hidden sm:flex flex-col items-end">
                <p className="text-xs text-slate-200">{user.name}</p>
                <p className="text-[11px] text-slate-400">{user.email}</p>
              </div>
            )}
            <button
              onClick={handleLogout}
              className="text-[11px] px-3 py-1.5 rounded-full border border-slate-700 text-slate-200 hover:bg-slate-900"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 px-3 sm:px-4 py-4 sm:py-5">
        <div className="max-w-6xl mx-auto flex flex-col gap-4">
          <div className="grid md:grid-cols-[1.7fr,1.1fr] gap-4">
            <motion.section
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="flex flex-col items-center"
            >
              <div className="w-full flex items-center justify-between mb-3">
                <div>
                  <h2 className="text-sm font-semibold text-slate-100">
                    {activeTab === 'submit'
                      ? 'Submit Course Feedback'
                      : 'Your Submitted Feedback'}
                  </h2>
                  <p className="text-[11px] text-slate-400">
                    {activeTab === 'submit'
                      ? 'Fill the form below and submit your honest feedback.'
                      : 'View the feedback you have submitted using this account.'}
                  </p>
                </div>
                <div className="flex items-center rounded-full bg-slate-900/70 border border-slate-700/80 p-1">
                  <button
                    onClick={() => setActiveTab('submit')}
                    className={`px-3 py-1.5 text-[11px] rounded-full transition-all ${
                      activeTab === 'submit'
                        ? 'bg-gradient-to-r from-primary to-accent text-white shadow-soft'
                        : 'text-slate-400 hover:text-slate-100'
                    }`}
                  >
                    Submit
                  </button>
                  <button
                    onClick={() => setActiveTab('mine')}
                    className={`px-3 py-1.5 text-[11px] rounded-full transition-all ${
                      activeTab === 'mine'
                        ? 'bg-gradient-to-r from-primary to-accent text-white shadow-soft'
                        : 'text-slate-400 hover:text-slate-100'
                    }`}
                  >
                    My Submissions
                  </button>
                </div>
              </div>

              {activeTab === 'submit' ? <FeedbackForm /> : <MySubmissions />}
            </motion.section>

            <aside className="glass-card rounded-2xl border border-slate-800/80 p-4 flex flex-col gap-3">
              <h3 className="text-sm font-semibold text-slate-100">
                Quick Tips for Good Feedback
              </h3>
              <ul className="text-[11px] text-slate-300 space-y-1.5">
                <li>• Be specific about what helped your learning.</li>
                <li>• Mention both strengths and areas of improvement.</li>
                <li>• Use professional and respectful language.</li>
              </ul>
              <div className="mt-2 p-3 rounded-xl bg-slate-900/80 border border-slate-700/80 text-[11px] text-slate-300">
                <p className="mb-1 text-slate-100">Mini Project Note (For Viva):</p>
                <p>
                  This student panel is built using React (frontend) and integrates
                  with a Node.js + Express REST API and MongoDB database. Each
                  submission is stored and later analyzed in the admin dashboard.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </main>
    </div>
  );
};

export default UserDashboard;
