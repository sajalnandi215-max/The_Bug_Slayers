import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  X, 
  CheckCircle, 
  XCircle
} from 'lucide-react';
import { mockLeaveBalances, type LeaveRequest } from '../../data/mockData';
import { dbService } from '../../services/dbService';

interface LeaveProps {
  role: string;
}

export const Leave: React.FC<LeaveProps> = ({ role }) => {
  const [requests, setRequests] = useState<LeaveRequest[]>([]);
  const [balances, setBalances] = useState(mockLeaveBalances);
  
  useEffect(() => {
    dbService.getLeaveRequests().then(setRequests);
  }, []);

  const filteredRequests = role === 'Employee'
    ? requests.filter(r => r.employeeId === 'EMP-2026-004')
    : requests;
  
  // Modal states
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [leaveType, setLeaveType] = useState<'Casual' | 'Sick' | 'Earned' | 'Work From Home' | 'Comp Off' | 'Unpaid'>('Casual');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [reason, setReason] = useState('');

  // Handle leave apply
  const handleApplyLeave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!startDate || !endDate) return;

    // Simple date diff calculator
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;

    const newReq: LeaveRequest = {
      id: `LV-${requests.length + 201}`,
      employeeId: "EMP-2026-004", // Sandbox employee
      employeeName: "Vikram Mehta",
      department: "Engineering",
      leaveType,
      startDate,
      endDate,
      days: diffDays,
      reason,
      status: "Pending",
      appliedDate: new Date().toISOString().split('T')[0]
    };

    dbService.addLeaveRequest(newReq).then(() => {
      setRequests([newReq, ...requests]);
      setShowApplyModal(false);
      // reset
      setStartDate('');
      setEndDate('');
      setReason('');
      alert(`Applied for ${diffDays} days of ${leaveType} Leave successfully.`);
    });
  };

  const handleAction = (reqId: string, action: 'Approved' | 'Rejected') => {
    const target = requests.find(req => req.id === reqId);
    if (!target) return;

    const updatedReq = { ...target, status: action };
    dbService.updateLeaveRequest(updatedReq).then(() => {
      setRequests(prev => prev.map(req => {
        if (req.id === reqId) {
          // Adjust balance if approved
          if (action === 'Approved') {
            const empId = req.employeeId as keyof typeof mockLeaveBalances;
            const currentBal = balances[empId];
            const type = req.leaveType;
            
            if (currentBal && type in currentBal) {
              const updatedTypeBal = Math.max(0, currentBal[type as keyof typeof currentBal] - req.days);
              setBalances(prev => ({
                ...prev,
                [empId]: {
                  ...prev[empId],
                  [type]: updatedTypeBal
                }
              }));
            }
          }
          return updatedReq;
        }
        return req;
      }));
      alert(`Leave request ${action.toLowerCase()} successfully.`);
    });
  };

  // Sandbox current user balances (Vikram Mehta - EMP-2026-004)
  const myBalances = balances["EMP-2026-004"] || { Casual: 0, Sick: 0, Earned: 0, WFH: 0 };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold text-slate-400 block uppercase tracking-wider">Time Off Hub</span>
          <h2 className="font-outfit text-xl font-bold text-slate-950 dark:text-white">Leave Management System</h2>
        </div>

        <button
          onClick={() => setShowApplyModal(true)}
          className="flex items-center justify-center space-x-1.5 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-600/10 font-semibold text-xs transition-colors"
        >
          <Plus className="h-4 w-4" />
          <span>Apply For Leave</span>
        </button>
      </div>

      {/* Leave Balances Display */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {Object.entries(myBalances).slice(0, 4).map(([type, bal]) => (
          <div key={type} className="p-4 rounded-2xl border border-slate-200/40 dark:border-slate-800/40 glass-card text-center">
            <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider mb-2">{type} Balance</span>
            <span className="text-3xl font-extrabold font-outfit text-indigo-600 dark:text-indigo-400">{bal}</span>
            <p className="text-[9px] text-slate-500 mt-2">Days available for Q3</p>
          </div>
        ))}
      </div>

      {/* Left: Requests list, Right: Calendar */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-start">
        {/* Leave Requests Logs */}
        <div className="xl:col-span-2 space-y-4">
          <div className="p-5 rounded-2xl border border-slate-200/40 dark:border-slate-800/40 glass-card">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-outfit text-sm font-bold text-slate-950 dark:text-white">Requests ledger</h3>
              <span className="text-[10px] font-semibold bg-slate-100 dark:bg-slate-900 text-slate-500 px-2 py-0.5 rounded border border-slate-200/30">
                All status logs
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200/40 dark:border-slate-800/40 text-slate-400 font-bold uppercase text-[9px] tracking-wider">
                    <th className="pb-3">Employee</th>
                    <th className="pb-3">Type</th>
                    <th className="pb-3">Dates</th>
                    <th className="pb-3">Days</th>
                    <th className="pb-3">Reason</th>
                    <th className="pb-3">Status</th>
                    {role !== 'Employee' && <th className="pb-3 text-right">Actions</th>}
                  </tr>
                </thead>
                <tbody>
                  {filteredRequests.map((req) => (
                    <tr key={req.id} className="border-b border-slate-100/50 dark:border-slate-900/50 hover:bg-slate-50/50 dark:hover:bg-slate-900/20 transition-colors text-slate-700 dark:text-slate-300">
                      <td className="py-3 font-semibold text-slate-900 dark:text-white">
                        {req.employeeName}
                        <span className="block text-[9px] text-slate-400 font-normal">{req.department}</span>
                      </td>
                      <td className="py-3 font-medium">{req.leaveType}</td>
                      <td className="py-3 font-mono">{req.startDate} to {req.endDate}</td>
                      <td className="py-3 text-indigo-600 dark:text-indigo-400 font-semibold">{req.days} Days</td>
                      <td className="py-3 italic text-[11px] text-slate-500 max-w-[120px] truncate" title={req.reason}>"{req.reason}"</td>
                      <td className="py-3">
                        <span className={`px-2 py-0.5 text-[9px] font-bold rounded-full border
                          ${req.status === 'Approved'
                            ? 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 border-emerald-250/30'
                            : req.status === 'Pending'
                            ? 'bg-amber-50 dark:bg-amber-950/20 text-amber-600 border-amber-250/30'
                            : 'bg-rose-50 dark:bg-rose-950/20 text-rose-600 border-rose-250/30'}`}>
                          {req.status}
                        </span>
                      </td>
                      {role !== 'Employee' && (
                        <td className="py-3 text-right">
                          {req.status === 'Pending' ? (
                            <div className="flex items-center justify-end space-x-1.5">
                              <button 
                                onClick={() => handleAction(req.id, 'Approved')}
                                className="p-1 rounded-lg hover:bg-emerald-50 dark:hover:bg-emerald-950/30 text-emerald-600"
                              >
                                <CheckCircle className="h-4 w-4" />
                              </button>
                              <button 
                                onClick={() => handleAction(req.id, 'Rejected')}
                                className="p-1 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/30 text-rose-600"
                              >
                                <XCircle className="h-4 w-4" />
                              </button>
                            </div>
                          ) : (
                            <span className="text-[10px] text-slate-400 font-semibold">Processed</span>
                          )}
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Dynamic Leave calendar (mock) */}
        <div className="p-5 rounded-2xl border border-slate-200/40 dark:border-slate-800/40 glass-card space-y-4">
          <h4 className="font-outfit text-sm font-bold text-slate-950 dark:text-white">Leave Calendar (July 2026)</h4>
          <p className="text-[10px] text-slate-500 leading-normal mt-0.5">Summary of department absences for project planning.</p>
          
          {/* Simple grid representation */}
          <div className="grid grid-cols-7 gap-1.5 text-center text-[10px] font-bold text-slate-400 uppercase pt-2">
            <span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span>
          </div>

          <div className="grid grid-cols-7 gap-1.5 text-center text-xs">
            {/* Pad calendar start */}
            {Array.from({ length: 3 }).map((_, i) => <span key={`pad-${i}`} className="p-1.5 text-slate-300 dark:text-slate-800"></span>)}
            
            {/* Days 1-30 */}
            {Array.from({ length: 28 }).map((_, i) => {
              const day = i + 1;
              const hasLeave = day === 3 || day === 4 || day === 10 || day === 11 || day === 12;
              return (
                <div 
                  key={day} 
                  className={`p-1.5 rounded-lg flex flex-col items-center justify-center relative font-semibold
                    ${hasLeave 
                      ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-600/10' 
                      : 'hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-350'}`}
                >
                  <span>{day}</span>
                  {hasLeave && (
                    <span className="absolute bottom-0.5 h-1 w-1 rounded-full bg-white animate-pulse"></span>
                  )}
                </div>
              );
            })}
          </div>

          {role !== 'Employee' && (
            <div className="p-3 bg-slate-50 dark:bg-slate-900/40 border border-slate-200/25 dark:border-slate-800/25 rounded-xl space-y-2 pt-3">
              <span className="font-semibold block text-[10px] text-slate-400 uppercase tracking-wider">Leave Schedule Outage</span>
              <div className="text-[10px] space-y-1.5">
                <div className="flex justify-between items-center"><span className="font-medium text-slate-700 dark:text-white">Chloe Dubois (Sales)</span><span className="text-slate-400 font-mono">July 3-5 (Sick)</span></div>
                <div className="flex justify-between items-center"><span className="font-medium text-slate-700 dark:text-white">Vikram Mehta (Engineering)</span><span className="text-slate-450 font-mono">July 10-12 (Casual)</span></div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Apply Leave Modal */}
      {showApplyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 backdrop-blur-sm animate-in fade-in duration-200">
          <form 
            onSubmit={handleApplyLeave}
            className="w-full max-w-sm rounded-2xl border border-slate-200/50 dark:border-slate-800/50 bg-white dark:bg-slate-950 p-6 shadow-2xl space-y-4 animate-in zoom-in-95 duration-150"
          >
            <div className="flex justify-between items-center pb-2 border-b border-slate-200/40 dark:border-slate-800/40">
              <h3 className="font-outfit text-sm font-bold text-slate-900 dark:text-white">Apply for Time Off</h3>
              <button 
                type="button"
                onClick={() => setShowApplyModal(false)}
                className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors"
              >
                <X className="h-4 w-4 text-slate-400" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-400 font-medium mb-1">Leave Type *</label>
                <select
                  value={leaveType}
                  onChange={(e) => setLeaveType(e.target.value as any)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-100/55 dark:bg-slate-900/40 border border-slate-200/40 dark:border-slate-800/40 focus:outline-none focus:border-indigo-500"
                >
                  <option value="Casual">Casual Leave</option>
                  <option value="Sick">Sick Leave</option>
                  <option value="Earned">Earned Leave</option>
                  <option value="Work From Home">Work From Home (WFH)</option>
                  <option value="Comp Off">Compensatory Off</option>
                  <option value="Unpaid">Unpaid Leave</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Start Date *</label>
                  <input
                    type="date"
                    required
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-100/55 dark:bg-slate-900/40 border border-slate-200/40 dark:border-slate-800/40 focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-medium mb-1">End Date *</label>
                  <input
                    type="date"
                    required
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-100/55 dark:bg-slate-900/40 border border-slate-200/40 dark:border-slate-800/40 focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 font-medium mb-1">Reason for Leave *</label>
                <textarea
                  required
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  rows={3}
                  placeholder="State the reason for requesting time off..."
                  className="w-full px-3 py-2 rounded-xl bg-slate-100/55 dark:bg-slate-900/40 border border-slate-200/40 dark:border-slate-800/40 focus:outline-none focus:border-indigo-500 resize-none"
                />
              </div>
            </div>

            <div className="flex justify-end space-x-2 pt-4 border-t border-slate-200/40 dark:border-slate-800/40">
              <button
                type="button"
                onClick={() => setShowApplyModal(false)}
                className="px-4 py-2 text-xs font-semibold rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-350 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 text-xs font-semibold rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-600/10 transition-colors"
              >
                Submit Application
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
