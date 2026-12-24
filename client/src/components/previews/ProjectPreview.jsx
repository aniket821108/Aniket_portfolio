import {
  Mic,
  ShieldCheck,
  Terminal,
  CheckCircle2,
  ShoppingBag,
  TrendingDown,
  CreditCard,
  Activity,
  Gauge,
  BarChart3,
  Bot,
  Lock,
  ShieldAlert,
} from "lucide-react";

export const PREVIEW_TABS = {
  vyronix: ["Voice Auth", "OS Executor", "HITL Gate"],
  eshop: ["Churn AI", "Storefront", "Security & Pay"],
  bearing: ["Fault Predictor", "Signal & FFT", "Model Compare"],
};

function VyronixPreview({ activeTab }) {
  if (activeTab === 0) {
    return (
      <div className="w-full rounded-xl bg-surface-1/95 border border-white/10 p-4 sm:p-5 shadow-[0_16px_40px_rgba(0,0,0,0.55)]">
        <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-violet-400 animate-pulse" />
            <span className="font-mono text-xs text-text-primary">
              VYRONIX // Speaker Identity Gate
            </span>
          </div>
          <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/25">
            Voice Verified
          </span>
        </div>

        <div className="flex items-center gap-3 p-3 rounded-lg bg-surface-2/80 border border-violet-500/20 mb-4">
          <div className="w-10 h-10 rounded-lg bg-violet-500/15 border border-violet-500/30 flex items-center justify-center flex-shrink-0">
            <Mic size={18} className="text-violet-300" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-mono text-[11px] text-text-muted">
              ACTIVE VOICEPRINT
            </p>
            <p className="font-display text-sm font-semibold text-text-primary truncate">
              Authorized Owner Profile
            </p>
          </div>
          <ShieldCheck size={18} className="text-emerald-400 flex-shrink-0" />
        </div>

        {/* Acoustic waveform */}
        <div className="rounded-lg bg-black/35 border border-white/5 px-3 py-4 mb-4">
          <div className="flex items-end justify-between gap-1 h-12">
            {[
              35, 65, 90, 50, 80, 95, 60, 40, 75, 100, 70, 45, 85, 55, 70, 40,
            ].map((h, idx) => (
              <span
                key={idx}
                className="flex-1 rounded-full bg-gradient-to-t from-violet-500/70 to-cyan-400/80"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5 text-[11px] font-mono">
          <div className="rounded-lg bg-surface-2/70 border border-white/5 p-2.5">
            <p className="text-text-muted mb-0.5">Identity Check</p>
            <p className="text-emerald-400">Speaker Matched</p>
          </div>
          <div className="rounded-lg bg-surface-2/70 border border-white/5 p-2.5">
            <p className="text-text-muted mb-0.5">Authority Mode</p>
            <p className="text-violet-300">Owner Bound</p>
          </div>
        </div>
      </div>
    );
  }

  if (activeTab === 1) {
    return (
      <div className="w-full rounded-xl bg-surface-1/95 border border-white/10 p-4 sm:p-5 shadow-[0_16px_40px_rgba(0,0,0,0.55)]">
        <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
          <div className="flex items-center gap-2">
            <Terminal size={14} className="text-violet-300" />
            <span className="font-mono text-xs text-text-primary">
              Natural-Language OS Executor
            </span>
          </div>
          <span className="font-mono text-[10px] text-cyan-accent">
            Pipeline Ready
          </span>
        </div>

        <div className="space-y-2.5 font-mono text-xs">
          <div className="p-2.5 rounded-lg bg-surface-2/80 border border-white/5">
            <span className="text-violet-300 block text-[10px] mb-1">
              1. VOICE TRANSCRIPT
            </span>
            <span className="text-text-primary">
              &ldquo;Organize Downloads and clean temp cache&rdquo;
            </span>
          </div>
          <div className="p-2.5 rounded-lg bg-surface-2/80 border border-white/5">
            <span className="text-cyan-accent block text-[10px] mb-1">
              2. INTENT &amp; RISK ROUTER
            </span>
            <span className="text-text-secondary">
              Intent: FileOps + Cleanup · Risk: Elevated
            </span>
          </div>
          <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-between">
            <div>
              <span className="text-emerald-400 block text-[10px] mb-0.5">
                3. EXECUTION ENGINE
              </span>
              <span className="text-text-primary">
                Dispatched after safety verification
              </span>
            </div>
            <CheckCircle2
              size={16}
              className="text-emerald-400 flex-shrink-0"
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full rounded-xl bg-surface-1/95 border border-white/10 p-4 sm:p-5 shadow-[0_16px_40px_rgba(0,0,0,0.55)]">
      <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
        <div className="flex items-center gap-2">
          <ShieldAlert size={15} className="text-amber-400" />
          <span className="font-mono text-xs text-text-primary">
            Human-in-the-Loop Guardrail
          </span>
        </div>
        <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/25">
          Approval Required
        </span>
      </div>

      <div className="rounded-lg bg-amber-500/5 border border-amber-500/20 p-3.5 mb-4">
        <p className="font-mono text-[10px] text-amber-300 mb-1">
          SENSITIVE ACTION INTERCEPTED
        </p>
        <p className="font-body text-xs text-text-secondary leading-relaxed">
          System modification or destructive OS actions pause until the verified
          owner explicitly confirms execution.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2.5 font-mono text-xs">
        <div className="py-2 px-3 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-center">
          Approve Action
        </div>
        <div className="py-2 px-3 rounded-lg bg-red-500/15 border border-red-500/30 text-red-300 text-center">
          Deny &amp; Abort
        </div>
      </div>
    </div>
  );
}

function EshopPreview({ activeTab }) {
  if (activeTab === 0) {
    return (
      <div className="w-full rounded-xl bg-surface-1/95 border border-white/10 p-4 sm:p-5 shadow-[0_16px_40px_rgba(0,0,0,0.55)]">
        <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
          <div className="flex items-center gap-2">
            <TrendingDown size={15} className="text-accent-light" />
            <span className="font-mono text-xs text-text-primary">
              Admin // ChurnAnalytics (XGBoost v2)
            </span>
          </div>
          <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-accent/15 text-accent-light border border-accent/25">
            Live ML IPC
          </span>
        </div>

        <div className="space-y-3 mb-4">
          {[
            {
              label: "High Risk Segment",
              pct: "78%",
              bar: "w-[78%] bg-rose-400",
              tag: "Retention Alert",
            },
            {
              label: "Medium Risk Watch",
              pct: "44%",
              bar: "w-[44%] bg-amber-400",
              tag: "Follow-up",
            },
            {
              label: "Retained Customers",
              pct: "14%",
              bar: "w-[14%] bg-emerald-400",
              tag: "Healthy",
            },
          ].map((row) => (
            <div
              key={row.label}
              className="rounded-lg bg-surface-2/80 border border-white/5 p-2.5"
            >
              <div className="flex items-center justify-between font-mono text-[11px] mb-1.5">
                <span className="text-text-primary">{row.label}</span>
                <span className="text-text-muted">
                  {row.tag} · {row.pct}
                </span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-black/40 overflow-hidden">
                <div className={`h-full rounded-full ${row.bar}`} />
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between font-mono text-[11px] text-text-muted pt-1">
          <span>Engine: xgboost_churn_pipeline_v2.pkl</span>
          <span className="text-emerald-400">Fallback Safe</span>
        </div>
      </div>
    );
  }

  if (activeTab === 1) {
    return (
      <div className="w-full rounded-xl bg-surface-1/95 border border-white/10 p-4 sm:p-5 shadow-[0_16px_40px_rgba(0,0,0,0.55)]">
        <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
          <div className="flex items-center gap-2">
            <ShoppingBag size={15} className="text-accent-light" />
            <span className="font-mono text-xs text-text-primary">
              E-Shop Storefront &amp; Copilot
            </span>
          </div>
          <span className="font-mono text-[10px] text-cyan-accent">
            React 19 + Zustand
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2.5 mb-3">
          {[
            { name: "Catalog & Filters", desc: "React Query Cache" },
            { name: "Visual Search Modal", desc: "Smart Discovery" },
            { name: "AI Chat Widget", desc: "Shopping Assistant" },
            { name: "Live Delivery Map", desc: "Leaflet Tracking" },
          ].map((item) => (
            <div
              key={item.name}
              className="rounded-lg bg-surface-2/80 border border-white/5 p-2.5"
            >
              <p className="font-display text-xs font-semibold text-text-primary">
                {item.name}
              </p>
              <p className="font-mono text-[10px] text-text-muted mt-0.5">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="rounded-lg bg-accent/10 border border-accent/20 p-2.5 flex items-center gap-2.5">
          <Bot size={16} className="text-accent-light flex-shrink-0" />
          <span className="font-mono text-[11px] text-text-secondary">
            AdminCopilot + Full Product CRUD with Cloudinary
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full rounded-xl bg-surface-1/95 border border-white/10 p-4 sm:p-5 shadow-[0_16px_40px_rgba(0,0,0,0.55)]">
      <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
        <div className="flex items-center gap-2">
          <CreditCard size={15} className="text-emerald-400" />
          <span className="font-mono text-xs text-text-primary">
            Security, OTP Auth &amp; Checkout
          </span>
        </div>
        <Lock size={14} className="text-accent-light" />
      </div>

      <div className="space-y-2.5 font-mono text-xs">
        <div className="p-2.5 rounded-lg bg-surface-2/80 border border-white/5 flex items-center justify-between">
          <span className="text-text-secondary">Email OTP + JWT Refresh</span>
          <span className="text-emerald-400">HTTP-Only</span>
        </div>
        <div className="p-2.5 rounded-lg bg-surface-2/80 border border-white/5 flex items-center justify-between">
          <span className="text-text-secondary">Checkout Flow</span>
          <span className="text-accent-light">Razorpay / COD</span>
        </div>
        <div className="p-2.5 rounded-lg bg-surface-2/80 border border-white/5 flex items-center justify-between">
          <span className="text-text-secondary">API Hardening</span>
          <span className="text-cyan-accent">Helmet · Zod · HPP</span>
        </div>
      </div>
    </div>
  );
}

function BearingPreview({ activeTab }) {
  if (activeTab === 0) {
    return (
      <div className="w-full rounded-xl bg-surface-1/95 border border-white/10 p-4 sm:p-5 shadow-[0_16px_40px_rgba(0,0,0,0.55)]">
        <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
          <div className="flex items-center gap-2">
            <Gauge size={15} className="text-cyan-accent" />
            <span className="font-mono text-xs text-text-primary">
              BearingPredictor // Fault Diagnostics
            </span>
          </div>
          <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-cyan-accent/15 text-cyan-accent border border-cyan-accent/25">
            Django API
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2.5 mb-3">
          {[
            {
              name: "Healthy",
              tone: "border-emerald-500/30 text-emerald-300 bg-emerald-500/10",
            },
            {
              name: "Inner Race Fault",
              tone: "border-amber-500/25 text-amber-300 bg-amber-500/10",
            },
            {
              name: "Outer Race Fault",
              tone: "border-orange-500/25 text-orange-300 bg-orange-500/10",
            },
            {
              name: "Ball Fault",
              tone: "border-rose-500/25 text-rose-300 bg-rose-500/10",
            },
          ].map((cls) => (
            <div
              key={cls.name}
              className={`rounded-lg border px-3 py-2.5 font-mono text-[11px] ${cls.tone}`}
            >
              {cls.name}
            </div>
          ))}
        </div>

        <div className="rounded-lg bg-surface-2/80 border border-white/5 p-2.5 flex items-center justify-between font-mono text-[11px]">
          <span className="text-text-muted">Endpoints</span>
          <span className="text-cyan-accent">
            /api/health/ · /api/features/
          </span>
        </div>
      </div>
    );
  }

  if (activeTab === 1) {
    return (
      <div className="w-full rounded-xl bg-surface-1/95 border border-white/10 p-4 sm:p-5 shadow-[0_16px_40px_rgba(0,0,0,0.55)]">
        <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
          <div className="flex items-center gap-2">
            <Activity size={15} className="text-cyan-accent" />
            <span className="font-mono text-xs text-text-primary">
              20 Time &amp; FFT Signal Features
            </span>
          </div>
          <span className="font-mono text-[10px] text-text-muted">
            FeatureInput20
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {[
            "RMS",
            "Kurtosis",
            "Skewness",
            "Peak_to_Peak",
            "Crest_Factor",
            "Shape_Factor",
            "Impulse_Factor",
            "Spectral_Centroid",
            "Spectral_Spread",
            "Dominant_Freq",
            "RMS_Trend",
            "Kurtosis_MA10",
          ].map((feat) => (
            <span
              key={feat}
              className="font-mono text-[10px] px-2 py-1 rounded bg-surface-2 text-cyan-accent/90 border border-cyan-accent/15"
            >
              {feat}
            </span>
          ))}
        </div>

        <div className="rounded-lg bg-black/35 border border-white/5 px-3 py-3">
          <div className="flex items-end gap-1 h-10">
            {[20, 32, 28, 72, 45, 92, 60, 38, 84, 52, 30, 68, 40, 25].map(
              (h, idx) => (
                <span
                  key={idx}
                  className="flex-1 rounded-t bg-gradient-to-t from-teal-500/60 to-cyan-300/80"
                  style={{ height: `${h}%` }}
                />
              ),
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full rounded-xl bg-surface-1/95 border border-white/10 p-4 sm:p-5 shadow-[0_16px_40px_rgba(0,0,0,0.55)]">
      <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
        <div className="flex items-center gap-2">
          <BarChart3 size={15} className="text-cyan-accent" />
          <span className="font-mono text-xs text-text-primary">
            ComparisonMode // Evaluated Models
          </span>
        </div>
        <span className="font-mono text-[10px] text-emerald-400">
          5 Classifiers
        </span>
      </div>

      <div className="space-y-2 font-mono text-xs">
        {[
          {
            model: "Gradient Boosting",
            note: "Best Accuracy & F1",
            highlight: true,
          },
          { model: "XGBoost", note: "Tree Ensemble", highlight: false },
          { model: "Random Forest", note: "Bagged Trees", highlight: false },
          {
            model: "SVM & Neural Network",
            note: "Baseline Benchmarks",
            highlight: false,
          },
        ].map((item) => (
          <div
            key={item.model}
            className={`p-2.5 rounded-lg border flex items-center justify-between ${
              item.highlight
                ? "bg-emerald-500/10 border-emerald-500/25"
                : "bg-surface-2/80 border-white/5"
            }`}
          >
            <span className="text-text-primary">{item.model}</span>
            <span
              className={
                item.highlight ? "text-emerald-400" : "text-text-muted"
              }
            >
              {item.note}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ProjectPreview({ previewType, activeTab }) {
  if (previewType === "vyronix")
    return <VyronixPreview activeTab={activeTab} />;
  if (previewType === "eshop") return <EshopPreview activeTab={activeTab} />;
  if (previewType === "bearing")
    return <BearingPreview activeTab={activeTab} />;
  return null;
}
