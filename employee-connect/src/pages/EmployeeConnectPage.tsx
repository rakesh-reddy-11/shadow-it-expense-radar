import React, { useState } from 'react';
import { useShadowIT } from '@/context/ShadowITContext';
import {
  ShieldCheck,
  CheckCircle2,
  Lock,
  ArrowRight,
  Cpu,
  RefreshCw,
  Eye,
  EyeOff,
  Building2,
  Laptop,
  Check,
  Sparkles,
  ExternalLink,
  ShieldAlert,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface AppOption {
  id: string;
  name: string;
  category: string;
  iconBg: string;
  description: string;
  vendor: string;
}

const AVAILABLE_APPS: AppOption[] = [
  {
    id: 'google-workspace',
    name: 'Google Workspace',
    category: 'Email & Cloud Docs',
    iconBg: 'bg-blue-50 text-blue-600 border-blue-100',
    description: 'OAuth integration for Gmail, Docs, Drive & Google SSO',
    vendor: 'Google Workspace',
  },
  {
    id: 'slack',
    name: 'Slack Enterprise',
    category: 'Team Communication',
    iconBg: 'bg-purple-50 text-purple-600 border-purple-100',
    description: 'Sync active workspace channels & single sign-on apps',
    vendor: 'Slack',
  },
  {
    id: 'microsoft-365',
    name: 'Microsoft 365',
    category: 'Productivity Suite',
    iconBg: 'bg-sky-50 text-sky-600 border-sky-100',
    description: 'Teams, Outlook, SharePoint & Entra ID token activity',
    vendor: 'Microsoft 365',
  },
  {
    id: 'jira',
    name: 'Atlassian Jira & Confluence',
    category: 'Issue Tracking & Knowledge',
    iconBg: 'bg-indigo-50 text-indigo-600 border-indigo-100',
    description: 'Project boards, documentation, and Atlassian Access SSO',
    vendor: 'Jira',
  },
  {
    id: 'github',
    name: 'GitHub Enterprise',
    category: 'Code & Version Control',
    iconBg: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    description: 'Repository access, SAML SSO, and third-party OAuth apps',
    vendor: 'GitHub',
  },
  {
    id: 'figma',
    name: 'Figma Enterprise',
    category: 'Design & Graphics',
    iconBg: 'bg-rose-50 text-rose-600 border-rose-100',
    description: 'Design files, dev mode seat licenses, and plugin audit',
    vendor: 'Figma',
  },
  {
    id: 'zoom',
    name: 'Zoom Workplace',
    category: 'Video Conferencing',
    iconBg: 'bg-cyan-50 text-cyan-600 border-cyan-100',
    description: 'Corporate meeting accounts & Zoom App Marketplace tokens',
    vendor: 'Zoom',
  },
  {
    id: 'linear',
    name: 'Linear',
    category: 'Issue & Project Tracking',
    iconBg: 'bg-amber-50 text-amber-600 border-amber-100',
    description: 'Engineering workflows & company workspace authorization',
    vendor: 'Linear',
  },
  {
    id: 'notion',
    name: 'Notion Workspace',
    category: 'Documentation & Notes',
    iconBg: 'bg-slate-100 text-slate-700 border-slate-200',
    description: 'Shared company wiki & team database authorization',
    vendor: 'Notion',
  },
];

export const EmployeeConnectPage: React.FC = () => {
  const { connectedApps, toggleAppConnection, employeeInfo } = useShadowIT();

  const [connectingAppId, setConnectingAppId] = useState<string | null>(null);
  const [isConnectingAll, setIsConnectingAll] = useState(false);
  const [connectProgress, setConnectProgress] = useState(0);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handleToggleConnect = (app: AppOption) => {
    if (connectedApps.includes(app.name)) {
      toggleAppConnection(app.name);
    } else {
      setConnectingAppId(app.id);
      setTimeout(() => {
        toggleAppConnection(app.name);
        setConnectingAppId(null);
      }, 600);
    }
  };

  const handleConnectAll = () => {
    setIsConnectingAll(true);
    setConnectProgress(15);
    
    const interval = setInterval(() => {
      setConnectProgress((prev) => {
        if (prev >= 95) {
          clearInterval(interval);
          AVAILABLE_APPS.forEach((app) => {
            if (!connectedApps.includes(app.name)) {
              toggleAppConnection(app.name);
            }
          });
          setIsConnectingAll(false);
          setShowSuccessModal(true);
          return 100;
        }
        return prev + 25;
      });
    }, 400);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-800 font-sans selection:bg-indigo-500 selection:text-white pb-16">
      {/* Top Navigation */}
      <header className="border-b border-slate-200/80 bg-white/80 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-indigo-500 flex items-center justify-center shadow-md shadow-indigo-500/10">
              <ShieldCheck className="h-5 w-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-slate-900 tracking-tight text-lg">Shadow IT Radar</span>
                <span className="px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-600 text-xs font-semibold border border-indigo-100">
                  Employee Portal
                </span>
              </div>
              <p className="text-xs text-slate-500">Acme Corp Authorized Device Onboarding</p>
            </div>
          </div>
          <div></div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-8">
        {/* Welcome & Privacy Header */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 text-xs font-medium mb-3">
            <CheckCircle2 className="h-3.5 w-3.5" />
            <span>Step 1 of 1: One-Time Work Apps Integration</span>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight sm:text-4xl">
            Authorize Approved Work Apps & Device Sync
          </h1>
          <p className="mt-2 text-slate-500 text-sm max-w-3xl leading-relaxed">
            Welcome, <strong className="text-slate-800">{employeeInfo.name}</strong> ({employeeInfo.department}). Connect your official Acme Corp work software accounts below to ensure seamless compliance, licensing authorization, and zero manual file uploads.
          </p>
        </div>

        {/* Privacy & Transparency Notice Card */}
        <div className="mb-8 rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/5 rounded-full filter blur-3xl pointer-events-none" />
          
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
            <div className="space-y-4 flex-1">
              <div className="flex items-center gap-2.5 text-indigo-600 font-semibold text-sm">
                <ShieldCheck className="h-5 w-5" />
                <span>Employee Privacy & Endpoint Transparency Protocol</span>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="flex items-center gap-2 text-emerald-600 font-bold mb-1.5">
                    <Eye className="h-4 w-4" />
                    <span>What Background Agent Monitors</span>
                  </div>
                  <ul className="text-slate-600 space-y-1 pl-4 list-disc marker:text-emerald-500">
                    <li>Installed desktop applications & process names</li>
                    <li>Visited web domains for unapproved SaaS software</li>
                    <li>Corporate email SSO authorization tokens</li>
                  </ul>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="flex items-center gap-2 text-rose-600 font-bold mb-1.5">
                    <EyeOff className="h-4 w-4" />
                    <span>What Agent NEVER Collects</span>
                  </div>
                  <ul className="text-slate-600 space-y-1 pl-4 list-disc marker:text-rose-500">
                    <li>NO keystroke logging or typed text</li>
                    <li>NO screen recordings, captures or webcams</li>
                    <li>NO personal files, photos or private emails</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Device Info Badge */}
            <div className="md:w-72 p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-3 flex-shrink-0">
              <div className="flex items-center justify-between text-xs text-slate-500 border-b border-slate-200 pb-2">
                <span className="font-semibold text-slate-700 flex items-center gap-1.5">
                  <Laptop className="h-4 w-4 text-indigo-600" />
                  Assigned Device
                </span>
                <span className="px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-600 text-[10px] font-mono font-bold border border-indigo-100">
                  MDM ACTIVE
                </span>
              </div>
              <div>
                <div className="text-xs font-mono text-slate-800 font-semibold">{employeeInfo.deviceId}</div>
                <div className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">{employeeInfo.os}</div>
              </div>
              <div className="flex items-center gap-2 text-[11px] text-emerald-600 pt-1">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Endpoint Agent: Telemetry Stream Ready</span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <span>Company Approved Software Registry</span>
              <span className="text-xs font-normal text-slate-500">
                ({connectedApps.length} of {AVAILABLE_APPS.length} connected)
              </span>
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Select or authorize the tools you use for work tasks.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleConnectAll}
              disabled={isConnectingAll || connectedApps.length === AVAILABLE_APPS.length}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold text-xs transition-all shadow-md shadow-indigo-600/10"
            >
              {isConnectingAll ? (
                <>
                  <RefreshCw className="h-4 w-4 animate-spin" />
                  <span>Authorizing Connections ({connectProgress}%)...</span>
                </>
              ) : connectedApps.length === AVAILABLE_APPS.length ? (
                <>
                  <CheckCircle2 className="h-4 w-4 text-white" />
                  <span>All Apps Connected</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  <span>Authorize & Connect All Apps</span>
                </>
              )}
            </button>

            <button
              onClick={() => setShowSuccessModal(true)}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 text-xs font-semibold transition-all"
            >
              <span>Done</span>
            </button>
          </div>
        </div>

        {/* Progress Bar when Connecting All */}
        {isConnectingAll && (
          <div className="mb-6 rounded-xl bg-white border border-indigo-100 p-4 shadow-sm">
            <div className="flex items-center justify-between text-xs text-slate-600 mb-2">
              <span className="flex items-center gap-2">
                <RefreshCw className="h-3.5 w-3.5 text-indigo-500 animate-spin" />
                Syncing OAuth tokens with Acme enterprise directory...
              </span>
              <span className="font-mono text-indigo-600 font-bold">{connectProgress}%</span>
            </div>
            <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-indigo-500 to-emerald-500 transition-all duration-300"
                style={{ width: `${connectProgress}%` }}
              />
            </div>
          </div>
        )}

        {/* App Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {AVAILABLE_APPS.map((app) => {
            const isConnected = connectedApps.includes(app.name);
            const isConnecting = connectingAppId === app.id;

            return (
              <div
                key={app.id}
                className={`group rounded-xl p-4 transition-all duration-200 border flex flex-col justify-between ${
                  isConnected
                    ? 'bg-white border-emerald-200 shadow-sm shadow-emerald-500/5'
                    : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-sm'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`h-10 w-10 rounded-xl flex items-center justify-center font-bold text-sm border ${app.iconBg}`}
                      >
                        {app.name.charAt(0)}
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">
                          {app.name}
                        </h3>
                        <span className="text-[11px] text-slate-500 font-medium">
                          {app.category}
                        </span>
                      </div>
                    </div>

                    {isConnected ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-100 text-[10px] font-semibold">
                        <Check className="h-3 w-3" />
                        Connected
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded-full bg-slate-50 text-slate-500 border border-slate-200 text-[10px] font-medium">
                        Pending
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-slate-500 leading-relaxed mb-4">
                    {app.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] text-slate-500 flex items-center gap-1">
                    <Lock className="h-3 w-3 text-slate-400" />
                    Acme SSO Single Sign-On
                  </span>

                  <button
                    onClick={() => handleToggleConnect(app)}
                    disabled={isConnecting}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                      isConnected
                        ? 'bg-slate-50 text-slate-600 hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200 border border-slate-200'
                        : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm'
                    }`}
                  >
                    {isConnecting ? (
                      <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                    ) : isConnected ? (
                      'Disconnect'
                    ) : (
                      <>
                        <span>Connect</span>
                        <ExternalLink className="h-3 w-3" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      {/* Completion Success Modal */}
      {showSuccessModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-2xl relative overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full filter blur-3xl pointer-events-none" />

            <div className="text-center space-y-4">
              <div className="mx-auto h-16 w-16 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center justify-center shadow-lg shadow-emerald-500/10">
                <CheckCircle2 className="h-8 w-8" />
              </div>

              <div>
                <h3 className="text-2xl font-bold text-slate-900 tracking-tight">
                  All Connections Complete!
                </h3>
                <p className="text-slate-500 text-sm mt-1 leading-relaxed">
                  Your work software permissions have been synchronized with Acme Corp security policy.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-left space-y-2.5">
                <div className="flex items-center justify-between text-xs text-slate-600">
                  <span className="font-semibold text-slate-800 flex items-center gap-1.5">
                    <Cpu className="h-4 w-4 text-emerald-600" />
                    Endpoint Monitoring Daemon
                  </span>
                  <span className="px-2 py-0.5 rounded bg-emerald-55 text-emerald-600 text-[10px] font-mono font-bold border border-emerald-100">
                    RUNNING SILENTLY
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-500 font-mono">
                  <div>Agent PID: <span className="text-slate-800 font-semibold">#4921</span></div>
                  <div>Device: <span className="text-slate-800 font-semibold">{employeeInfo.deviceId}</span></div>
                  <div>Sync Interval: <span className="text-slate-800 font-semibold">Every 5 mins</span></div>
                  <div>Status: <span className="text-emerald-600 font-semibold">Secure (0 keystrokes)</span></div>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => setShowSuccessModal(false)}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition-all shadow-md shadow-emerald-600/10"
                >
                  <span>Close & Complete Setup</span>
                  <Check className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
