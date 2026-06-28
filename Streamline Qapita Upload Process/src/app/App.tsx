import { useState } from "react"
import {
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  AlertCircle,
  AlertTriangle,
  Info,
  X,
  FileSpreadsheet,
  BookOpen,
  Check,
  Upload,
  Menu,
} from "lucide-react"

// ─── Design tokens ────────────────────────────────────────────────────────────
const C = {
  brand:    "#633ea5",
  brandHov: "#462f6e",
  brandDis: "#e2d5f4",
  tint1:    "#f9f6fd",
  tint2:    "#f6f2fc",
  tint3:    "#efe7f9",
  text:     "#0b0b0b",
  muted:    "#555555",
  border:   "#eeeeee",
  danger:   "#c81b1d",
  dangerFg: "#fef1f1",
  dangerBd: "#facfcf",
  warn:     "#d46d10",
  warnFg:   "#fff8f0",
  warnBd:   "#fee5cc",
  success:  "#38ab49",
  successFg:"#f2fcf4",
  canvas:   "#f8f7fb",
}

const F_HEAD = "'Roboto Slab', Georgia, serif"
const F_BODY = "'Lato', 'Segoe UI', sans-serif"

// ─── Types ────────────────────────────────────────────────────────────────────
type ScreenId =
  | "upload"
  | "preflight"
  | "step1"
  | "step2"
  | "step3"
  | "step4"
  | "step5"
  | "step11"
  | "step13"
  | "step8"
  | "step9"
  | "step10"
  | "step12"
  | "complete"

const SCREEN_ORDER: ScreenId[] = [
  "upload", "preflight", "step1", "step2", "step3", "step4", "step5",
  "step11", "step13", "step8", "step9", "step10", "step12", "complete",
]

const FLAT_STEPS = [
  "Share Classes",
  "Stakeholders",
  "Share Certificates",
  "Convertible Classes",
  "Convertible Certificates",
  "Conversions",
  "Pool, Plan, & Vesting Templates",
  "Grants",
  "Option Exercises",
  "Warrant Classes",
  "Warrant Issuances",
]

const SCREEN_TO_STEP_IDX: Record<ScreenId, number> = {
  upload: -1, preflight: -1,
  step1: 0, step2: 1, step3: 2,
  step4: 3, step5: 4,
  step11: 5, step13: 6, step8: 7,
  step9: 8, step10: 9, step12: 10,
  complete: FLAT_STEPS.length,
}

// ─── Sidebar ──────────────────────────────────────────────────────────────────
function Sidebar({
  screen,
  mobileOpen,
  onMobileClose,
}: {
  screen: ScreenId
  mobileOpen: boolean
  onMobileClose: () => void
}) {
  const activeIdx = SCREEN_TO_STEP_IDX[screen]
  const [isCollapsed, setIsCollapsed] = useState(false)

  const inner = (
    <aside
      className="flex flex-col h-full transition-all duration-200 relative"
      style={{
        width: isCollapsed ? 56 : 260,
        backgroundColor: "#fff",
        borderRight: `1px solid ${C.border}`,
        overflow: isCollapsed ? "visible" : "hidden",
        flexShrink: 0,
      }}
    >
      {/* Logo */}
      <div
        className="flex-none px-5 h-[72px] flex flex-col justify-center"
        style={{ borderBottom: `1px solid ${C.border}` }}
      >
        <div className={`flex items-center ${isCollapsed ? "justify-center" : "gap-2.5"}`}>
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center text-white text-xs font-bold flex-none shrink-0"
            style={{ backgroundColor: C.brand, fontFamily: F_HEAD }}
          >
            Q
          </div>
          {!isCollapsed && (
            <>
              <div className="flex-1 min-w-0">
                <div className="text-[13px] font-semibold leading-none truncate" style={{ color: C.text, fontFamily: F_HEAD }}>
                  Migration Assistant
                </div>
                <div className="text-[11px] mt-0.5 leading-none" style={{ color: C.muted, fontFamily: F_BODY }}>
                  Carta → Qapita
                </div>
              </div>
              <button
                onClick={() => setIsCollapsed(true)}
                className="flex-none p-1 rounded transition-colors lg:block hidden"
                title="Collapse sidebar"
                style={{ color: C.muted }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = C.tint1)}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
              >
                <ChevronLeft size={15} />
              </button>
              {/* Close button on mobile drawer */}
              <button
                onClick={onMobileClose}
                className="flex-none p-1 rounded transition-colors lg:hidden"
                style={{ color: C.muted }}
              >
                <X size={16} />
              </button>
            </>
          )}
          {isCollapsed && (
            <button
              onClick={() => setIsCollapsed(false)}
              className="absolute -right-3 top-[18px] w-6 h-6 rounded-full flex items-center justify-center shadow-sm border transition-colors"
              title="Expand sidebar"
              style={{ backgroundColor: "#fff", borderColor: C.border, color: C.muted }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = C.tint1)}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#fff")}
            >
              <ChevronRight size={12} />
            </button>
          )}
        </div>
      </div>

      {/* Vertical stepper */}
      <nav
        className="flex-1 overflow-y-auto py-5"
        style={{ paddingLeft: isCollapsed ? 0 : 24, paddingRight: isCollapsed ? 0 : 24 }}
      >
        <div className={`relative ${isCollapsed ? "flex flex-col items-center" : ""}`}>
          {!isCollapsed && (
            <div
              className="absolute"
              style={{
                left: 9, top: 10, bottom: 10, width: 2,
                background: `linear-gradient(to bottom, ${C.brand} ${Math.max(0, (activeIdx / (FLAT_STEPS.length - 1)) * 100)}%, #e0d6f0 ${Math.max(0, (activeIdx / (FLAT_STEPS.length - 1)) * 100)}%)`,
              }}
            />
          )}
          {isCollapsed && (
            <div
              className="absolute"
              style={{
                left: "50%", transform: "translateX(-50%)", top: 10, bottom: 10, width: 2,
                background: `linear-gradient(to bottom, ${C.brand} ${Math.max(0, (activeIdx / (FLAT_STEPS.length - 1)) * 100)}%, #e0d6f0 ${Math.max(0, (activeIdx / (FLAT_STEPS.length - 1)) * 100)}%)`,
              }}
            />
          )}

          {FLAT_STEPS.map((label, idx) => {
            const isDone   = idx < activeIdx
            const isActive = idx === activeIdx
            return (
              <div
                key={idx}
                className="relative flex items-center gap-3 cursor-default"
                title={isCollapsed ? label : undefined}
                style={{
                  paddingBottom: idx < FLAT_STEPS.length - 1 ? (isCollapsed ? 20 : 24) : 0,
                  justifyContent: isCollapsed ? "center" : undefined,
                }}
              >
                <div className="flex-none relative z-10" style={{ width: 20, height: 20 }}>
                  {isDone ? (
                    <div className="w-5 h-5 rounded-full flex items-center justify-center" style={{ backgroundColor: C.brand }}>
                      <Check size={11} color="#fff" strokeWidth={3} />
                    </div>
                  ) : isActive ? (
                    <div className="w-5 h-5 rounded-full flex items-center justify-center bg-white" style={{ border: `2.5px solid ${C.brand}` }}>
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: C.brand }} />
                    </div>
                  ) : (
                    <div className="w-5 h-5 rounded-full bg-white" style={{ border: `2px solid #d4c8ed` }} />
                  )}
                </div>
                {!isCollapsed && (
                  <span
                    className="text-[13px] leading-tight"
                    style={{
                      fontFamily: F_BODY,
                      color: isDone ? "#aaa" : isActive ? C.brand : C.muted,
                      fontWeight: isActive ? 700 : 400,
                    }}
                  >
                    {label}
                  </span>
                )}
              </div>
            )
          })}
        </div>
      </nav>
    </aside>
  )

  return (
    <>
      {/* Desktop: inline sidebar */}
      <div className="hidden lg:flex h-screen flex-none">{inner}</div>

      {/* Mobile: drawer overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={onMobileClose} />
          <div className="relative flex h-full" style={{ width: 260 }}>
            {inner}
          </div>
        </div>
      )}
    </>
  )
}

// ─── Content header ───────────────────────────────────────────────────────────
function ContentHeader({
  title,
  stepLabel,
  onOpenDrawer,
  onOpenNav,
}: {
  title: string
  stepLabel?: string
  onOpenDrawer: () => void
  onOpenNav?: () => void
}) {
  return (
    <div
      className="flex-none flex flex-wrap items-center gap-3 px-4 sm:px-8 py-3 sm:py-4 bg-white"
      style={{ borderBottom: `1px solid ${C.border}` }}
    >
      {/* Mobile nav toggle */}
      {onOpenNav && (
        <button
          onClick={onOpenNav}
          className="flex-none p-1.5 rounded-lg transition-colors lg:hidden"
          style={{ color: C.muted }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = C.tint1)}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
        >
          <Menu size={18} />
        </button>
      )}

      <div className="flex-1 min-w-0">
        {stepLabel && (
          <div
            className="text-[11px] font-bold uppercase tracking-widest mb-0.5"
            style={{ color: C.muted, fontFamily: F_BODY, letterSpacing: "0.08em" }}
          >
            {stepLabel}
          </div>
        )}
        <h1 className="leading-none truncate" style={{ fontFamily: F_HEAD, fontSize: 18, fontWeight: 600, color: C.text }}>
          {title}
        </h1>
      </div>

      <div className="flex items-center gap-2 flex-wrap">
        <span
          className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12px] font-medium"
          style={{ backgroundColor: C.tint2, color: C.brand, border: `1px solid ${C.tint3}`, fontFamily: F_BODY }}
        >
          <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ backgroundColor: C.brand }} />
          Reconciling against Carta export · as of 2024-06-22
        </span>
        <GhostBtn onClick={onOpenDrawer}>
          <BookOpen size={13} />
          <span className="hidden sm:inline">Reference</span>
        </GhostBtn>
      </div>
    </div>
  )
}

