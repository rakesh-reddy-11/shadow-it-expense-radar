import React, { createContext, useContext, useState, useMemo } from 'react';
import {
  ExpenseRecord,
  EndpointTelemetry,
  AnalysisSummary,
  DEFAULT_APPROVED_VENDORS,
  INITIAL_EXPENSES,
  INITIAL_TELEMETRY,
  analyzeExpenses,
} from '@/lib/shadowItEngine';

interface ShadowITContextType {
  activeRole: 'employee' | 'manager';
  setRole: (role: 'employee' | 'manager') => void;
  expenses: ExpenseRecord[];
  approvedVendors: string[];
  connectedApps: string[];
  telemetryLogs: EndpointTelemetry[];
  analysis: AnalysisSummary;
  addApprovedVendor: (vendorName: string) => void;
  removeApprovedVendor: (vendorName: string) => void;
  toggleAppConnection: (appName: string) => void;
  revokeVendor: (vendorName: string) => void;
  addSampleExpense: (expense: Omit<ExpenseRecord, 'id'>) => void;
  employeeInfo: {
    name: string;
    email: string;
    department: string;
    deviceId: string;
    os: string;
  };
}

const ShadowITContext = createContext<ShadowITContextType | undefined>(undefined);

export const ShadowITProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeRole, setRole] = useState<'employee' | 'manager'>('employee');
  const [expenses, setExpenses] = useState<ExpenseRecord[]>(INITIAL_EXPENSES);
  const [approvedVendors, setApprovedVendors] = useState<string[]>(DEFAULT_APPROVED_VENDORS);
  const [connectedApps, setConnectedApps] = useState<string[]>([
    'Google Workspace',
    'Slack',
    'Figma',
    'Zoom',
  ]);
  const [telemetryLogs, setTelemetryLogs] = useState<EndpointTelemetry[]>(INITIAL_TELEMETRY);

  const employeeInfo = {
    name: 'Alex Rivera',
    email: 'alex.rivera@acme.com',
    department: 'Engineering',
    deviceId: 'MAC-ENG-8821',
    os: 'macOS Sequoia 15.2 (Acme Enterprise MDM Managed)',
  };

  const analysis = useMemo(() => {
    return analyzeExpenses(expenses, approvedVendors);
  }, [expenses, approvedVendors]);

  const addApprovedVendor = (vendorName: string) => {
    if (!approvedVendors.some((v) => v.toLowerCase() === vendorName.toLowerCase())) {
      setApprovedVendors((prev) => [...prev, vendorName]);
    }
  };

  const removeApprovedVendor = (vendorName: string) => {
    setApprovedVendors((prev) => prev.filter((v) => v.toLowerCase() !== vendorName.toLowerCase()));
  };

  const toggleAppConnection = (appName: string) => {
    setConnectedApps((prev) => {
      if (prev.includes(appName)) {
        return prev.filter((a) => a !== appName);
      } else {
        return [...prev, appName];
      }
    });
  };

  const revokeVendor = (vendorName: string) => {
    // Revoke expenses for that vendor
    setExpenses((prev) => prev.filter((e) => e.vendor_name.toLowerCase() !== vendorName.toLowerCase()));
    setTelemetryLogs((prev) => [
      {
        id: `tel-rev-${Date.now()}`,
        timestamp: 'Just now',
        device_id: 'MDM-POLICY-ENFORCER',
        user_name: 'IT Admin',
        process_name: `${vendorName.toLowerCase().replace(/\s+/g, '_')}_revoke.cmd`,
        domain_visited: `${vendorName.toLowerCase().replace(/\s+/g, '')}.com`,
        detected_app: vendorName,
        status: 'investigating',
        risk_score: 0,
      },
      ...prev,
    ]);
  };

  const addSampleExpense = (newExp: Omit<ExpenseRecord, 'id'>) => {
    const created: ExpenseRecord = {
      ...newExp,
      id: `exp-${Date.now()}`,
    };
    setExpenses((prev) => [created, ...prev]);
  };

  return (
    <ShadowITContext.Provider
      value={{
        activeRole,
        setRole,
        expenses,
        approvedVendors,
        connectedApps,
        telemetryLogs,
        analysis,
        addApprovedVendor,
        removeApprovedVendor,
        toggleAppConnection,
        revokeVendor,
        addSampleExpense,
        employeeInfo,
      }}
    >
      {children}
    </ShadowITContext.Provider>
  );
};

export const useShadowIT = () => {
  const context = useContext(ShadowITContext);
  if (!context) {
    throw new Error('useShadowIT must be used within a ShadowITProvider');
  }
  return context;
};
