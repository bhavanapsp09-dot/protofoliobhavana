import React from 'react';
import {
  BarChart3,
  Database,
  FileSpreadsheet,
  ImageIcon,
  LineChart,
} from 'lucide-react';

export default function ProjectPreviewVisual({ type, caption }) {
  return (
    <div className="group/preview relative overflow-hidden rounded-2xl border border-slate-200/80 bg-gradient-to-br from-navy-950 via-navy-900 to-purple-950/95 p-4 text-white shadow-inner dark:border-purple-400/20">
      {/* Subtle Top Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-purple-500/20 blur-2xl transition-opacity duration-500 group-hover/preview:opacity-90"
      />

      {/* Placeholder Badge */}
      <div className="relative mb-3 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-400/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-amber-200">
          <ImageIcon className="h-3 w-3" />
          Placeholder Preview
        </span>
        <span className="rounded bg-white/10 px-2 py-0.5 font-mono text-[10px] text-cyan-200">
          {type.toUpperCase()}
        </span>
      </div>

      {/* Domain-specific illustrative wireframe */}
      {type === 'powerbi' && (
        <div className="relative space-y-2.5 transition-transform duration-500 group-hover/preview:scale-[1.01]" aria-hidden="true">
          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-lg border border-white/10 bg-white/5 p-2">
              <div className="h-1.5 w-10 rounded bg-cyan-400/80" />
              <div className="mt-2 h-3 w-12 rounded bg-white/45" />
            </div>
            <div className="rounded-lg border border-white/10 bg-white/5 p-2">
              <div className="h-1.5 w-10 rounded bg-purple-400/80" />
              <div className="mt-2 h-3 w-12 rounded bg-white/45" />
            </div>
            <div className="rounded-lg border border-white/10 bg-white/5 p-2">
              <div className="h-1.5 w-10 rounded bg-fuchsia-400/80" />
              <div className="mt-2 h-3 w-12 rounded bg-white/45" />
            </div>
          </div>
          <div className="grid grid-cols-5 gap-2">
            <div className="col-span-3 flex h-16 items-end gap-1.5 rounded-lg border border-white/10 bg-white/5 p-2.5">
              <span className="h-5 w-full rounded-t bg-gradient-to-t from-cyan-500/80 to-cyan-300/90 transition-all duration-300 group-hover/preview:h-7" />
              <span className="h-9 w-full rounded-t bg-gradient-to-t from-purple-600/80 to-purple-300/90 transition-all duration-300 group-hover/preview:h-11" />
              <span className="h-7 w-full rounded-t bg-gradient-to-t from-indigo-600/80 to-indigo-300/90 transition-all duration-300 group-hover/preview:h-8" />
              <span className="h-11 w-full rounded-t bg-gradient-to-t from-fuchsia-600/80 to-fuchsia-300/90 transition-all duration-300 group-hover/preview:h-12" />
              <span className="h-8 w-full rounded-t bg-gradient-to-t from-cyan-500/80 to-cyan-200/90 transition-all duration-300 group-hover/preview:h-10" />
            </div>
            <div className="col-span-2 flex h-16 flex-col items-center justify-center gap-1 rounded-lg border border-white/10 bg-white/5 p-2">
              <BarChart3 className="h-7 w-7 text-purple-300/90" />
              <span className="font-mono text-[9px] text-slate-300">KPI + GEO</span>
            </div>
          </div>
        </div>
      )}

      {type === 'sql' && (
        <div className="relative space-y-2 transition-transform duration-500 group-hover/preview:scale-[1.01]" aria-hidden="true">
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg border border-cyan-400/30 bg-white/5 p-2.5">
              <div className="flex items-center gap-1.5 font-mono text-[10px] text-cyan-300">
                <Database className="h-3 w-3" />
                <span>BOOKS_TBL</span>
              </div>
              <div className="mt-2 space-y-1">
                <div className="h-1.5 w-4/5 rounded bg-white/30" />
                <div className="h-1.5 w-3/5 rounded bg-white/20" />
              </div>
            </div>
            <div className="rounded-lg border border-purple-400/30 bg-white/5 p-2.5">
              <div className="flex items-center gap-1.5 font-mono text-[10px] text-purple-300">
                <Database className="h-3 w-3" />
                <span>MEMBERS_TBL</span>
              </div>
              <div className="mt-2 space-y-1">
                <div className="h-1.5 w-4/5 rounded bg-white/30" />
                <div className="h-1.5 w-2/3 rounded bg-white/20" />
              </div>
            </div>
          </div>
          <div className="rounded-lg border border-white/10 bg-navy-950/75 px-3 py-2 font-mono text-[10px] text-cyan-200">
            <span className="text-purple-300">SELECT</span> * <span className="text-purple-300">FROM</span> books <span className="text-purple-300">JOIN</span> loans ...
          </div>
        </div>
      )}

      {type === 'scraping' && (
        <div className="relative space-y-2 transition-transform duration-500 group-hover/preview:scale-[1.01]" aria-hidden="true">
          <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 font-mono text-[10px] text-cyan-300">
            <span>Requests -&gt; BS4 -&gt; Pandas</span>
            <FileSpreadsheet className="h-3.5 w-3.5" />
          </div>
          <div className="space-y-1.5 rounded-lg border border-white/10 bg-white/5 p-2.5">
            <div className="grid grid-cols-4 gap-2 font-mono text-[9px] text-purple-300">
              <span>MODEL</span>
              <span>PRICE</span>
              <span>RATING</span>
              <span>SPECS</span>
            </div>
            <div className="h-1.5 w-full rounded bg-white/25" />
            <div className="h-1.5 w-11/12 rounded bg-white/15" />
            <div className="h-1.5 w-10/12 rounded bg-white/15" />
          </div>
        </div>
      )}

      {type === 'eda' && (
        <div className="relative space-y-2 transition-transform duration-500 group-hover/preview:scale-[1.01]" aria-hidden="true">
          <div className="flex h-20 items-center justify-between gap-3 rounded-lg border border-white/10 bg-white/5 p-3">
            <div className="flex h-full flex-1 items-end gap-1.5">
              <span className="h-6 w-full rounded-t bg-purple-400/80 transition-all duration-300 group-hover/preview:h-8" />
              <span className="h-12 w-full rounded-t bg-cyan-400/85 transition-all duration-300 group-hover/preview:h-14" />
              <span className="h-9 w-full rounded-t bg-indigo-400/80 transition-all duration-300 group-hover/preview:h-10" />
              <span className="h-14 w-full rounded-t bg-fuchsia-400/85 transition-all duration-300 group-hover/preview:h-16" />
              <span className="h-7 w-full rounded-t bg-purple-300/75 transition-all duration-300 group-hover/preview:h-9" />
            </div>
            <LineChart className="h-9 w-9 shrink-0 text-cyan-300/90" />
          </div>
          <div className="flex items-center justify-between font-mono text-[10px] text-slate-300">
            <span>Vote Share • Winning Margins • Seats</span>
          </div>
        </div>
      )}

      <p className="relative mt-3 text-[11px] text-slate-300/90">{caption}</p>
    </div>
  );
}