// ─── Button primitives ────────────────────────────────────────────────────────
function PrimaryBtn({ children, onClick, disabled }: { children: React.ReactNode; onClick?: () => void; disabled?: boolean }) {
  const [hov, setHov] = useState(false)
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 text-[14px] font-medium text-white transition-colors disabled:cursor-not-allowed"
      style={{
        fontFamily: F_BODY,
        borderRadius: 8,
        backgroundColor: disabled ? C.brandDis : hov ? C.brandHov : C.brand,
        color: disabled ? "#9f8fc2" : "#fff",
        border: "none",
      }}
    >
      {children}
    </button>
  )
}

function SecondaryBtn({ children, onClick }: { children: React.ReactNode; onClick?: () => void }) {
  const [hov, setHov] = useState(false)
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 text-[14px] font-medium transition-colors"
      style={{
        fontFamily: F_BODY,
        borderRadius: 8,
        backgroundColor: hov ? C.tint2 : "#fff",
        color: C.brand,
        border: `1px solid ${C.brand}`,
      }}
    >
      {children}
    </button>
  )
}

function GhostBtn({ children, onClick }: { children: React.ReactNode; onClick?: () => void }) {
  const [hov, setHov] = useState(false)
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[13px] font-medium transition-colors"
      style={{
        fontFamily: F_BODY,
        borderRadius: 8,
        backgroundColor: hov ? C.tint2 : "transparent",
        color: C.brand,
        border: "none",
      }}
    >
      {children}
    </button>
  )
}

function DangerBtn({ children, onClick }: { children: React.ReactNode; onClick?: () => void }) {
  return (
    <button
      onClick={onClick}
      className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 text-[14px] font-medium text-white transition-colors"
      style={{ fontFamily: F_BODY, borderRadius: 8, backgroundColor: C.danger, border: "none" }}
    >
      {children}
    </button>
  )
}

// ─── Status Pill ──────────────────────────────────────────────────────────────
function StatusPill({ label, tone }: { label: string; tone: "success" | "warn" | "danger" | "muted" }) {
  const map = {
    success: { dot: C.success, bg: C.successFg, text: "#1e7a2b" },
    warn:    { dot: C.warn,    bg: C.warnFg,    text: C.warn },
    danger:  { dot: C.danger,  bg: C.dangerFg,  text: C.danger },
    muted:   { dot: "#aaa",    bg: "#f4f4f4",   text: "#888" },
  }
  const t = map[tone]
  return (
    <span
      className="inline-flex items-center gap-1.5 px-2 py-0.5 text-[12px] font-medium"
      style={{ borderRadius: 4, backgroundColor: t.bg, color: t.text, fontFamily: F_BODY }}
    >
      <span className="w-1.5 h-1.5 rounded-full flex-none" style={{ backgroundColor: t.dot }} />
      {label}
    </span>
  )
}

// ─── Banner ───────────────────────────────────────────────────────────────────
function Banner({ tone, children }: { tone: "info" | "warn"; children: React.ReactNode }) {
  const map = {
    info: { bg: C.tint2, border: C.tint3, text: C.brand, icon: <Info size={14} style={{ color: C.brand }} /> },
    warn: { bg: C.warnFg, border: C.warnBd, text: C.warn, icon: <Info size={14} style={{ color: C.warn }} /> },
  }
  const t = map[tone]
  return (
    null
  )
}

// ─── Card ─────────────────────────────────────────────────────────────────────
function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={className}
      style={{
        backgroundColor: "#fff",
        border: `1px solid ${C.border}`,
        borderRadius: 8,
        boxShadow: "0 1px 2px rgba(0,0,0,.08)",
        overflow: "hidden",
      }}
    >
      {children}
    </div>
  )
}

