import React, { useState } from 'react';
import { 
  IndianRupee, 
  TrendingUp, 
  AlertTriangle, 
  Mail, 
  Download, 
  CheckCircle,
  Eye
} from 'lucide-react';
import { mockEmployees, type Employee } from '../../data/mockData';

interface PayrollProps {
  role?: string;
}

export const Payroll: React.FC<PayrollProps> = ({ role }) => {
  const isEmployee = role === 'Employee';

  // Get employee profile
  const employeeProfile = mockEmployees.find(e => e.id === "EMP-2026-004") || mockEmployees[3] || {
    id: "EMP-2026-004",
    name: "Employee",
    email: "employee@company.com",
    phone: "+91 98765 43210",
    photo: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150",
    dob: "1992-08-25",
    gender: "Male",
    bloodGroup: "AB+",
    nationality: "Indian",
    maritalStatus: "Married",
    department: "Engineering",
    designation: "Senior Frontend Engineer",
    reportingManager: "None",
    joiningDate: "2023-09-01",
    employmentType: "Full-Time",
    status: "Active",
    skills: ["React", "Next.js", "Tailwind CSS", "TypeScript", "State Management"],
    experienceYears: 6,
    education: "B.Tech in Computer Science, IIT Bombay",
    certifications: [],
    salary: {
      basic: 5200,
      hra: 2100,
      allowances: 1000,
      deductions: 600,
      tax: 800,
      net: 6900,
      pf: 350,
      esi: 110,
      insurance: 160
    },
    emergencyContact: {
      name: "Emergency Contact",
      relationship: "Spouse",
      phone: "+91 98765 43211"
    },
    bankDetails: {
      accountName: "Employee",
      accountNumber: "**********938291",
      bankName: "HDFC Bank",
      ifscCode: "HDFC0000104"
    },
    assets: []
  } as Employee;

  const [selectedEmp, setSelectedEmp] = useState<Employee>(employeeProfile);
  const [employees] = useState<Employee[]>(mockEmployees.length > 0 ? mockEmployees : [employeeProfile]);

  // Track selected payslip month for employee personal view
  const [selectedMonth, setSelectedMonth] = useState<'June 2026' | 'May 2026' | 'April 2026'>('June 2026');

  const employeePayslips = [
    { period: 'June 2026', basic: 5200, allowances: 1000, deductions: 600, net: 6900 },
    { period: 'May 2026', basic: 5200, allowances: 1000, deductions: 600, net: 6900 },
    { period: 'April 2026', basic: 5200, allowances: 1000, deductions: 600, net: 6900 }
  ] as const;

  const handleDownloadPayslip = (emp: Employee, period = 'June 2026') => {
    alert(`Generating payslip PDF for ${emp.name} (Period: ${period})...\n\nDownload will commence in sandbox.`);
  };

  const handleEmailPayslip = (emp: Employee, period = 'June 2026') => {
    alert(`Payslip for ${emp.name} (Period: ${period}) successfully encrypted and dispatched to: ${emp.email}`);
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div>
        <span className="text-xs font-semibold text-slate-400 block uppercase tracking-wider">
          {isEmployee ? 'My Earnings' : 'Financials'}
        </span>
        <h2 className="font-outfit text-xl font-bold text-slate-950 dark:text-white">
          {isEmployee ? 'My Compensation & Payslips' : 'Payroll & Compensation'}
        </h2>
      </div>

      {/* Dynamic Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {isEmployee ? (
          <>
            {/* Gross Salary */}
            <div className="p-5 rounded-2xl border border-slate-200/40 dark:border-slate-800/40 glass-card">
              <div className="flex justify-between items-start">
                <span className="text-xs font-medium text-slate-400 dark:text-slate-500">Gross Monthly Earnings</span>
                <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/20 text-indigo-500">
                  <IndianRupee className="h-4.5 w-4.5" />
                </div>
              </div>
              <div className="mt-4">
                <span className="text-2xl font-bold font-outfit text-slate-900 dark:text-white">Rs. 8,300</span>
                <p className="text-[10px] text-emerald-500 mt-1 font-semibold flex items-center">
                  <TrendingUp className="h-3 w-3 mr-1" /> Basic + Allowances + HRA
                </p>
              </div>
            </div>

            {/* Total Deductions */}
            <div className="p-5 rounded-2xl border border-slate-200/40 dark:border-slate-800/40 glass-card">
              <div className="flex justify-between items-start">
                <span className="text-xs font-medium text-slate-400 dark:text-slate-500">Monthly Deductions</span>
                <div className="p-2 rounded-xl bg-rose-50 dark:bg-rose-955/20 text-rose-500">
                  <AlertTriangle className="h-4.5 w-4.5" />
                </div>
              </div>
              <div className="mt-4">
                <span className="text-2xl font-bold font-outfit text-slate-900 dark:text-white">Rs. 1,400</span>
                <p className="text-[10px] text-slate-400 mt-1 font-medium">Tax + PF + ESI + Insurance</p>
              </div>
            </div>

            {/* Net Payout */}
            <div className="p-5 rounded-2xl border border-slate-200/40 dark:border-slate-800/40 glass-card">
              <div className="flex justify-between items-start">
                <span className="text-xs font-medium text-slate-400 dark:text-slate-500">Net Take-Home Pay</span>
                <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-955/20 text-emerald-600">
                  <CheckCircle className="h-4.5 w-4.5" />
                </div>
              </div>
              <div className="mt-4">
                <span className="text-2xl font-bold font-outfit text-slate-900 dark:text-white">Rs. 6,900</span>
                <p className="text-[10px] text-slate-400 mt-1 font-medium">Disbursed on June 30, 2026</p>
              </div>
            </div>
          </>
        ) : (
          <>
            {/* Total Outflow */}
            <div className="p-5 rounded-2xl border border-slate-200/40 dark:border-slate-800/40 glass-card">
              <div className="flex justify-between items-start">
                <span className="text-xs font-medium text-slate-400 dark:text-slate-500">Gross Monthly Outflow</span>
                <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/20 text-indigo-500">
                  <IndianRupee className="h-4.5 w-4.5" />
                </div>
              </div>
              <div className="mt-4">
                <span className="text-2xl font-bold font-outfit text-slate-900 dark:text-white">Rs. 55,100</span>
                <p className="text-[10px] text-emerald-500 mt-1 font-semibold flex items-center">
                  <TrendingUp className="h-3 w-3 mr-1" /> Within budgeted range
                </p>
              </div>
            </div>

            {/* Anomaly detector */}
            <div className="p-5 rounded-2xl border border-rose-100 dark:border-rose-955 bg-rose-500/5 dark:bg-rose-955/10 flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <span className="text-xs font-bold text-rose-600 dark:text-rose-400 uppercase tracking-wider flex items-center">
                  <AlertTriangle className="h-3.5 w-3.5 mr-1" /> AI Anomaly Detector
                </span>
                <span className="text-[9px] font-bold bg-rose-100 dark:bg-rose-950/40 text-rose-600 px-1.5 py-0.5 rounded animate-pulse">
                  1 Alert
                </span>
              </div>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                <span className="font-semibold block text-slate-900 dark:text-white">Duplicate Allowance:</span>
                Chloe Dubois (Sales) commissions registered twice in Salesforce sync pipeline.
              </p>
              <button 
                onClick={() => alert("Anomaly resolved by disabling duplicate sync nodes.")}
                className="text-[9px] font-bold text-rose-600 dark:text-rose-400 hover:underline mt-2 text-left"
              >
                Resolve anomaly →
              </button>
            </div>

            {/* Status Indicator */}
            <div className="p-5 rounded-2xl border border-slate-200/40 dark:border-slate-800/40 glass-card">
              <div className="flex justify-between items-start">
                <span className="text-xs font-medium text-slate-400 dark:text-slate-500">June Disbursement Status</span>
                <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-955/20 text-emerald-600">
                  <CheckCircle className="h-4.5 w-4.5" />
                </div>
              </div>
              <div className="mt-4">
                <span className="text-2xl font-bold font-outfit text-slate-900 dark:text-white">Disbursed</span>
                <p className="text-[10px] text-slate-450 mt-1 font-medium">Completed on June 30, 2026</p>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Grid: Staff Payroll table & Payslip inspector */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-start">
        {/* Payroll Table */}
        <div className="xl:col-span-2 p-5 rounded-2xl border border-slate-200/40 dark:border-slate-800/40 glass-card">
          <h3 className="font-outfit text-sm font-bold text-slate-950 dark:text-white mb-4">
            {isEmployee ? 'My Payroll History' : 'Staff Compensation Directory'}
          </h3>
          
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200/40 dark:border-slate-800/40 text-slate-400 font-bold uppercase text-[9px] tracking-wider">
                  <th className="pb-3">{isEmployee ? 'Pay Cycle' : 'Employee'}</th>
                  <th className="pb-3">Basic</th>
                  <th className="pb-3">Allowances</th>
                  <th className="pb-3">Deductions</th>
                  <th className="pb-3">Net Salary</th>
                  <th className="pb-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {isEmployee ? (
                  employeePayslips.map((payslip) => (
                    <tr key={payslip.period} className={`border-b border-slate-100/50 dark:border-slate-900/50 hover:bg-slate-50/50 dark:hover:bg-slate-900/20 transition-colors text-slate-700 dark:text-slate-355 ${selectedMonth === payslip.period ? 'bg-indigo-500/5 dark:bg-indigo-950/10' : ''}`}>
                      <td className="py-3 font-semibold text-slate-900 dark:text-white">
                        {payslip.period}
                        <span className="block text-[9px] text-slate-400 font-normal">Monthly Salary Docket</span>
                      </td>
                      <td className="py-3 font-mono">Rs. {payslip.basic}</td>
                      <td className="py-3 font-mono text-emerald-600">+Rs. {payslip.allowances}</td>
                      <td className="py-3 font-mono text-rose-500">-Rs. 600</td>
                      <td className="py-3 font-mono font-bold text-indigo-600 dark:text-indigo-400">Rs. {payslip.net}</td>
                      <td className="py-3 text-right">
                        <div className="flex justify-end space-x-2">
                          <button
                            onClick={() => setSelectedMonth(payslip.period)}
                            className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-500"
                            title="Preview Payslip"
                          >
                            <Eye className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleDownloadPayslip(employeeProfile, payslip.period)}
                            className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-500"
                            title="Download PDF"
                          >
                            <Download className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  employees.map((emp) => (
                    <tr key={emp.id} className="border-b border-slate-100/50 dark:border-slate-900/50 hover:bg-slate-50/50 dark:hover:bg-slate-900/20 transition-colors text-slate-700 dark:text-slate-300">
                      <td className="py-3 font-semibold text-slate-900 dark:text-white">
                        {emp.name}
                        <span className="block text-[9px] text-slate-400 font-normal">{emp.designation}</span>
                      </td>
                      <td className="py-3 font-mono">Rs. {emp.salary.basic}</td>
                      <td className="py-3 font-mono text-emerald-600">+Rs. {emp.salary.allowances}</td>
                      <td className="py-3 font-mono text-rose-500">-Rs. {emp.salary.deductions}</td>
                      <td className="py-3 font-mono font-bold text-indigo-600 dark:text-indigo-400">Rs. {emp.salary.net}</td>
                      <td className="py-3 text-right">
                        <div className="flex justify-end space-x-2">
                          <button
                            onClick={() => setSelectedEmp(emp)}
                            className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-500"
                            title="Preview Payslip"
                          >
                            <Eye className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleDownloadPayslip(emp)}
                            className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-500"
                            title="Download PDF"
                          >
                            <Download className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Interactive Payslip PDF mockup */}
        <div className="p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 space-y-4 shadow-xl select-none relative overflow-hidden">
          {/* Watermark/Sparkle */}
          <div className="absolute top-0 right-0 -mt-10 -mr-10 h-32 w-32 bg-indigo-500/5 rounded-full blur-xl"></div>
          
          <div className="flex justify-between items-center pb-3 border-b border-slate-200/50 dark:border-slate-800/50">
            <div>
              <span className="text-[13px] font-bold font-outfit text-slate-950 dark:text-white block">HELIX ENTERPRISE INC</span>
              <span className="text-[8px] text-slate-400 uppercase tracking-wider block">Disbursement Pay Docket</span>
            </div>
            <div className="text-right">
              <span className="text-[10px] font-mono text-indigo-600 dark:text-indigo-400 font-bold block">
                {isEmployee ? employeeProfile.id : selectedEmp.id}
              </span>
              <span className="text-[8px] text-slate-400 block">
                Period: {isEmployee ? selectedMonth : 'June 2026'}
              </span>
            </div>
          </div>

          {/* Employee stats */}
          <div className="grid grid-cols-2 gap-2 text-[10px] py-1">
            <div><span className="text-slate-400 font-medium">Employee Name:</span> <span className="font-semibold text-slate-800 dark:text-white block">{isEmployee ? employeeProfile.name : selectedEmp.name}</span></div>
            <div><span className="text-slate-400 font-medium">Designation:</span> <span className="font-semibold text-slate-800 dark:text-white block">{isEmployee ? employeeProfile.designation : selectedEmp.designation}</span></div>
            <div><span className="text-slate-400 font-medium">Bank A/C Number:</span> <span className="font-mono block">{isEmployee ? employeeProfile.bankDetails.accountNumber : selectedEmp.bankDetails.accountNumber}</span></div>
            <div><span className="text-slate-450 font-medium">Department:</span> <span className="font-semibold block">{isEmployee ? employeeProfile.department : selectedEmp.department}</span></div>
          </div>

          {/* Earnings & Deductions Details */}
          <div className="border border-slate-200/40 dark:border-slate-800/40 rounded-xl overflow-hidden text-[10px]">
            <div className="grid grid-cols-2 bg-slate-50 dark:bg-slate-950 px-3 py-1.5 font-bold border-b border-slate-200/40 dark:border-slate-800/40">
              <span>Earnings</span>
              <span>Deductions</span>
            </div>
            
            <div className="grid grid-cols-2 px-3 py-2 space-y-1.5 items-start">
              {/* Earnings Column */}
              <div className="space-y-1">
                <div className="flex justify-between pr-2"><span>Basic Pay</span><span className="font-mono">Rs. {isEmployee ? employeeProfile.salary.basic : selectedEmp.salary.basic}</span></div>
                <div className="flex justify-between pr-2"><span>HRA Allowance</span><span className="font-mono">Rs. {isEmployee ? employeeProfile.salary.hra : selectedEmp.salary.hra}</span></div>
                <div className="flex justify-between pr-2"><span>Medical Allow.</span><span className="font-mono">Rs. {isEmployee ? employeeProfile.salary.allowances : selectedEmp.salary.allowances}</span></div>
              </div>

              {/* Deductions Column */}
              <div className="space-y-1 border-l border-slate-200/20 pl-2">
                <div className="flex justify-between"><span>Provident Fund</span><span className="font-mono text-rose-500">-Rs. {isEmployee ? employeeProfile.salary.pf : selectedEmp.salary.pf}</span></div>
                <div className="flex justify-between"><span>Income Tax</span><span className="font-mono text-rose-500">-Rs. {isEmployee ? employeeProfile.salary.tax : selectedEmp.salary.tax}</span></div>
                <div className="flex justify-between"><span>ESI Contribution</span><span className="font-mono text-rose-500">-Rs. {isEmployee ? employeeProfile.salary.esi : selectedEmp.salary.esi}</span></div>
              </div>
            </div>
          </div>

          {/* Totals */}
          <div className="p-3 bg-indigo-500/5 dark:bg-indigo-950/20 border border-indigo-500/10 rounded-xl text-[10px]">
            <div className="flex justify-between font-bold text-slate-800 dark:text-slate-200">
              <span>Total Earnings:</span>
              <span className="font-mono">
                Rs. {(isEmployee ? employeeProfile : selectedEmp).salary.basic + (isEmployee ? employeeProfile : selectedEmp).salary.hra + (isEmployee ? employeeProfile : selectedEmp).salary.allowances}
              </span>
            </div>
            <div className="flex justify-between font-bold text-rose-500 mt-1">
              <span>Total Deductions:</span>
              <span className="font-mono">
                -Rs. {(isEmployee ? employeeProfile : selectedEmp).salary.pf + (isEmployee ? employeeProfile : selectedEmp).salary.tax + (isEmployee ? employeeProfile : selectedEmp).salary.esi}
              </span>
            </div>
            <div className="flex justify-between font-extrabold text-[12px] text-indigo-600 dark:text-indigo-400 mt-2.5 pt-2 border-t border-slate-200/40 dark:border-slate-800/40">
              <span>Net Pay Handout:</span>
              <span className="font-mono">Rs. {isEmployee ? employeeProfile.salary.net : selectedEmp.salary.net}</span>
            </div>
          </div>

          {/* Exporter buttons */}
          <div className="grid grid-cols-2 gap-2 pt-2">
            <button
              onClick={() => handleDownloadPayslip(isEmployee ? employeeProfile : selectedEmp, isEmployee ? selectedMonth : 'June 2026')}
              className="flex items-center justify-center space-x-1.5 py-2 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 rounded-xl text-[10px] font-semibold transition-colors"
            >
              <Download className="h-3.5 w-3.5 text-slate-400" />
              <span>Download PDF</span>
            </button>
            <button
              onClick={() => handleEmailPayslip(isEmployee ? employeeProfile : selectedEmp, isEmployee ? selectedMonth : 'June 2026')}
              className="flex items-center justify-center space-x-1.5 py-2 bg-indigo-650 hover:bg-indigo-700 text-white rounded-xl text-[10px] font-semibold transition-colors"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Email payslip</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
