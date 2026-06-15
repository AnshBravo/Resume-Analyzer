import React, { useState } from 'react';
import { motion } from 'framer-motion';
import type { AnalysisReport, MetricSection } from '../types/analysis';
import { ArrowLeft, CheckCircle2, AlertCircle, Sparkles, LayoutGrid, ShieldCheck, Lightbulb } from 'lucide-react';

interface DashboardViewProps {
  report: AnalysisReport;
  onBack: () => void;
}

const categoryIcons = {
  impact: <Sparkles size={15} className="text-rose-400" />,
  atsKeywords: <LayoutGrid size={15} className="text-rose-400" />,
  structure: <ShieldCheck size={15} className="text-rose-400" />,
};

export const DashboardView: React.FC<DashboardViewProps> = ({ report, onBack }) => {
  const [activeCategory, setActiveCategory] = useState<keyof AnalysisReport['metrics']>('impact');
  const currentMetric: MetricSection = report.metrics[activeCategory];

  const circumference = 263.8;
  const offset = circumference - (circumference * report.overallScore) / 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="w-full min-h-screen bg-gradient-to-br from-white via-rose-50 to-cyan-50 px-4 pb-16"
      style={{ fontFamily: "'Google Sans', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}
    >
      {/* ── Top Nav Bar ── */}
      <div className="max-w-5xl mx-auto pt-10 pb-6 flex items-center justify-between border-b border-rose-100">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-xs font-mono text-rose-400 hover:text-rose-700 transition-colors"
        >
          <ArrowLeft size={14} />
          <span>Upload different file</span>
        </button>
        <span className="text-xs font-bold  tracking-widest uppercase bg-linear-to-r from-rose-900 via-red-950 to-rose-600 bg-clip-text text-transparent">Report · Complete</span>
      </div>

      <div className="max-w-5xl mx-auto mt-10 grid gap-6">

        {/* ── Row 1: Score + Category Cards ── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* Overall Score Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
            className="bg-white/80 backdrop-blur-sm rounded-2xl border border-rose-100 shadow-sm shadow-rose-100/50 p-8 flex flex-col items-center justify-center text-center"
          >
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-rose-300 mb-5">
              Overall Score
            </span>

            <div className="relative w-36 h-36 flex items-center justify-center">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                {/* Track */}
                <circle cx="50" cy="50" r="42" stroke="#fce7f3" strokeWidth="6" fill="transparent" />
                {/* Progress */}
                <motion.circle
                  cx="50" cy="50" r="42"
                  stroke="url(#roseGrad)"
                  strokeWidth="6"
                  fill="transparent"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  initial={{ strokeDashoffset: circumference }}
                  animate={{ strokeDashoffset: offset }}
                  transition={{ duration: 1.4, ease: 'easeOut', delay: 0.3 }}
                />
                <defs>
                  <linearGradient id="roseGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#881337" />
                    <stop offset="100%" stopColor="#e11d48" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute flex flex-col items-center">
                <span
                  className="text-4xl font-extrabold tracking-tighter bg-gradient-to-r from-rose-900 via-red-950 to-rose-600 bg-clip-text text-transparent"
                >
                  {report.overallScore}
                </span>
                <span className="text-[10px] font-mono text-rose-300">/100</span>
              </div>
            </div>

            <p className="text-xs text-slate-500 mt-6 leading-relaxed font-light max-w-[180px]">
              {report.summary}
            </p>
          </motion.div>

          {/* Category Cards Grid */}
          <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {(Object.keys(report.metrics) as Array<keyof AnalysisReport['metrics']>).map((key, i) => {
              const m = report.metrics[key];
              const isActive = activeCategory === key;

              return (
                <motion.div
                  key={key}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.15 + i * 0.08 }}
                  onClick={() => setActiveCategory(key)}
                  className={`relative cursor-pointer rounded-2xl border p-5 flex flex-col justify-between h-44 transition-all duration-200 overflow-hidden
                    ${isActive
                      ? 'border-rose-300 bg-white shadow-md shadow-rose-100/60'
                      : 'border-rose-100 bg-white/60 hover:border-rose-200 hover:bg-white/90'}`}
                >
                  {/* Active indicator strip */}
                  {isActive && (
                    <span className="absolute top-0 left-0 w-full h-[3px] rounded-t-2xl bg-gradient-to-r from-rose-900 to-rose-500" />
                  )}

                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-700">{m.title}</span>
                    {categoryIcons[key as keyof typeof categoryIcons]}
                  </div>

                  <div>
                    <div
                      className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-rose-900 via-red-950 to-rose-600 bg-clip-text text-transparent"
                    >
                      {m.score}%
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1 line-clamp-2 leading-normal">{m.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* ── Row 2: Diagnostic Feed ── */}
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="bg-white/80 backdrop-blur-sm rounded-2xl border border-rose-100 shadow-sm shadow-rose-100/30 p-6"
        >
          {/* Section header */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-slate-800">
              Diagnostic Analysis:{' '}
              <span className="bg-gradient-to-r from-rose-900 to-rose-500 bg-clip-text text-transparent font-normal">
                {currentMetric.title}
              </span>
            </h3>
            <p className="text-xs text-slate-400 mt-1">{currentMetric.description}</p>
          </div>

          {/* Feedback grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {currentMetric.feedback.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.06 }}
                className={`rounded-xl border flex flex-col gap-3 p-4 transition-colors duration-200
                  ${item.type === 'good'
                    ? 'bg-emerald-50/60 border-emerald-100'
                    : 'bg-amber-50/60 border-amber-100'}`}
              >
                <div className="flex items-start gap-3">
                  {item.type === 'good' ? (
                    <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle size={16} className="text-amber-500 shrink-0 mt-0.5" />
                  )}
                  <div>
                    <span className={`text-[10px] font-mono uppercase tracking-wider block font-bold mb-1
                      ${item.type === 'good' ? 'text-emerald-600' : 'text-amber-600'}`}>
                      {item.type === 'good' ? 'Strong Asset' : 'Actionable Weakness'}
                    </span>
                    <p className="text-sm text-slate-700 font-light leading-relaxed">{item.text}</p>
                  </div>
                </div>

                {item.suggestion && (
                  <div className="ml-7 p-3 rounded-lg bg-rose-50 border border-rose-100 text-xs text-slate-500 font-mono leading-relaxed">
                    <span className="flex items-center gap-1.5 text-rose-700 font-semibold mb-1 not-mono">
                      <Lightbulb size={12} />
                      Recommended Refactor
                    </span>
                    {item.suggestion}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </motion.div>
  );
};