// ─── Data Table ───────────────────────────────────────────────────────────────
function DataTable({
  headers,
  children,
  caption,
}: {
  headers: string[]
  children: React.ReactNode
  caption?: string
}) {
  return (
    <Card>
      <div className="overflow-x-auto">
        <table className="w-full" style={{ fontSize: 13, fontFamily: F_BODY }}>
          <thead>
            <tr style={{ backgroundColor: C.tint1, borderBottom: `1px solid ${C.border}` }}>
              {headers.map((h) => (
                <th
                  key={h}
                  className="px-3 sm:px-4 py-2.5 text-left"
                  style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.07em", color: C.muted, whiteSpace: "nowrap" }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>{children}</tbody>
        </table>
      </div>
      {caption && (
        <div
          className="px-4 py-2.5"
          style={{ borderTop: `1px solid ${C.border}`, backgroundColor: C.tint1, fontSize: 12, color: C.muted, fontFamily: F_BODY }}
        >
          {caption}
        </div>
      )}
    </Card>
  )
}

// ─── Validation Panel (desktop side panel) ───────────────────────────────────
type ValidationIssue = { id: string; text: string }

function ValidationPanel({
  criticals,
  warnings,
  onClickItem,
}: {
  criticals: ValidationIssue[]
  warnings: ValidationIssue[]
  onClickItem?: (id: string) => void
}) {
  const clean = criticals.length === 0 && warnings.length === 0
  return (
    <div
      className="hidden lg:flex flex-col flex-none overflow-y-auto"
      style={{ width: 280, borderLeft: `1px solid ${C.border}`, backgroundColor: "#fff" }}
    >
      <div className="px-5 py-4" style={{ borderBottom: `1px solid ${C.border}` }}>
        <div className="text-[11px] font-bold uppercase tracking-widest" style={{ color: C.muted, fontFamily: F_BODY, letterSpacing: "0.08em" }}>
          Validation
        </div>
      </div>
      <div className="p-4 space-y-3">
        {clean && (
          <div className="flex items-center gap-2 px-3 py-3" style={{ backgroundColor: C.successFg, border: `1px solid #b7e4be`, borderRadius: 8 }}>
            <CheckCircle2 size={16} style={{ color: C.success }} />
            <span className="text-[13px] font-medium" style={{ color: "#1e7a2b", fontFamily: F_BODY }}>No issues</span>
          </div>
        )}
        {criticals.length > 0 && (
          <div>
            <div className="flex items-center gap-1.5 mb-2">
              <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: C.danger }} />
              <span className="text-[11px] font-bold uppercase tracking-wide" style={{ color: C.danger, fontFamily: F_BODY }}>
                Critical ({criticals.length})
              </span>
            </div>
            <div className="space-y-1.5">
              {criticals.map((c) => (
                <button
                  key={c.id}
                  onClick={() => onClickItem?.(c.id)}
                  className="w-full text-left px-3 py-2.5 transition-colors"
                  style={{ backgroundColor: C.dangerFg, border: `1px solid ${C.dangerBd}`, borderRadius: 8 }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#fde6e6")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = C.dangerFg)}
                >
                  <span className="text-[12px] leading-snug block" style={{ color: C.danger, fontFamily: F_BODY }}>{c.text}</span>
                </button>
              ))}
            </div>
          </div>
        )}
        {warnings.length > 0 && (
          <div>
            <div className="flex items-center gap-1.5 mb-2">
              <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: C.warn }} />
              <span className="text-[11px] font-bold uppercase tracking-wide" style={{ color: C.warn, fontFamily: F_BODY }}>
                Warning ({warnings.length})
              </span>
            </div>
            <div className="space-y-1.5">
              {warnings.map((w) => (
                <button
                  key={w.id}
                  onClick={() => onClickItem?.(w.id)}
                  className="w-full text-left px-3 py-2.5 transition-colors"
                  style={{ backgroundColor: C.warnFg, border: `1px solid ${C.warnBd}`, borderRadius: 8 }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#fdefd8")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = C.warnFg)}
                >
                  <span className="text-[12px] leading-snug block" style={{ color: C.warn, fontFamily: F_BODY }}>{w.text}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

// ─── Inline validation summary (mobile) ──────────────────────────────────────
function MobileValidation({ criticals, warnings }: { criticals: ValidationIssue[]; warnings: ValidationIssue[] }) {
  const [open, setOpen] = useState(false)
  const total = criticals.length + warnings.length
  if (total === 0) return null
  const tone = criticals.length > 0 ? "danger" : "warn"
  const bg   = tone === "danger" ? C.dangerFg : C.warnFg
  const bd   = tone === "danger" ? C.dangerBd : C.warnBd
  const clr  = tone === "danger" ? C.danger   : C.warn

  return (
    <div className="lg:hidden mt-4" style={{ border: `1px solid ${bd}`, borderRadius: 8, overflow: "hidden", backgroundColor: bg }}>
      <button
        className="w-full flex items-center justify-between px-4 py-3"
        onClick={() => setOpen((p) => !p)}
      >
        <div className="flex items-center gap-2">
          <AlertCircle size={15} style={{ color: clr }} />
          <span className="text-[13px] font-semibold" style={{ color: clr, fontFamily: F_BODY }}>
            {criticals.length > 0 ? `${criticals.length} critical` : ""}{criticals.length > 0 && warnings.length > 0 ? ", " : ""}
            {warnings.length > 0 ? `${warnings.length} warning${warnings.length > 1 ? "s" : ""}` : ""}
          </span>
        </div>
        {open ? <ChevronDown size={15} style={{ color: clr }} /> : <ChevronRight size={15} style={{ color: clr }} />}
      </button>
      {open && (
        <div className="px-4 pb-3 space-y-2">
          {criticals.map((c) => (
            <div key={c.id} className="flex items-start gap-2 px-3 py-2" style={{ backgroundColor: C.dangerFg, border: `1px solid ${C.dangerBd}`, borderRadius: 8 }}>
              <AlertCircle size={13} style={{ color: C.danger, flexShrink: 0, marginTop: 1 }} />
              <span className="text-[12px]" style={{ color: C.danger, fontFamily: F_BODY }}>{c.text}</span>
            </div>
          ))}
          {warnings.map((w) => (
            <div key={w.id} className="flex items-start gap-2 px-3 py-2" style={{ backgroundColor: C.warnFg, border: `1px solid ${C.warnBd}`, borderRadius: 8 }}>
              <AlertTriangle size={13} style={{ color: C.warn, flexShrink: 0, marginTop: 1 }} />
              <span className="text-[12px]" style={{ color: C.warn, fontFamily: F_BODY }}>{w.text}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

// ─── Override Modal ───────────────────────────────────────────────────────────
function OverrideModal({ errors, onClose, onDownload }: { errors: string[]; onClose: () => void; onDownload: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px]" onClick={onClose} />
      <div
        className="relative w-full max-w-[480px] overflow-hidden"
        style={{ backgroundColor: "#fff", borderRadius: 8, boxShadow: "0 8px 16px rgba(0,0,0,.12)" }}
      >
        <div className="flex items-start gap-3 px-5 sm:px-6 pt-5 sm:pt-6 pb-4">
          <AlertTriangle size={20} style={{ color: C.warn, flexShrink: 0, marginTop: 2 }} />
          <div>
            <div className="text-[16px] font-semibold mb-3" style={{ fontFamily: F_HEAD, color: C.text }}>
              {errors.length} critical error{errors.length !== 1 ? "s" : ""} found
            </div>
            <div className="space-y-1.5 mb-4">
              {errors.map((e, i) => (
                <div key={i} className="flex items-start gap-2 px-3 py-2" style={{ backgroundColor: C.dangerFg, border: `1px solid ${C.dangerBd}`, borderRadius: 8 }}>
                  <AlertCircle size={13} style={{ color: C.danger, flexShrink: 0, marginTop: 1 }} />
                  <span className="text-[12px]" style={{ color: C.danger, fontFamily: F_BODY }}>{e}</span>
                </div>
              ))}
            </div>
            <p className="text-[13px] leading-relaxed" style={{ color: C.muted, fontFamily: F_BODY }}>
              Downloading with unresolved errors may cause issues during upload. Fix the errors first, or download anyway and correct them manually.
            </p>
          </div>
        </div>
        <div
          className="flex flex-wrap items-center justify-end gap-3 px-5 sm:px-6 py-4"
          style={{ borderTop: `1px solid ${C.border}`, backgroundColor: C.tint1 }}
        >
          <SecondaryBtn onClick={onClose}>Go back &amp; fix</SecondaryBtn>
          <DangerBtn onClick={onDownload}>Download anyway</DangerBtn>
        </div>
      </div>
    </div>
  )
}

// ─── Reference Drawer ─────────────────────────────────────────────────────────
const FIELD_MAP: { section: string; rows: [string, string][] }[] = [
  {
    section: "Stakeholders",
    rows: [
      ["Stockholder",        "Stakeholder"],
      ["Stockholder Name",   "Legal Name"],
      ["Entity Type",        "Stakeholder Type"],
      ["Contact Email",      "Email Address"],
      ["Employee Flag",      "Is Employee"],
    ],
  },
  {
    section: "Share Classes",
    rows: [
      ["Stock Class",        "Share Class"],
      ["Stock Class Code",   "Code"],
      ["Stock Type",         "Class Type"],
      ["Par Value",          "Price Per Share"],
      ["Initial Close Date", "First Closing Date"],
      ["Authorized Shares",  "Authorized Share Count"],
    ],
  },
  {
    section: "Share Certificates",
    rows: [
      ["Certificate No.",    "Cert ID"],
      ["Shareholder",        "Stakeholder"],
      ["Stock Class",        "Share Class"],
      ["Shares Outstanding", "Shares Issued"],
      ["Issue Date",         "Issue Date"],
      ["Cancel Date",        "Cancellation Date"],
      ["Transfer Source",    "Source Cert ID"],
    ],
  },
  {
    section: "Convertible Notes",
    rows: [
      ["Note ID",            "Convertible ID"],
      ["Investor",           "Stakeholder"],
      ["Principal Amount",   "Investment Amount"],
      ["Interest Rate",      "Annual Interest Rate"],
      ["Maturity Date",      "Maturity Date"],
      ["Conversion Date",    "Conversion Date"],
      ["Converted To",       "Target Share Class"],
    ],
  },
  {
    section: "Option Grants",
    rows: [
      ["Grant No.",          "Grant ID"],
      ["Optionee",           "Grantee"],
      ["Option Plan",        "Plan Name"],
      ["Options Granted",    "Quantity Granted"],
      ["Grant Date",         "Issue Date"],
      ["Expiry Date",        "Expiration Date"],
      ["Strike Price",       "Exercise Price"],
      ["Vesting Schedule",   "Vesting Template"],
      ["Cliff (months)",     "Cliff Period"],
    ],
  },
  {
    section: "Warrants",
    rows: [
      ["Warrant No.",        "Warrant ID"],
      ["Holder",             "Stakeholder"],
      ["Warrant Class",      "Warrant Type"],
      ["Shares Covered",     "Number of Shares"],
      ["Exercise Price",     "Strike Price"],
      ["Expiry Date",        "Expiration Date"],
    ],
  },
]

function ReferenceDrawer({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-40 flex justify-end">
      <div className="absolute inset-0 bg-black/20" onClick={onClose} />
      <div
        className="relative flex flex-col h-full w-full sm:w-[480px]"
        style={{ backgroundColor: "#fff", borderLeft: `1px solid ${C.border}`, boxShadow: "0 8px 16px rgba(0,0,0,.12)" }}
      >
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 flex-none" style={{ borderBottom: `1px solid ${C.border}` }}>
          <div>
            <div style={{ fontFamily: F_HEAD, fontSize: 16, fontWeight: 600, color: C.text }}>Field Name Reference</div>
            <div className="text-[12px] mt-0.5" style={{ color: C.muted, fontFamily: F_BODY }}>Carta column names → Qapita equivalents</div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg transition-colors"
            style={{ color: C.muted }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = C.tint1)}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
          >
            <X size={16} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          <div className="sticky top-0 z-10 grid grid-cols-2" style={{ borderBottom: `2px solid ${C.border}`, backgroundColor: "#fff" }}>
            {["Carta", "Qapita"].map((col, i) => (
              <div
                key={col}
                className="px-4 sm:px-6 py-3 text-[12px] font-bold uppercase tracking-widest"
                style={{
                  fontFamily: F_BODY,
                  color: "#fff",
                  backgroundColor: i === 0 ? "#2d6a4f" : C.brand,
                  letterSpacing: "0.08em",
                  borderRight: i === 0 ? `1px solid ${C.border}` : undefined,
                }}
              >
                {col}
              </div>
            ))}
          </div>

          {FIELD_MAP.map((section) => (
            <div key={section.section}>
              <div
                className="px-4 sm:px-6 py-2 text-[11px] font-bold uppercase tracking-widest"
                style={{ backgroundColor: C.tint1, color: C.muted, fontFamily: F_BODY, letterSpacing: "0.08em", borderBottom: `1px solid ${C.border}` }}
              >
                {section.section}
              </div>
              {section.rows.map(([carta, qapita], i) => (
                <div
                  key={i}
                  className="grid grid-cols-2 transition-colors"
                  style={{ borderBottom: `1px solid ${C.border}` }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = C.tint1)}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#fff")}
                >
                  <div className="px-4 sm:px-6 py-2.5 text-[13px]" style={{ color: C.text, fontFamily: F_BODY, borderRight: `1px solid ${C.border}` }}>
                    {carta}
                  </div>
                  <div className="px-4 sm:px-6 py-2.5 text-[13px]" style={{ color: C.brand, fontFamily: F_BODY, fontWeight: 500 }}>
                    {qapita}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── Spreadsheet Grid ─────────────────────────────────────────────────────────
type ColDef = { label: string; required: boolean; type: "text" | "dropdown"; options?: string[] }
type GridData = string[][]

function makeEmptyRows(cols: number, count: number): GridData {
  return Array.from({ length: count }, () => Array(cols).fill(""))
}

const SC_COLS: ColDef[] = [
  { label: "Share Class",        required: true,  type: "text"     },
  { label: "Code",               required: true,  type: "text"     },
  { label: "Class Type",         required: true,  type: "dropdown", options: ["Common", "Preferred"] },
  { label: "Currency",           required: true,  type: "dropdown", options: ["USD", "SGD", "EUR", "GBP"] },
  { label: "First Closing Date", required: false, type: "text"     },
  { label: "Price Per Share",    required: true,  type: "text"     },
]
const SC_WIDTHS = [200, 90, 130, 110, 160, 150]
const SC_INITIAL: GridData = [
  ["Common (CS)", "CS", "Common", "USD", "2018-01-15", "0.0001"],
  ["Series Seed Preferred (SS)", "SS", "Preferred", "USD", "2019-06-01", "1.20"],
  ["Series A Preferred (SA)", "SA", "Preferred", "USD", "2021-03-15", "3.50"],
  ...makeEmptyRows(6, 11),
]

const SH_COLS: ColDef[] = [
  { label: "Type",        required: true,  type: "dropdown", options: ["Individual", "Institutional"] },
  { label: "Legal Name",  required: true,  type: "text"     },
  { label: "First Name",  required: true,  type: "text"     },
  { label: "Last Name",   required: true,  type: "text"     },
  { label: "Email",       required: false, type: "text"     },
  { label: "Is Employee", required: true,  type: "dropdown", options: ["Yes", "No"] },
]
const SH_WIDTHS = [130, 180, 120, 120, 200, 110]
const SH_INITIAL: GridData = [
  ["Individual",    "Alice Chen",        "Alice",  "Chen",   "alice@acmecorp.com",  "Yes"],
  ["Individual",    "Bob Singh",         "Bob",    "Singh",  "bob@acmecorp.com",    "Yes"],
  ["Individual",    "Carol Wu",          "Carol",  "Wu",     "carol@acmecorp.com",  "No" ],
  ["Institutional", "Acme Ventures LLC", "—",      "—",      "ventures@acmevc.com", "No" ],
  ["Individual",    "David Kim",         "David",  "Kim",    "",                    "Yes"],
  ["Individual",    "Frank Torres",      "Frank",  "Torres", "frank@acmecorp.com",  "Yes"],
  ["Individual",    "Grace Park",        "Grace",  "Park",   "grace@acmecorp.com",  "Yes"],
  ["Individual",    "Henry Liu",         "Henry",  "Liu",    "henry@acmecorp.com",  "Yes"],
  ["Institutional", "Blue Rock Capital", "—",      "—",      "ir@bluerock.com",     "No" ],
  ["Institutional", "Seed Fund I LP",    "—",      "—",      "admin@seedfund1.com", "No" ],
  ...makeEmptyRows(6, 4),
]

const CERT_COLS: ColDef[] = [
  { label: "Cert ID",       required: true,  type: "text"     },
  { label: "Stakeholder",   required: true,  type: "text"     },
  { label: "Share Class",   required: true,  type: "dropdown", options: ["CS", "SS", "SA"] },
  { label: "Shares Issued", required: true,  type: "text"     },
  { label: "Issue Date",    required: true,  type: "text"     },
]
const CERT_WIDTHS = [90, 200, 120, 140, 140]
const CERT_INITIAL: GridData = [
  ["CS-001", "Alice Chen",        "CS", "5,000,000", "2018-03-01"],
  ["CS-002", "Bob Singh",         "CS", "3,000,000", "2018-03-01"],
  ["CS-003", "Carol Wu",          "CS", "1,500,000", "2018-06-15"],
  ["CS-004", "Acme Ventures LLC", "CS", "2,000,000", "2019-09-01"],
  ["CS-005", "David Kim",         "CS", "500,000",   "2020-01-10"],
  ["SS-001", "Acme Ventures LLC", "SS", "833,333",   "2019-06-15"],
  ["SS-002", "Blue Rock Capital", "SS", "416,666",   "2019-06-15"],
  ["SS-003", "Seed Fund I LP",    "SS", "250,000",   "2019-07-01"],
  ["SS-004", "Carol Wu",          "SS", "100,000",   "2019-09-10"],
  ["SS-005", "Frank Torres",      "SS", "50,000",    "2020-02-28"],
  ...makeEmptyRows(5, 4),
]

const CONV_CLASS_COLS: ColDef[] = [
  { label: "Instrument Type",    required: true,  type: "dropdown", options: ["Convertible Note", "SAFE", "KISS"] },
  { label: "Instrument Name",    required: true,  type: "text"     },
  { label: "Prefix",             required: true,  type: "text"     },
  { label: "Target Share Class", required: false, type: "dropdown", options: ["CS", "SS", "SA"] },
]
const CONV_CLASS_WIDTHS = [150, 200, 100, 160]
const CONV_CLASS_INITIAL: GridData = [
  ["Convertible Note", "2020 CN Bridge",    "CN-2020", "SA"],
  ["SAFE",             "Y-Combinator SAFE", "SAFE-1",  "SS"],
  ...makeEmptyRows(4, 12),
]

const CONV_CERT_COLS: ColDef[] = [
  { label: "Convertible ID",    required: true,  type: "text" },
  { label: "Stakeholder",       required: true,  type: "text" },
  { label: "Investment Amount", required: true,  type: "text" },
  { label: "Issue Date",        required: true,  type: "text" },
  { label: "Annual Interest",   required: false, type: "text" },
  { label: "Maturity Date",     required: false, type: "text" },
  { label: "Discount Rate (%)", required: false, type: "text" },
  { label: "Valuation Cap",     required: false, type: "text" },
]
const CONV_CERT_WIDTHS = [120, 180, 150, 120, 120, 120, 130, 150]
const CONV_CERT_INITIAL: GridData = [
  ["CN-2020-01", "Acme Ventures LLC", "500,000", "2020-05-01", "5.0%", "2022-05-01", "20%", "5,000,000"],
  ["CN-2020-02", "David Kim",         "100,000", "2020-06-15", "5.0%", "2022-06-15", "20%", "5,000,000"],
  ["SAFE-1-01",  "Blue Rock Capital", "250,000", "2021-01-10", "",     "",           "15%", "10,000,000"],
  ...makeEmptyRows(8, 11),
]

const GRANTS_COLS: ColDef[] = [
  { label: "ID",                    required: true,  type: "text" },
  { label: "Stakeholder",           required: true,  type: "text" },
  { label: "Stakeholder ID",        required: false, type: "text" },
  { label: "Stakeholder Unique ID", required: false, type: "text" },
  { label: "Employee ID",           required: false, type: "text" },
  { label: "Email ID",              required: false, type: "text" },
  { label: "Award Plan",            required: true,  type: "text" },
]
const GRANTS_WIDTHS = [100, 180, 140, 180, 120, 200, 150]
const GRANTS_INITIAL: GridData = [
  ["ES-01", "Alice Chen",   "SH-01", "UID-101", "EMP-001", "alice@acmecorp.com", "2018 Equity Plan"],
  ["ES-02", "Bob Singh",    "SH-02", "UID-102", "EMP-002", "bob@acmecorp.com",   "2018 Equity Plan"],
  ["ES-03", "David Kim",    "SH-05", "UID-105", "EMP-005", "",                   "2018 Equity Plan"],
  ["ES-04", "Frank Torres", "SH-06", "UID-106", "EMP-006", "frank@acmecorp.com", "2020 Equity Plan"],
  ...makeEmptyRows(7, 10),
]

const EXERCISE_COLS: ColDef[] = [
  { label: "Exercise ID",      required: true, type: "text" },
  { label: "Grant ID",         required: true, type: "text" },
  { label: "Stakeholder",      required: true, type: "text" },
  { label: "Exercise Date",    required: true, type: "text" },
  { label: "Number of Shares", required: true, type: "text" },
  { label: "Exercise Price",   required: true, type: "text" },
]
const EXERCISE_WIDTHS = [120, 120, 180, 140, 150, 140]
const EXERCISE_INITIAL: GridData = [
  ["EX-01", "ES-01", "Alice Chen", "2021-05-15", "10,000", "1.50"],
  ["EX-02", "ES-02", "Bob Singh",  "2022-08-20", "5,000",  "1.50"],
  ...makeEmptyRows(6, 10),
]

const WARRANT_CLASS_COLS: ColDef[] = [
  { label: "Warrant Type",       required: true, type: "text" },
  { label: "Prefix",             required: true, type: "text" },
  { label: "Target Share Class", required: true, type: "dropdown", options: ["CS", "SS", "SA"] },
]
const WARRANT_CLASS_WIDTHS = [200, 120, 180]
const WARRANT_CLASS_INITIAL: GridData = [
  ["Series A Warrant", "WA-SA", "SA"],
  ["Common Warrant",   "WA-CS", "CS"],
  ...makeEmptyRows(3, 10),
]

const WARRANT_CERT_COLS: ColDef[] = [
  { label: "Warrant ID",       required: true,  type: "text" },
  { label: "Stakeholder",      required: true,  type: "text" },
  { label: "Warrant Type",     required: true,  type: "dropdown", options: ["Series A Warrant", "Common Warrant"] },
  { label: "Number of Shares", required: true,  type: "text" },
  { label: "Issue Date",       required: true,  type: "text" },
  { label: "Expiration Date",  required: false, type: "text" },
  { label: "Strike Price",     required: true,  type: "text" },
]
const WARRANT_CERT_WIDTHS = [120, 180, 180, 150, 140, 140, 140]
const WARRANT_CERT_INITIAL: GridData = [
  ["WA-SA-01", "Acme Ventures LLC", "Series A Warrant", "50,000", "2021-04-01", "2031-04-01", "3.50"],
  ...makeEmptyRows(7, 10),
]

function SpreadsheetGrid({
  colDefs,
  colWidths,
  data,
  onChange,
}: {
  colDefs: ColDef[]
  colWidths: number[]
  data: GridData
  onChange: (d: GridData) => void
}) {
  const [selected, setSelected] = useState<[number, number] | null>(null)
  const [editing, setEditing]   = useState<[number, number] | null>(null)

  function commitEdit(r: number, c: number, value: string) {
    onChange(data.map((row, ri) => row.map((cell, ci) => ri === r && ci === c ? value : cell)))
    setEditing(null)
  }
  function handleKeyDown(e: React.KeyboardEvent, r: number, c: number) {
    if (e.key === "Enter" || e.key === "Tab") {
      e.preventDefault()
      commitEdit(r, c, (e.currentTarget as HTMLInputElement).value)
      setSelected(e.key === "Tab" ? [r, Math.min(c + 1, colDefs.length - 1)] : [Math.min(r + 1, data.length - 1), c])
    } else if (e.key === "Escape") { setEditing(null) }
  }

  const BORDER  = "1px solid #e0e0e0"
  const ROW_H   = 32
  const NUM_W   = 40
  const HEAD_BG = C.tint3
  const HEAD_CLR= C.brand

  return (
    <div style={{ border: BORDER, borderRadius: 8, overflow: "hidden", fontFamily: F_BODY }}>
      <div className="overflow-auto" style={{ maxHeight: "min(420px, 60vh)" }}>
        <table style={{ borderCollapse: "collapse", tableLayout: "fixed", width: "100%", minWidth: colWidths.reduce((a, b) => a + b, NUM_W) }}>
          <colgroup>
            <col style={{ width: NUM_W }} />
            {colWidths.map((w, i) => <col key={i} style={{ width: w }} />)}
          </colgroup>
          <thead>
            <tr style={{ height: 36, position: "sticky", top: 0, zIndex: 3 }}>
              <th style={{ border: BORDER, borderBottom: `2px solid ${C.brand}`, backgroundColor: HEAD_BG, position: "sticky", left: 0, zIndex: 4, width: NUM_W }} />
              {colDefs.map((col, ci) => (
                <th key={ci} className="text-left px-3" style={{ border: BORDER, borderBottom: `2px solid ${C.brand}`, fontFamily: F_BODY, fontSize: 13, fontWeight: 700, color: HEAD_CLR, backgroundColor: HEAD_BG, whiteSpace: "nowrap" }}>
                  {col.required && <span style={{ color: C.danger, marginRight: 2 }}>*</span>}
                  {col.label}
                  {col.type === "dropdown" && <span style={{ marginLeft: 6, color: C.brandDis, fontSize: 10 }}>▼</span>}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, ri) => {
              const isRowSel = selected ? selected[0] === ri : false
              const hasData  = row.some(v => v !== "")
              return (
                <tr key={ri} style={{ height: ROW_H, backgroundColor: isRowSel ? "#f6f2fc" : "#fff" }}
                  onMouseEnter={(e) => { if (!isRowSel) e.currentTarget.style.backgroundColor = "#fafafa" }}
                  onMouseLeave={(e) => { if (!isRowSel) e.currentTarget.style.backgroundColor = "#fff" }}
                >
                  <td style={{ border: BORDER, textAlign: "center", fontSize: 12, color: isRowSel ? C.brand : "#999", backgroundColor: isRowSel ? C.tint2 : "#f9f9f9", userSelect: "none", fontFamily: F_BODY, fontWeight: isRowSel ? 700 : 400, position: "sticky", left: 0, zIndex: 1 }}>
                    {ri + 1}
                  </td>
                  {row.map((cell, ci) => {
                    const isSel  = selected ? selected[0] === ri && selected[1] === ci : false
                    const isEdit = editing  ? editing[0]  === ri && editing[1]  === ci : false
                    const col    = colDefs[ci]
                    const isEmpty = !cell

                    return (
                      <td key={ci}
                        onClick={() => { setSelected([ri, ci]); if (col.type === "text") setEditing(null) }}
                        onDoubleClick={() => col.type === "text" && (setSelected([ri, ci]), setEditing([ri, ci]))}
                        style={{ border: isSel ? `2px solid ${C.brand}` : BORDER, cursor: col.type === "dropdown" ? "default" : "cell", backgroundColor: isSel ? "#f6f2fc" : "#fff", padding: 0, position: "relative" }}
                      >
                        {col.type === "dropdown" ? (
                          <select value={cell} onChange={(e) => commitEdit(ri, ci, e.target.value)}
                            style={{ width: "100%", height: ROW_H, border: "none", outline: "none", padding: "0 10px", fontSize: 13, fontFamily: F_BODY, cursor: "pointer", backgroundColor: "transparent", color: isEmpty ? "#ccc" : "#1a1a1a" }}
                          >
                            {isEmpty && <option value="">—</option>}
                            {col.options?.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                          </select>
                        ) : isEdit ? (
                          <input autoFocus defaultValue={cell}
                            onBlur={(e) => commitEdit(ri, ci, e.target.value)}
                            onKeyDown={(e) => handleKeyDown(e, ri, ci)}
                            style={{ width: "100%", height: "100%", border: "none", outline: "none", padding: "0 10px", fontSize: 13, fontFamily: F_BODY, backgroundColor: "transparent" }}
                          />
                        ) : (
                          <div className="flex items-center" style={{ padding: "0 10px", height: ROW_H }}>
                            <span style={{ fontSize: 13, color: hasData && cell ? "#1a1a1a" : "#ccc", fontFamily: F_BODY }}>{cell || ""}</span>
                          </div>
                        )}
                      </td>
                    )
                  })}
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      <div style={{ borderTop: BORDER, padding: "6px 12px", fontSize: 12, color: "#888", fontFamily: F_BODY, backgroundColor: "#fafafa" }}>
        <span style={{ color: C.danger }}>*</span> required
      </div>
    </div>
  )
}

// ─── Upload screen ────────────────────────────────────────────────────────────
function UploadScreen({ onNext }: { onNext: () => void }) {
  const [filesDropped, setFilesDropped] = useState(false)
  const [showError, setShowError] = useState(false)
  const [dragOver, setDragOver] = useState(false)

  function handleDrop(e: React.DragEvent) {
    e.preventDefault()
    setDragOver(false)
    const files = Array.from(e.dataTransfer.files)
    if (files.some((f) => !f.name.match(/\.(xlsx|xls)$/i))) { setShowError(true); return }
    setShowError(false)
    setFilesDropped(true)
  }

  return (
    <div className="flex flex-col items-center justify-center flex-1 overflow-auto px-4 py-8" style={{ backgroundColor: C.canvas }}>
      <div className="w-full max-w-[536px]">
        {/* Header */}
        <div className="flex flex-col items-center gap-1 mb-10">
          <div className="bg-[#633ea5] flex items-center justify-center rounded-[14px] size-[48px] mb-2">
            <p className="font-bold text-[20px] text-white" style={{ fontFamily: F_HEAD }}>Q</p>
          </div>
          <p className="font-semibold text-[22px] sm:text-[24px] text-[#0b0b0b] text-center" style={{ fontFamily: F_HEAD }}>
            Migration Assistant
          </p>
          <div className="text-[#555] text-[14px] text-center" style={{ fontFamily: F_BODY }}>
            <p className="mb-0">Carta → Qapita</p>
            <p>Upload your Carta Captable Summary and Vesting Details to begin</p>
          </div>
        </div>

        {/* Dropzone */}
        <div
          className="bg-white rounded-[8px] w-full cursor-pointer transition-colors relative"
          style={{ backgroundColor: dragOver ? "#f6f2fc" : "#fff" }}
          onDrop={handleDrop}
          onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
          onDragLeave={() => setDragOver(false)}
          onClick={() => setFilesDropped(true)}
        >
          <div className="absolute inset-0 pointer-events-none rounded-[8px]" style={{ border: `2px dashed ${dragOver ? C.brand : "#d4c8ed"}` }} />
          <div className="flex flex-col items-center justify-center p-10 sm:p-[50px]">
            <div className="bg-[#efe7f9] flex items-center justify-center rounded-[14px] size-[48px] mb-4">
              <Upload size={22} style={{ color: C.brand }} />
            </div>
            <p className="text-[#0b0b0b] text-[15px] font-semibold text-center mb-1" style={{ fontFamily: F_BODY }}>
              Drop your files here
            </p>
            <p className="text-[#aaa] text-[12px] text-center" style={{ fontFamily: F_BODY }}>
              or <span className="text-[#633ea5] underline cursor-pointer">browse to upload</span>
            </p>
            <p className="text-[#aaa] text-[12px]" style={{ fontFamily: F_BODY }}>.xlsx and .xls only</p>
          </div>
        </div>

        {showError && (
          <div className="flex items-center gap-2 px-4 py-3 mt-3 w-full" style={{ backgroundColor: C.dangerFg, border: `1px solid ${C.dangerBd}`, borderRadius: 8 }}>
            <AlertCircle size={15} style={{ color: C.danger }} />
            <span className="text-[13px] font-medium" style={{ color: C.danger, fontFamily: F_BODY }}>Only .xlsx and .xls accepted.</span>
            <button onClick={(e) => { e.stopPropagation(); setShowError(false) }} className="ml-auto" style={{ color: C.danger }}>
              <X size={14} />
            </button>
          </div>
        )}

        {filesDropped && (
          <div className="mt-4 space-y-2">
            <div className="text-[11px] font-bold uppercase tracking-widest mb-1" style={{ color: C.muted, fontFamily: F_BODY, letterSpacing: "0.08em" }}>
              Detected Files
            </div>
            {[
              { label: "Carta Cap Table Export", file: "Carta_CapTable_Export.xlsx" },
              { label: "Vesting Details",         file: "Vesting_Details.xlsx" },
            ].map((f) => (
              <div key={f.file} className="flex items-center gap-3 px-4 py-3" style={{ backgroundColor: "#fff", border: `1px solid ${C.border}`, borderRadius: 8 }}>
                <CheckCircle2 size={16} style={{ color: C.success, flexShrink: 0 }} />
                <FileSpreadsheet size={15} style={{ color: "#aaa", flexShrink: 0 }} />
                <div className="flex-1 min-w-0">
                  <div className="text-[13px] font-medium" style={{ color: C.text, fontFamily: F_BODY }}>{f.label}</div>
                  <div className="text-[12px] truncate" style={{ color: C.muted, fontFamily: F_BODY }}>{f.file}</div>
                </div>
                <button style={{ color: "#ccc" }}><X size={14} /></button>
              </div>
            ))}
          </div>
        )}

        <div className="flex justify-center mt-6">
          <button
            onClick={filesDropped ? onNext : undefined}
            disabled={!filesDropped}
            className="rounded-[8px] transition-colors"
            style={{ backgroundColor: filesDropped ? C.brand : "#e2d5f4", border: "none", padding: "10px 24px" }}
            onMouseEnter={(e) => { if (filesDropped) e.currentTarget.style.backgroundColor = C.brandHov }}
            onMouseLeave={(e) => { if (filesDropped) e.currentTarget.style.backgroundColor = C.brand }}
          >
            <span className="text-[14px]" style={{ fontFamily: F_BODY, fontWeight: 500, color: filesDropped ? "#fff" : "#9f8fc2" }}>
              Start Extraction
            </span>
          </button>
        </div>
      </div>
    </div>
  )
}

// ─── Pre-flight screen ────────────────────────────────────────────────────────
function PreflightScreen({ onNext }: { onNext: () => void }) {
  const sheets = [
    { name: "Summary Cap Table",     detected: "Cap Table Summary",         conf: "High"   as const, rows: 12 },
    { name: "CS Certificate Ledger", detected: "Share Certificate Ledger",  conf: "High"   as const, rows: 47 },
    { name: "SS Certificate Ledger", detected: "Share Certificate Ledger",  conf: "High"   as const, rows: 8  },
    { name: "Equity Incentive Plan", detected: "Option Grant Ledger",       conf: "High"   as const, rows: 35 },
    { name: "Convertible Ledger",    detected: "Convertible Note Ledger",   conf: "Medium" as const, rows: 15 },
    { name: "Sheet5",                detected: "Unmapped",                  conf: "Low"    as const, rows: 3  },
  ]
  const confTone = (c: "High" | "Medium" | "Low") =>
    c === "High" ? "success" as const : c === "Medium" ? "warn" as const : "danger" as const

  return (
    <div className="flex-1 overflow-auto" style={{ backgroundColor: C.canvas }}>
      <div className="max-w-[860px] mx-auto px-4 sm:px-8 py-8 sm:py-12">
        <div className="flex items-center gap-4 mb-2">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-none" style={{ backgroundColor: C.brand }}>
            <span style={{ fontFamily: F_HEAD, fontSize: 16, fontWeight: 700, color: "#fff" }}>Q</span>
          </div>
          <div>
            <h1 style={{ fontFamily: F_HEAD, fontSize: 20, fontWeight: 600, color: C.text }}>Summary</h1>
            <p className="text-[13px]" style={{ color: C.muted, fontFamily: F_BODY }}>
              Review detected sheets before starting the migration. Unmapped sheets will be skipped.
            </p>
          </div>
        </div>

        <div className="mt-8 space-y-5">
          <Banner tone="info">
            Vesting Details file detected. Reconciliation data will be available at Step 15.
          </Banner>

          {/* Step category summary */}
          <DataTable headers={["Category", "Detected", "Breakdown"]}>
            {[
              {
                category: "Share Classes",
                total: 3,
                breakdown: [{ label: "Common", count: 1 }, { label: "Preferred", count: 2 }],
              },
              {
                category: "Stakeholders",
                total: 48,
                breakdown: [{ label: "Individual", count: 36 }, { label: "Institutional", count: 12 }],
              },
              {
                category: "Share Certificates",
                total: 55,
                breakdown: [{ label: "Common (CS)", count: 32 }, { label: "Seed (SS)", count: 23 }],
              },
              {
                category: "Convertible Instruments",
                total: 18,
                breakdown: [{ label: "Convertible Note", count: 11 }, { label: "SAFE", count: 7 }],
              },
              {
                category: "Option Grants",
                total: 35,
                breakdown: [{ label: "Active", count: 28 }, { label: "Exercised / Lapsed", count: 7 }],
              },
              {
                category: "Warrant Issuances",
                total: 6,
                breakdown: [{ label: "Series A Warrant", count: 4 }, { label: "Common Warrant", count: 2 }],
              },
            ].map((row, i) => (
              <tr key={i} className="transition-colors" style={{ borderTop: `1px solid ${C.border}` }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = C.tint1)}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#fff")}
              >
                <td className="px-3 sm:px-4 py-3 font-medium" style={{ color: C.text, fontFamily: F_BODY, fontSize: 13 }}>
                  {row.category}
                </td>
                <td className="px-3 sm:px-4 py-3" style={{ fontFamily: F_BODY, fontSize: 13, color: C.muted, fontWeight: 600 }}>
                  {row.total}
                </td>
                <td className="px-3 sm:px-4 py-3">
                  <div className="flex flex-wrap gap-x-3 gap-y-1">
                    {row.breakdown.map((b, j) => (
                      <span key={j} className="text-[12px]" style={{ fontFamily: F_BODY, color: C.muted }}>
                        <span style={{ color: C.text, fontWeight: 500 }}>{b.count}</span> {b.label}
                        {j < row.breakdown.length - 1 && <span className="ml-3" style={{ color: "#ddd" }}>·</span>}
                      </span>
                    ))}
                  </div>
                </td>
              </tr>
            ))}
          </DataTable>

          <DataTable
            headers={["Sheet", "Detected As", "Confidence", "Rows"]}
            caption="5 of 6 sheets classified. 1 will be skipped."
          >
            {sheets.map((s, i) => (
              <tr key={i} style={{ borderTop: `1px solid ${C.border}`, opacity: s.conf === "Low" ? 0.55 : 1 }}>
                <td className="px-3 sm:px-4 py-3 font-medium" style={{ color: C.text, fontFamily: F_BODY }}>{s.name}</td>
                <td className="px-3 sm:px-4 py-3 hidden sm:table-cell" style={{ color: C.muted, fontFamily: F_BODY }}>
                  {s.conf === "Low" ? <span className="italic" style={{ color: "#bbb" }}>— Unmapped</span> : s.detected}
                </td>
                <td className="px-3 sm:px-4 py-3">
                  <StatusPill label={s.conf} tone={confTone(s.conf)} />
                </td>
                <td className="px-3 sm:px-4 py-3" style={{ fontFamily: F_BODY, fontSize: 12, color: C.muted }}>{s.rows}</td>
              </tr>
            ))}
          </DataTable>

          <div className="pt-2 flex justify-center">
            <PrimaryBtn onClick={onNext}>Begin Migration</PrimaryBtn>
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── Spreadsheet step shell ───────────────────────────────────────────────────
function SpreadsheetStep({
  title,
  stepLabel,
  onOpenDrawer,
  onOpenNav,
  description,
  banner,
  colDefs,
  colWidths,
  initialData,
  criticals = [],
  warnings  = [],
  onNext,
  showModal,
}: {
  title: string
  stepLabel: string
  onOpenDrawer: () => void
  onOpenNav: () => void
  description?: string
  banner?: React.ReactNode
  colDefs: ColDef[]
  colWidths: number[]
  initialData: GridData
  criticals?: ValidationIssue[]
  warnings?: ValidationIssue[]
  onNext: () => void
  showModal?: boolean
}) {
  const [gridData, setGridData] = useState<GridData>(initialData)
  const [modalOpen, setModalOpen] = useState(false)

  const handleApprove = () => {
    if (showModal && criticals.length > 0) { setModalOpen(true) } else { onNext() }
  }

  return (
    <div className="flex flex-col h-full">
      <ContentHeader title={title} stepLabel={stepLabel} onOpenDrawer={onOpenDrawer} onOpenNav={onOpenNav} />
      <div className="flex flex-1 overflow-hidden">
        <div className="flex-1 overflow-auto px-4 sm:px-8 py-4 sm:py-6">
          {banner && <div className="mb-5">{banner}</div>}
          {description && (
            <p className="text-[14px] leading-relaxed mb-5 max-w-[600px]" style={{ color: C.muted, fontFamily: F_BODY }}>
              {description}
            </p>
          )}
          <SpreadsheetGrid colDefs={colDefs} colWidths={colWidths} data={gridData} onChange={setGridData} />
          <MobileValidation criticals={criticals} warnings={warnings} />
          <div className="flex flex-wrap items-center gap-3 mt-5">
            <SecondaryBtn onClick={() => setGridData(initialData)}>Reset to Generated</SecondaryBtn>
            <PrimaryBtn onClick={handleApprove}>Approve &amp; Download</PrimaryBtn>
          </div>
        </div>
        <ValidationPanel criticals={criticals} warnings={warnings} />
      </div>
      {modalOpen && (
        <OverrideModal
          errors={criticals.map((c) => c.text)}
          onClose={() => setModalOpen(false)}
          onDownload={() => { setModalOpen(false); onNext() }}
        />
      )}
    </div>
  )
}

// ─── Step screens ─────────────────────────────────────────────────────────────
function Step1Screen({ onNext, onOpenDrawer, onOpenNav }: { onNext: () => void; onOpenDrawer: () => void; onOpenNav: () => void }) {
  return <SpreadsheetStep title="Share Classes" stepLabel="Step 1" onOpenDrawer={onOpenDrawer} onOpenNav={onOpenNav} description="Review the generated template below and edit any incorrect values before approving and downloading." colDefs={SC_COLS} colWidths={SC_WIDTHS} initialData={SC_INITIAL} onNext={onNext} />
}

function Step2Screen({ onNext, onOpenDrawer, onOpenNav }: { onNext: () => void; onOpenDrawer: () => void; onOpenNav: () => void }) {
  const criticals = [
    { id: "row5", text: "Row 5 · Email — stakeholder not found in Qapita" },
    { id: "row8", text: "Row 8 · Legal Name — duplicate UUID, merge required" },
  ]
  const warnings = [{ id: "row3", text: "Row 3 · Email — missing (optional)" }]
  return <SpreadsheetStep title="Stakeholders" stepLabel="Step 2" onOpenDrawer={onOpenDrawer} onOpenNav={onOpenNav} description="Review the generated template below and edit any incorrect values before approving and downloading." colDefs={SH_COLS} colWidths={SH_WIDTHS} initialData={SH_INITIAL} criticals={criticals} warnings={warnings} onNext={onNext} showModal />
}

function Step3Screen({ onNext, onOpenDrawer, onOpenNav }: { onNext: () => void; onOpenDrawer: () => void; onOpenNav: () => void }) {
  const criticals = [{ id: "row2", text: "Row 2 · Shares Issued — looks like Shares Outstanding; use Shares Issued to avoid double-deducting." }]
  return <SpreadsheetStep title="Share Certificates" stepLabel="Step 3" onOpenDrawer={onOpenDrawer} onOpenNav={onOpenNav} banner={<Banner tone="warn"><span className="font-semibold">Prepare only</span> — this file is uploaded later at the Combined Upload step. Assign a Treatment to each certificate before approving.</Banner>} colDefs={CERT_COLS} colWidths={CERT_WIDTHS} initialData={CERT_INITIAL} criticals={criticals} onNext={onNext} />
}

function Step4Screen({ onNext, onOpenDrawer, onOpenNav }: { onNext: () => void; onOpenDrawer: () => void; onOpenNav: () => void }) {
  return <SpreadsheetStep title="Convertible Classes" stepLabel="Step 4" onOpenDrawer={onOpenDrawer} onOpenNav={onOpenNav} description="Review the extracted convertible instrument templates and edit any incorrect values before approving and downloading." colDefs={CONV_CLASS_COLS} colWidths={CONV_CLASS_WIDTHS} initialData={CONV_CLASS_INITIAL} onNext={onNext} />
}

function Step5Screen({ onNext, onOpenDrawer, onOpenNav }: { onNext: () => void; onOpenDrawer: () => void; onOpenNav: () => void }) {
  const warnings = [{ id: "row3", text: "Row 3 · Annual Interest — missing for SAFE (typically 0 or N/A)" }]
  return <SpreadsheetStep title="Convertible Certificates" stepLabel="Step 5" onOpenDrawer={onOpenDrawer} onOpenNav={onOpenNav} description="Review the convertible grants and certificates. Ensure that stakeholders and values map correctly before approving." colDefs={CONV_CERT_COLS} colWidths={CONV_CERT_WIDTHS} initialData={CONV_CERT_INITIAL} warnings={warnings} onNext={onNext} />
}

function Step8Screen({ onNext, onOpenDrawer, onOpenNav }: { onNext: () => void; onOpenDrawer: () => void; onOpenNav: () => void }) {
  return <SpreadsheetStep title="Grants" stepLabel="Step 8" onOpenDrawer={onOpenDrawer} onOpenNav={onOpenNav} description="Review the generated template below and edit any incorrect values before approving and downloading." colDefs={GRANTS_COLS} colWidths={GRANTS_WIDTHS} initialData={GRANTS_INITIAL} onNext={onNext} />
}

function Step9Screen({ onNext, onOpenDrawer, onOpenNav }: { onNext: () => void; onOpenDrawer: () => void; onOpenNav: () => void }) {
  return <SpreadsheetStep title="Option Exercises" stepLabel="Step 9" onOpenDrawer={onOpenDrawer} onOpenNav={onOpenNav} description="Review the generated template below and edit any incorrect values before approving and downloading." colDefs={EXERCISE_COLS} colWidths={EXERCISE_WIDTHS} initialData={EXERCISE_INITIAL} onNext={onNext} />
}

function Step10Screen({ onNext, onOpenDrawer, onOpenNav }: { onNext: () => void; onOpenDrawer: () => void; onOpenNav: () => void }) {
  return <SpreadsheetStep title="Warrant Classes" stepLabel="Step 10" onOpenDrawer={onOpenDrawer} onOpenNav={onOpenNav} description="Review the generated template below and edit any incorrect values before approving and downloading." colDefs={WARRANT_CLASS_COLS} colWidths={WARRANT_CLASS_WIDTHS} initialData={WARRANT_CLASS_INITIAL} onNext={onNext} />
}

function Step12Screen({ onNext, onOpenDrawer, onOpenNav }: { onNext: () => void; onOpenDrawer: () => void; onOpenNav: () => void }) {
  return <SpreadsheetStep title="Warrant Issuances" stepLabel="Step 11" onOpenDrawer={onOpenDrawer} onOpenNav={onOpenNav} description="Review the generated template below and edit any incorrect values before approving and downloading." colDefs={WARRANT_CERT_COLS} colWidths={WARRANT_CERT_WIDTHS} initialData={WARRANT_CERT_INITIAL} onNext={onNext} />
}

// ─── Manual steps ─────────────────────────────────────────────────────────────
function Step11Screen({ onNext, onOpenDrawer, onOpenNav }: { onNext: () => void; onOpenDrawer: () => void; onOpenNav: () => void }) {
  const [checked, setChecked] = useState<Set<string>>(new Set())
  const [expanded, setExpanded] = useState<Set<string>>(new Set())

  const conversions = [
    { id: "CN-001", holder: "Acme Ventures LLC", toClass: "Common (CS)", date: "2020-03-15", verify: "CS-15" },
    { id: "CN-002", holder: "Blue Rock Capital",  toClass: "Common (CS)", date: "2020-03-15", verify: "CS-16" },
    { id: "CN-003", holder: "Seed Fund I LP",     toClass: "Common (CS)", date: "2020-03-20", verify: "CS-17" },
  ]

  function toggle(set: Set<string>, id: string, setter: React.Dispatch<React.SetStateAction<Set<string>>>) {
    setter((p) => { const n = new Set(p); n.has(id) ? n.delete(id) : n.add(id); return n })
  }

  const allChecked = conversions.every((c) => checked.has(c.id))

  return (
    <div className="flex flex-col h-full">
      <ContentHeader title="Conversions" stepLabel="Step 6" onOpenDrawer={onOpenDrawer} onOpenNav={onOpenNav} />
      <div className="flex-1 overflow-auto px-4 sm:px-8 py-4 sm:py-6">
        <div className="w-full">
          <Banner tone="warn">
            This step is manual — there is no bulk upload. Ensure all previous documents have been uploaded. Execute each conversion individually in Qapita, then check it off here to proceed.
          </Banner>
          <div className="space-y-3 mt-5">
            {conversions.map((conv) => {
              const isChecked  = checked.has(conv.id)
              const isExpanded = expanded.has(conv.id)
              return (
                <div key={conv.id} style={{ borderRadius: 8, border: `1px solid ${isChecked ? "#b7e4be" : C.border}`, backgroundColor: isChecked ? C.successFg : "#fff" }}>
                  <div className="flex items-start gap-3 px-4 py-4">
                    <button
                      onClick={() => toggle(checked, conv.id, setChecked)}
                      className="flex-none w-5 h-5 rounded flex items-center justify-center transition-all mt-0.5"
                      style={{ border: `2px solid ${isChecked ? C.success : "#d4c8ed"}`, backgroundColor: isChecked ? C.success : "#fff" }}
                    >
                      {isChecked && <Check size={11} color="#fff" strokeWidth={3} />}
                    </button>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-semibold text-[12px]" style={{ fontFamily: F_BODY, color: C.brand }}>{conv.id}</span>
                        <span className="text-[13px] font-medium" style={{ color: C.text, fontFamily: F_BODY }}>{conv.holder}</span>
                        <span style={{ color: C.muted }}>·</span>
                        <span className="text-[13px]" style={{ color: C.muted, fontFamily: F_BODY }}>Convert to {conv.toClass}</span>
                        <span className="hidden sm:inline" style={{ color: C.muted }}>·</span>
                        <span className="hidden sm:inline text-[12px]" style={{ fontFamily: F_BODY, color: C.muted }}>{conv.date}</span>
                        <span className="hidden sm:inline" style={{ color: C.muted }}>·</span>
                        <span className="hidden sm:inline text-[13px]" style={{ color: C.muted, fontFamily: F_BODY }}>
                          verify <span className="font-semibold" style={{ color: C.brand }}>{conv.verify}</span>
                        </span>
                      </div>
                      <button
                        onClick={() => toggle(expanded, conv.id, setExpanded)}
                        className="flex items-center gap-1 mt-2 text-[12px]"
                        style={{ color: C.muted, fontFamily: F_BODY }}
                      >
                        {isExpanded ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
                        Show steps in Qapita
                      </button>
                      {isExpanded && (
                        <div className="mt-3 px-3 py-2.5" style={{ backgroundColor: C.tint1, borderRadius: 8, border: `1px solid ${C.border}` }}>
                          <div className="text-[10px] font-bold uppercase tracking-widest mb-1.5" style={{ color: C.muted, fontFamily: F_BODY }}>Navigation path</div>
                          <div className="flex items-center gap-1.5 flex-wrap text-[12px]" style={{ fontFamily: F_BODY, color: C.muted }}>
                            {["Ownership","Transactions","Convertible Issuances",conv.id,"⋮ Menu","Convert Transaction"].map((step, j, arr) => (
                              <span key={j} className="flex items-center gap-1.5">
                                <span style={{ fontWeight: j === arr.length - 1 ? 600 : 400, color: j === arr.length - 1 ? C.brand : C.muted }}>{step}</span>
                                {j < arr.length - 1 && <ChevronRight size={11} style={{ color: "#ccc" }} />}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <PrimaryBtn onClick={onNext} disabled={!allChecked}>Mark All Complete &amp; Continue</PrimaryBtn>
            <GhostBtn onClick={onNext}>Skip — I&apos;ll do this later</GhostBtn>
          </div>
        </div>
      </div>
    </div>
  )
}

function Step13Screen({ onNext, onOpenDrawer, onOpenNav }: { onNext: () => void; onOpenDrawer: () => void; onOpenNav: () => void }) {
  const [checked, setChecked] = useState<Set<string>>(new Set())
  const [expanded, setExpanded] = useState<Set<string>>(new Set())

  const tasks = [
    { id: "PL-001", name: "Create '2015 Equity Incentive Plan'", details: "Authorize 2,500,000 shares under Common (CS)." },
    { id: "PL-002", name: "Create '2020 Stock Plan'",            details: "Authorize 1,000,000 shares under Common (CS)." },
    { id: "VS-001", name: "Standard 4-Year Vesting",             details: "1 year cliff, monthly thereafter." },
  ]

  function toggle(set: Set<string>, id: string, setter: React.Dispatch<React.SetStateAction<Set<string>>>) {
    setter((p) => { const n = new Set(p); n.has(id) ? n.delete(id) : n.add(id); return n })
  }

  const allChecked = tasks.every((c) => checked.has(c.id))

  return (
    <div className="flex flex-col h-full">
      <ContentHeader title="Pool, Plan, & Vesting Templates" stepLabel="Step 7" onOpenDrawer={onOpenDrawer} onOpenNav={onOpenNav} />
      <div className="flex-1 overflow-auto px-4 sm:px-8 py-4 sm:py-6">
        <div className="w-full">
          <Banner tone="warn">
            This step is manual — there is no bulk upload. Replicate the pool, plan, and vesting templates in Qapita, then check them off here to proceed.
          </Banner>
          <div className="space-y-3 mt-5">
            {tasks.map((task) => {
              const isChecked  = checked.has(task.id)
              const isExpanded = expanded.has(task.id)
              return (
                <div key={task.id} style={{ borderRadius: 8, border: `1px solid ${isChecked ? "#b7e4be" : C.border}`, backgroundColor: isChecked ? C.successFg : "#fff" }}>
                  <div className="flex items-start gap-3 px-4 py-4">
                    <button
                      onClick={() => toggle(checked, task.id, setChecked)}
                      className="flex-none w-5 h-5 rounded flex items-center justify-center transition-all mt-0.5"
                      style={{ border: `2px solid ${isChecked ? C.success : "#d4c8ed"}`, backgroundColor: isChecked ? C.success : "#fff" }}
                    >
                      {isChecked && <Check size={11} color="#fff" strokeWidth={3} />}
                    </button>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-semibold text-[12px]" style={{ fontFamily: F_BODY, color: C.brand }}>{task.id}</span>
                        <span className="text-[13px] font-medium" style={{ color: C.text, fontFamily: F_BODY }}>{task.name}</span>
                        <span style={{ color: C.muted }}>·</span>
                        <span className="text-[13px]" style={{ color: C.muted, fontFamily: F_BODY }}>{task.details}</span>
                      </div>
                      <button
                        onClick={() => toggle(expanded, task.id, setExpanded)}
                        className="flex items-center gap-1 mt-2 text-[12px]"
                        style={{ color: C.muted, fontFamily: F_BODY }}
                      >
                        {isExpanded ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
                        Show steps in Qapita
                      </button>
                      {isExpanded && (
                        <div className="mt-3 px-3 py-2.5" style={{ backgroundColor: C.tint1, borderRadius: 8, border: `1px solid ${C.border}` }}>
                          <div className="text-[10px] font-bold uppercase tracking-widest mb-1.5" style={{ color: C.muted, fontFamily: F_BODY }}>Navigation path</div>
                          <div className="flex items-center gap-1.5 flex-wrap text-[12px]" style={{ fontFamily: F_BODY, color: C.muted }}>
                            {(task.id.startsWith("PL") ? ["Equity","Plans & Pools","Create New Plan"] : ["Equity","Vesting Templates","Create New Template"]).map((step, j, arr) => (
                              <span key={j} className="flex items-center gap-1.5">
                                <span style={{ fontWeight: j === arr.length - 1 ? 600 : 400, color: j === arr.length - 1 ? C.brand : C.muted }}>{step}</span>
                                {j < arr.length - 1 && <ChevronRight size={11} style={{ color: "#ccc" }} />}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <PrimaryBtn onClick={onNext} disabled={!allChecked}>Mark All Complete &amp; Continue</PrimaryBtn>
            <GhostBtn onClick={onNext}>Skip — I&apos;ll do this later</GhostBtn>
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── Completion screen ────────────────────────────────────────────────────────
function CompletionScreen() {
  const steps = [
    { num: 1,  label: "Share Classes",                   file: "ShareClass_export.xlsx",         isFile: true  },
    { num: 2,  label: "Stakeholders",                    file: "Stakeholders_export.xlsx",       isFile: true  },
    { num: 3,  label: "Share Certificates",              file: "ShareCerts_export.xlsx",         isFile: true  },
    { num: 4,  label: "Convertible Classes",             file: "ConvertibleClasses_export.xlsx", isFile: true  },
    { num: 5,  label: "Convertible Certificates",        file: "Convertibles_export.xlsx",       isFile: true  },
    { num: 6,  label: "Conversions",                     file: "✅ Manual — completed",          isFile: false },
    { num: 7,  label: "Pool, Plan, & Vesting Templates", file: "✅ Manual — completed",          isFile: false },
    { num: 8,  label: "Grants",                          file: "Grants_export.xlsx",             isFile: true  },
    { num: 9,  label: "Option Exercises",                file: "OptionExercises_export.xlsx",    isFile: true  },
    { num: 10, label: "Warrant Classes",                 file: "WarrantClasses_export.xlsx",     isFile: true  },
    { num: 11, label: "Warrant Issuances",               file: "WarrantIssuances_export.xlsx",   isFile: true  },
  ]

  return (
    <div className="flex-1 overflow-auto" style={{ backgroundColor: C.canvas }}>
      <div className="max-w-[860px] mx-auto px-4 sm:px-8 py-8 sm:py-12">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-none" style={{ backgroundColor: C.successFg, border: `1px solid #b7e4be` }}>
            <CheckCircle2 size={22} style={{ color: C.success }} />
          </div>
          <div>
            <h1 style={{ fontFamily: F_HEAD, fontSize: 18, fontWeight: 600, color: C.text }}>
              Migration Complete — all steps processed
            </h1>
            <p className="text-[13px]" style={{ color: C.muted, fontFamily: F_BODY }}>
              Export dated 2024-06-22 · Upload output files to Qapita in order
            </p>
          </div>
        </div>

        <DataTable headers={["Step", "Description", "Output"]}>
          {steps.map((s, i) => (
            <tr key={i} className="transition-colors" style={{ borderTop: `1px solid ${C.border}` }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = C.tint1)}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#fff")}
            >
              <td className="px-3 sm:px-5 py-3 w-12" style={{ fontFamily: F_BODY, fontSize: 12, color: "#aaa" }}>{s.num}</td>
              <td className="px-3 sm:px-5 py-3" style={{ color: C.text, fontFamily: F_BODY, fontSize: 13 }}>{s.label}</td>
              <td className="px-3 sm:px-5 py-3">
                {s.isFile ? (
                  <button
                    className="inline-flex items-center gap-1.5 text-[12px] font-medium transition-colors"
                    style={{ color: C.brand, fontFamily: F_BODY }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = C.brandHov)}
                    onMouseLeave={(e) => (e.currentTarget.style.color = C.brand)}
                  >
                    <FileSpreadsheet size={13} />
                    <span className="hidden sm:inline">{s.file}</span>
                    <span className="sm:hidden">Download</span>
                  </button>
                ) : (
                  <span className="text-[12px]" style={{ color: C.muted, fontFamily: F_BODY }}>{s.file}</span>
                )}
              </td>
            </tr>
          ))}
        </DataTable>
      </div>
    </div>
  )
}

// ─── App root ─────────────────────────────────────────────────────────────────
export default function App() {
  const [screen, setScreen] = useState<ScreenId>("upload")
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [navOpen, setNavOpen] = useState(false)

  function advance() {
    const idx = SCREEN_ORDER.indexOf(screen)
    if (idx < SCREEN_ORDER.length - 1) setScreen(SCREEN_ORDER[idx + 1])
  }

  const isWizard = screen !== "upload" && screen !== "preflight" && screen !== "complete"
  const openDrawer = () => setDrawerOpen(true)
  const openNav    = () => setNavOpen(true)

  return (
    <div className="flex h-screen overflow-hidden" style={{ backgroundColor: C.canvas, fontFamily: F_BODY }}>
      {isWizard && <Sidebar screen={screen} mobileOpen={navOpen} onMobileClose={() => setNavOpen(false)} />}

      <main className="flex-1 flex flex-col overflow-hidden min-w-0">
        {screen === "upload"    && <UploadScreen    onNext={advance} />}
        {screen === "preflight" && <PreflightScreen onNext={advance} />}
        {screen === "step1"     && <Step1Screen     onNext={advance} onOpenDrawer={openDrawer} onOpenNav={openNav} />}
        {screen === "step2"     && <Step2Screen     onNext={advance} onOpenDrawer={openDrawer} onOpenNav={openNav} />}
        {screen === "step3"     && <Step3Screen     onNext={advance} onOpenDrawer={openDrawer} onOpenNav={openNav} />}
        {screen === "step4"     && <Step4Screen     onNext={advance} onOpenDrawer={openDrawer} onOpenNav={openNav} />}
        {screen === "step5"     && <Step5Screen     onNext={advance} onOpenDrawer={openDrawer} onOpenNav={openNav} />}
        {screen === "step11"    && <Step11Screen    onNext={advance} onOpenDrawer={openDrawer} onOpenNav={openNav} />}
        {screen === "step13"    && <Step13Screen    onNext={advance} onOpenDrawer={openDrawer} onOpenNav={openNav} />}
        {screen === "step8"     && <Step8Screen     onNext={advance} onOpenDrawer={openDrawer} onOpenNav={openNav} />}
        {screen === "step9"     && <Step9Screen     onNext={advance} onOpenDrawer={openDrawer} onOpenNav={openNav} />}
        {screen === "step10"    && <Step10Screen    onNext={advance} onOpenDrawer={openDrawer} onOpenNav={openNav} />}
        {screen === "step12"    && <Step12Screen    onNext={advance} onOpenDrawer={openDrawer} onOpenNav={openNav} />}
        {screen === "complete"  && <CompletionScreen />}
      </main>

      {drawerOpen && <ReferenceDrawer onClose={() => setDrawerOpen(false)} />}
    </div>
  )
}
