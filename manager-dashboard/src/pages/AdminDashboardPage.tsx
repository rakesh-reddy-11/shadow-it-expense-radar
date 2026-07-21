import React, { useState, useMemo } from 'react';
import { useShadowIT } from '@/context/ShadowITContext';
import { FlaggedVendor, RiskLevel } from '@/lib/shadowItEngine';
import {
  ShieldAlert,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  Search,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  Cpu,
  Layers,
  Users,
  Plus,
  Trash2,
  Sparkles,
  ArrowRight,
  Shield,
  Activity,
  Filter,
  Check,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const AdminDashboardPage: React.FC = () => {
  const {
    analysis,
    approvedVendors,
    addApprovedVendor,
    removeApprovedVendor,
    revokeVendor,
    telemetryLogs,
  } = useShadowIT();

  const [expandedVendor, setExpandedVendor] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [riskFilter, setRiskFilter] = useState<'all' | 'high' | 'medium' | 'low'>('all');
  const [flagFilter, setFlagFilter] = useState<string>('all');
  const [newVendorInput, setNewVendorInput] = useState('');
  const [showPolicyModal, setShowPolicyModal] = useState(false);
  const [activeTab, setActiveTab] = useState<'table' | 'telemetry' | 'policy'>('table');

  const filteredVendors = useMemo(() => {
    return analysis.flagged_vendors.filter((v) => {
      const matchesSearch =
        v.vendor_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        v.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        v.employees_using.some((emp) => emp.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesRisk = riskFilter === 'all' || v.risk_level === riskFilter;

      const matchesFlag =
        flagFilter === 'all' || v.flags.some((f) => f.toLowerCase().includes(flagFilter.toLowerCase()));

      return matchesSearch && matchesRisk && matchesFlag;
    });
  }, [analysis.flagged_vendors, searchQuery, riskFilter, flagFilter]);

  const toggleExpand = (vendorName: string) => {
    setExpandedVendor((prev) => (prev === vendorName ? null : vendorName));
  };

  const handleAddVendor = (e: React.FormEvent) => {
    e.preventDefault();
    if (newVendorInput.trim()) {
      addApprovedVendor(newVendorInput.trim());
      setNewVendorInput('');
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-800 font-sans selection:bg-rose-500 selection:text-white pb-20">
      {/* Executive Header */}
      <header className="border-b border-slate-200/80 bg-white/80 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-rose-600 to-rose-500 flex items-center justify-center shadow-md shadow-rose-500/10">
              <ShieldAlert className="h-5 w-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-slate-900 tracking-tight text-lg">Shadow IT & Expense Radar</span>
                <span className="px-2 py-0.5 rounded-full bg-rose-50 text-rose-600 text-xs font-semibold border border-rose-100">
                  Manager SaaS Dashboard
                </span>
              </div>
              <p className="text-xs text-slate-500">Continuous Endpoint & Expense Telemetry Analysis</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-slate-50 border border-slate-200 text-xs text-slate-700">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>48 Monitored Devices Active</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Dashboard Workspace */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 space-y-8">
        
        {/* HERO SUMMARY CARD */}
        <div className="relative rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm overflow-hidden">
          {/* Subtle Radial Glow */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-rose-500/5 rounded-full filter blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Main Headline Metric */}
            <div className="lg:col-span-7 space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-600 border border-rose-100 text-xs font-semibold">
                <AlertCircle className="h-3.5 w-3.5" />
                <span>Executive Security & Spend Warning</span>
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-500 tracking-wider uppercase">
                  Annualized Shadow IT Dollars at Risk
                </p>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="text-4xl sm:text-6xl font-black tracking-tight text-rose-600">
                    ${analysis.total_dollars_at_risk.toLocaleString()}
                  </span>
                  <span className="text-base font-semibold text-rose-500">/ year</span>
                </div>
              </div>

              <p className="text-sm text-slate-600 max-w-xl leading-relaxed">
                Detected across <strong className="text-slate-800">{analysis.total_flagged_vendors_count} unapproved software vendors</strong> using personal credit cards, expensed receipts, and background endpoint process telemetry.
              </p>
            </div>

            {/* KPI Stat Grid */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-3">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                <div className="flex items-center justify-between text-xs text-slate-500 font-semibold">
                  <span>High Risk Vendors</span>
                  <ShieldAlert className="h-4 w-4 text-rose-500" />
                </div>
                <div className="text-2xl font-extrabold text-rose-600">
                  {analysis.high_risk_count} <span className="text-xs font-normal text-slate-550">vendors</span>
                </div>
                <p className="text-[11px] text-slate-500">Risk Score ≥ 7.0</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                <div className="flex items-center justify-between text-xs text-slate-500 font-semibold">
                  <span>Avg Risk Score</span>
                  <TrendingUp className="h-4 w-4 text-amber-500" />
                </div>
                <div className="text-2xl font-extrabold text-amber-600">
                  {analysis.avg_risk_score} <span className="text-xs font-normal text-slate-500">/ 10</span>
                </div>
                <p className="text-[11px] text-slate-500">Weighted severity</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                <div className="flex items-center justify-between text-xs text-slate-500 font-semibold">
                  <span>Top Offending Category</span>
                  <Layers className="h-4 w-4 text-indigo-500" />
                </div>
                <div className="text-sm font-bold text-slate-800 truncate" title={analysis.top_category_at_risk}>
                  {analysis.top_category_at_risk}
                </div>
                <p className="text-[11px] text-slate-500">Highest spend category</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                <div className="flex items-center justify-between text-xs text-slate-500 font-semibold">
                  <span>Monitored Apps Ratio</span>
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                </div>
                <div className="text-sm font-bold text-slate-800">
                  {approvedVendors.length} <span className="text-slate-500 font-normal">Approved</span> / {analysis.total_monitored_apps} Total
                </div>
                <p className="text-[11px] text-slate-500">Company software policy</p>
              </div>
            </div>
          </div>
        </div>

        {/* AI EXECUTIVE INSIGHTS PANEL */}
        <div className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 text-indigo-600 font-bold text-sm tracking-wide uppercase">
              <Sparkles className="h-4 w-4" />
              <span>Automated AI Executive Synthesis & Recommendations</span>
            </div>
            <span className="text-xs text-slate-550 font-mono font-medium">Updated 2m ago</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {analysis.ai_executive_insights.map((insight, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 flex items-start gap-3 text-xs text-slate-600 leading-relaxed"
              >
                <div className="h-5 w-5 rounded-full bg-indigo-55 text-indigo-600 border border-indigo-100 flex items-center justify-center flex-shrink-0 font-bold text-[11px]">
                  {idx + 1}
                </div>
                <span>{insight}</span>
              </div>
            ))}
          </div>
        </div>

        {/* MAIN NAVIGATION TABS */}
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('table')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                activeTab === 'table'
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/10'
                  : 'bg-white text-slate-500 hover:text-slate-800 border border-slate-200'
              }`}
            >
              <Layers className="h-4 w-4" />
              <span>Flagged Shadow Vendors ({analysis.flagged_vendors.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('telemetry')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                activeTab === 'telemetry'
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/10'
                  : 'bg-white text-slate-500 hover:text-slate-800 border border-slate-200'
              }`}
            >
              <Activity className="h-4 w-4" />
              <span>Endpoint Telemetry Stream ({telemetryLogs.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('policy')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                activeTab === 'policy'
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/10'
                  : 'bg-white text-slate-500 hover:text-slate-800 border border-slate-200'
              }`}
            >
              <Shield className="h-4 w-4" />
              <span>Approved Policy List ({approvedVendors.length})</span>
            </button>
          </div>

          <div className="hidden sm:flex items-center gap-2">
            <button
              onClick={() => setShowPolicyModal(true)}
              className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-300 text-xs font-semibold transition-all"
            >
              + Add Approved Vendor
            </button>
          </div>
        </div>

        {/* TAB 1: FLAGGED SHADOW VENDORS TABLE */}
        {activeTab === 'table' && (
          <div className="space-y-4">
            {/* Filter Bar */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white p-3 rounded-2xl border border-slate-200 shadow-sm">
              <div className="relative w-full sm:w-80">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search vendor, category or employee..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 placeholder:text-slate-450 text-xs focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
                <span className="text-xs text-slate-500 font-medium flex items-center gap-1">
                  <Filter className="h-3.5 w-3.5" />
                  Risk Level:
                </span>
                {(['all', 'high', 'medium', 'low'] as const).map((lvl) => (
                  <button
                    key={lvl}
                    onClick={() => setRiskFilter(lvl)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold capitalize transition-all ${
                      riskFilter === lvl
                        ? lvl === 'high'
                          ? 'bg-rose-50 text-rose-600 border border-rose-200'
                          : lvl === 'medium'
                          ? 'bg-amber-50 text-amber-600 border border-amber-200'
                          : lvl === 'low'
                          ? 'bg-emerald-50 text-emerald-600 border border-emerald-200'
                          : 'bg-indigo-600 text-white'
                        : 'bg-slate-50 text-slate-600 border border-slate-200 hover:text-slate-800'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>

            {/* Vendor Table */}
            <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50/80 text-slate-555 font-bold border-b border-slate-200 uppercase tracking-wider text-[10px]">
                    <tr>
                      <th className="py-3.5 px-4">Vendor Name & Category</th>
                      <th className="py-3.5 px-4">Employees Using</th>
                      <th className="py-3.5 px-4 text-right">Annualized Spend</th>
                      <th className="py-3.5 px-4 text-center">Risk Score</th>
                      <th className="py-3.5 px-4">Flag Reason</th>
                      <th className="py-3.5 px-4 text-right">Details</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-medium">
                    {filteredVendors.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="py-12 text-center text-slate-500">
                          <CheckCircle2 className="h-8 w-8 text-emerald-500 mx-auto mb-2 opacity-60" />
                          <p className="text-sm font-semibold text-slate-700">No Flagged Vendors Found</p>
                          <p className="text-xs text-slate-500">Try clearing search filters or modifying approved vendor rules.</p>
                        </td>
                      </tr>
                    ) : (
                      filteredVendors.map((vendor) => {
                        const isExpanded = expandedVendor === vendor.vendor_name;

                        // Severity Color Badges
                        let scoreBadgeStyle = 'bg-rose-50 text-rose-600 border-rose-200';
                        let rowBorderAccent = 'border-l-4 border-l-rose-500';
                        if (vendor.risk_score < 4) {
                          scoreBadgeStyle = 'bg-emerald-50 text-emerald-600 border-emerald-200';
                          rowBorderAccent = 'border-l-4 border-l-emerald-500';
                        } else if (vendor.risk_score < 7) {
                          scoreBadgeStyle = 'bg-amber-50 text-amber-600 border-amber-200';
                          rowBorderAccent = 'border-l-4 border-l-amber-500';
                        }

                        return (
                          <React.Fragment key={vendor.vendor_name}>
                            <tr
                              onClick={() => toggleExpand(vendor.vendor_name)}
                              className={`hover:bg-slate-50/50 transition-colors cursor-pointer ${rowBorderAccent} ${
                                isExpanded ? 'bg-slate-50/40' : ''
                              }`}
                            >
                              {/* Vendor Name */}
                              <td className="py-3.5 px-4">
                                <div className="flex items-center gap-3">
                                  <div className="h-8 w-8 rounded-lg bg-slate-100 border border-slate-200 text-slate-700 font-extrabold flex items-center justify-center text-xs">
                                    {vendor.vendor_name.charAt(0)}
                                  </div>
                                  <div>
                                    <div className="font-bold text-slate-800 text-sm">
                                      {vendor.vendor_name}
                                    </div>
                                    <span className="text-[11px] text-slate-550">
                                      {vendor.category}
                                    </span>
                                  </div>
                                </div>
                              </td>

                              {/* Employees */}
                              <td className="py-3.5 px-4">
                                <div className="flex items-center gap-1.5">
                                  <Users className="h-3.5 w-3.5 text-slate-400" />
                                  <span className="font-bold text-slate-700">
                                    {vendor.total_users_count} {vendor.total_users_count === 1 ? 'user' : 'users'}
                                  </span>
                                </div>
                                <div className="text-[11px] text-slate-550 truncate max-w-[180px]">
                                  {vendor.employees_using.join(', ')}
                                </div>
                              </td>

                              {/* Spend */}
                              <td className="py-3.5 px-4 text-right font-mono">
                                <div className="font-bold text-slate-800 text-sm">
                                  ${vendor.annualized_spend.toLocaleString()}
                                  <span className="text-[10px] text-slate-550 font-sans font-normal">/yr</span>
                                </div>
                                <div className="text-[11px] text-slate-500">
                                  ${vendor.monthly_amount.toLocaleString()}/mo ({vendor.billing_frequency})
                                </div>
                              </td>

                              {/* Risk Score Pill */}
                              <td className="py-3.5 px-4 text-center">
                                <span
                                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full border text-xs font-bold font-mono ${scoreBadgeStyle}`}
                                >
                                  <span>{vendor.risk_score}</span>
                                  <span className="text-[10px] uppercase font-sans">· {vendor.risk_level}</span>
                                </span>
                              </td>

                              {/* Flags */}
                              <td className="py-3.5 px-4">
                                <div className="flex flex-wrap gap-1">
                                  {vendor.flags.map((flag, fIdx) => (
                                    <span
                                      key={fIdx}
                                      className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${
                                        flag.includes('Duplicate')
                                          ? 'bg-amber-50 text-amber-600 border-amber-100'
                                          : flag.includes('Exfiltration')
                                          ? 'bg-rose-50 text-rose-600 border-rose-100'
                                          : 'bg-indigo-50 text-indigo-600 border-indigo-100'
                                      }`}
                                    >
                                      {flag}
                                    </span>
                                  ))}
                                </div>
                              </td>

                              {/* Expand Chevron */}
                              <td className="py-3.5 px-4 text-right">
                                <button className="p-1 rounded bg-slate-50 text-slate-600 hover:text-slate-800 border border-slate-200">
                                  {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                                </button>
                              </td>
                            </tr>

                            {/* EXPANDABLE ROW DETAILS */}
                            {isExpanded && (
                              <tr className="bg-slate-50/80 border-b border-slate-200">
                                <td colSpan={6} className="p-5">
                                  <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-4">
                                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                                      {/* AI Plain-English Explanation */}
                                      <div className="space-y-2 flex-1">
                                        <div className="flex items-center gap-2 text-xs font-bold text-indigo-600 uppercase tracking-wide">
                                          <Sparkles className="h-3.5 w-3.5" />
                                          <span>AI Risk Diagnosis & Explanation</span>
                                        </div>
                                        <p className="text-xs text-slate-700 leading-relaxed bg-slate-50 p-3 rounded-lg border border-slate-100 font-sans">
                                          {vendor.explanation}
                                        </p>
                                        <div className="text-xs text-slate-600 flex items-center gap-1.5 pt-1">
                                          <strong className="text-slate-500">Suggested Mitigation:</strong>
                                          <span>{vendor.suggested_action}</span>
                                        </div>
                                      </div>

                                      {/* Detected Telemetry details */}
                                      <div className="md:w-80 p-3 rounded-lg bg-slate-50 border border-slate-100 space-y-2 text-xs">
                                        <div className="font-semibold text-slate-700 flex items-center gap-1.5 text-[11px] uppercase tracking-wider">
                                          <Cpu className="h-3.5 w-3.5 text-emerald-600" />
                                          <span>Endpoint & Cloud Telemetry</span>
                                        </div>

                                        <div className="space-y-1 text-[11px] text-slate-500">
                                          <div>
                                            Detection Source:{' '}
                                            <span className="text-slate-700 capitalize font-mono font-semibold">
                                              {vendor.detected_sources.join(', ')}
                                            </span>
                                          </div>
                                          {vendor.sample_processes.length > 0 && (
                                            <div>
                                              Process Name:{' '}
                                              <span className="text-rose-600 font-mono font-semibold">
                                                {vendor.sample_processes.join(', ')}
                                              </span>
                                            </div>
                                          )}
                                          <div>
                                            Departments:{' '}
                                            <span className="text-slate-700 font-semibold">
                                              {vendor.departments.join(', ')}
                                            </span>
                                          </div>
                                        </div>
                                      </div>
                                    </div>

                                    {/* Action Buttons */}
                                    <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                                      <div className="flex items-center gap-2">
                                        <button
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            addApprovedVendor(vendor.vendor_name);
                                          }}
                                          className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center gap-1.5 transition-all shadow-sm"
                                        >
                                          <Check className="h-3.5 w-3.5" />
                                          <span>Approve & Add to White-List</span>
                                        </button>

                                        <button
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            revokeVendor(vendor.vendor_name);
                                          }}
                                          className="px-3 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 text-xs font-semibold flex items-center gap-1.5 transition-all"
                                        >
                                          <Trash2 className="h-3.5 w-3.5" />
                                          <span>Revoke Access via MDM Agent</span>
                                        </button>
                                      </div>

                                      <span className="text-[11px] text-slate-500">
                                        Vendor ID: <span className="font-mono text-slate-700">{vendor.vendor_name.toLowerCase()}</span>
                                      </span>
                                    </div>
                                  </div>
                                </td>
                              </tr>
                            )}
                          </React.Fragment>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: LIVE ENDPOINT TELEMETRY LOGS */}
        {activeTab === 'telemetry' && (
          <div className="rounded-2xl bg-white border border-slate-200 p-6 space-y-4 shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Activity className="h-5 w-5 text-indigo-600" />
                  <span>Real-Time Endpoint Monitoring Agent Logs</span>
                </h3>
                <p className="text-xs text-slate-550 mt-0.5">
                  Metadata stream from background daemon running on employee devices. Zero keystrokes captured.
                </p>
              </div>

              <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-650 border border-emerald-100 text-xs font-mono font-bold">
                TELEMETRY STREAM: ONLINE
              </span>
            </div>

            <div className="space-y-2 font-mono text-xs">
              {telemetryLogs.map((log) => (
                <div
                  key={log.id}
                  className={`p-3 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                    log.status === 'flagged'
                      ? 'bg-slate-50 border-rose-200 text-rose-700'
                      : 'bg-slate-50 border-slate-200 text-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="h-2 w-2 rounded-full bg-rose-500 animate-ping" />
                    <div>
                      <div className="font-bold text-slate-800 text-xs">
                        [{log.device_id}] {log.user_name} &bull; Process: <span className="text-rose-600 font-semibold">{log.process_name}</span>
                      </div>
                      <div className="text-[11px] text-slate-500 font-sans">
                        Visited Domain: <span className="font-mono text-indigo-600 font-semibold">{log.domain_visited}</span> ({log.detected_app})
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-[11px]">
                    <span className="text-slate-500">{log.timestamp}</span>
                    <span
                      className={`px-2 py-0.5 rounded font-bold uppercase ${
                        log.status === 'flagged' ? 'bg-rose-50 text-rose-600 border border-rose-200' : 'bg-emerald-50 text-emerald-600 border border-emerald-200'
                      }`}
                    >
                      {log.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: APPROVED VENDORS & SECURITY POLICY */}
        {activeTab === 'policy' && (
          <div className="rounded-2xl bg-white border border-slate-200 p-6 space-y-6 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Shield className="h-5 w-5 text-emerald-600" />
                  <span>Company Approved Vendors White-List</span>
                </h3>
                <p className="text-xs text-slate-555 mt-0.5">
                  Software tools on this approved list will not be flagged or added to "Dollars at Risk".
                </p>
              </div>

              <form onSubmit={handleAddVendor} className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="e.g. Asana, Datadog..."
                  value={newVendorInput}
                  onChange={(e) => setNewVendorInput(e.target.value)}
                  className="px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500"
                />
                <button
                  type="submit"
                  className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center gap-1 transition-all"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add</span>
                </button>
              </form>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
              {approvedVendors.map((vendor) => (
                <div
                  key={vendor}
                  className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between group hover:border-slate-300 hover:bg-white transition-all shadow-sm"
                >
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 flex-shrink-0" />
                    <span className="text-xs font-bold text-slate-800">{vendor}</span>
                  </div>

                  <button
                    onClick={() => removeApprovedVendor(vendor)}
                    title="Remove from approved list"
                    className="opacity-0 group-hover:opacity-100 p-1 text-slate-400 hover:text-rose-600 transition-opacity"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* QUICK ADD VENDOR MODAL */}
      {showPolicyModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-2xl bg-white border border-slate-200 p-6 shadow-2xl space-y-4">
            <h3 className="text-lg font-bold text-slate-900">Add Approved Software Vendor</h3>
            <p className="text-xs text-slate-500">
              Approved vendors are exempted from shadow IT flags and risk scoring.
            </p>
            <form onSubmit={handleAddVendor} className="space-y-4">
              <input
                type="text"
                placeholder="Vendor Name (e.g. Canva, Docker)"
                value={newVendorInput}
                onChange={(e) => setNewVendorInput(e.target.value)}
                className="w-full px-4 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500"
                autoFocus
              />
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowPolicyModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold border border-slate-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  onClick={() => setShowPolicyModal(false)}
                  className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold"
                >
                  Save & Re-Analyze
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
