import { 
  type Employee, 
  type LeaveRequest, 
  type AttendanceRecord, 
  type Ticket, 
  type Asset, 
  type AuditLog,
  type Candidate,
  type Job
} from '../data/mockData';

const API_BASE = 'http://localhost:5000/api';

// Helper to manage localStorage persistence fallbacks
const getLocal = <T>(key: string, def: T): T => {
  const data = localStorage.getItem(key);
  if (!data) {
    localStorage.setItem(key, JSON.stringify(def));
    return def;
  }
  return JSON.parse(data);
};

const setLocal = <T>(key: string, data: T) => {
  localStorage.setItem(key, JSON.stringify(data));
};

export const dbService = {
  // --- Employees ---
  async getEmployees(): Promise<Employee[]> {
    try {
      const res = await fetch(`${API_BASE}/employees`);
      if (res.ok) return await res.json();
    } catch (err) {
      console.warn("Express SQL API offline, falling back to LocalStorage:", err);
    }
    return getLocal<Employee[]>('helix_employees', []);
  },

  async addEmployee(emp: Employee): Promise<void> {
    try {
      const res = await fetch(`${API_BASE}/employees`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(emp)
      });
      if (res.ok) return;
    } catch (err) {
      console.warn("Express SQL API offline, falling back to LocalStorage:", err);
    }
    const current = getLocal<Employee[]>('helix_employees', []);
    setLocal('helix_employees', [...current, emp]);
  },

  // --- Attendance ---
  async getAttendanceLogs(): Promise<AttendanceRecord[]> {
    try {
      const res = await fetch(`${API_BASE}/attendance`);
      if (res.ok) return await res.json();
    } catch (err) {
      console.warn("Express SQL API offline, falling back to LocalStorage:", err);
    }
    return getLocal<AttendanceRecord[]>('helix_attendance', []);
  },

  async addAttendanceLog(log: AttendanceRecord): Promise<void> {
    try {
      const res = await fetch(`${API_BASE}/attendance`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(log)
      });
      if (res.ok) return;
    } catch (err) {
      console.warn("Express SQL API offline, falling back to LocalStorage:", err);
    }
    const current = getLocal<AttendanceRecord[]>('helix_attendance', []);
    setLocal('helix_attendance', [log, ...current]);
  },

  async updateAttendanceLog(log: AttendanceRecord): Promise<void> {
    try {
      const res = await fetch(`${API_BASE}/attendance/${log.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(log)
      });
      if (res.ok) return;
    } catch (err) {
      console.warn("Express SQL API offline, falling back to LocalStorage:", err);
    }
    const current = getLocal<AttendanceRecord[]>('helix_attendance', []);
    setLocal('helix_attendance', current.map(item => item.id === log.id ? log : item));
  },

  // --- Leave Requests ---
  async getLeaveRequests(): Promise<LeaveRequest[]> {
    try {
      const res = await fetch(`${API_BASE}/leaves`);
      if (res.ok) return await res.json();
    } catch (err) {
      console.warn("Express SQL API offline, falling back to LocalStorage:", err);
    }
    return getLocal<LeaveRequest[]>('helix_leaves', []);
  },

  async addLeaveRequest(req: LeaveRequest): Promise<void> {
    try {
      const res = await fetch(`${API_BASE}/leaves`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(req)
      });
      if (res.ok) return;
    } catch (err) {
      console.warn("Express SQL API offline, falling back to LocalStorage:", err);
    }
    const current = getLocal<LeaveRequest[]>('helix_leaves', []);
    setLocal('helix_leaves', [req, ...current]);
  },

  async updateLeaveRequest(req: LeaveRequest): Promise<void> {
    try {
      const res = await fetch(`${API_BASE}/leaves/${req.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(req)
      });
      if (res.ok) return;
    } catch (err) {
      console.warn("Express SQL API offline, falling back to LocalStorage:", err);
    }
    const current = getLocal<LeaveRequest[]>('helix_leaves', []);
    setLocal('helix_leaves', current.map(item => item.id === req.id ? req : item));
  },

  // --- Tickets ---
  async getTickets(): Promise<Ticket[]> {
    try {
      const res = await fetch(`${API_BASE}/tickets`);
      if (res.ok) return await res.json();
    } catch (err) {
      console.warn("Express SQL API offline, falling back to LocalStorage:", err);
    }
    return getLocal<Ticket[]>('helix_tickets', []);
  },

  async addTicket(t: Ticket): Promise<void> {
    try {
      const res = await fetch(`${API_BASE}/tickets`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(t)
      });
      if (res.ok) return;
    } catch (err) {
      console.warn("Express SQL API offline, falling back to LocalStorage:", err);
    }
    const current = getLocal<Ticket[]>('helix_tickets', []);
    setLocal('helix_tickets', [t, ...current]);
  },

  async updateTicket(t: Ticket): Promise<void> {
    try {
      const res = await fetch(`${API_BASE}/tickets/${t.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(t)
      });
      if (res.ok) return;
    } catch (err) {
      console.warn("Express SQL API offline, falling back to LocalStorage:", err);
    }
    const current = getLocal<Ticket[]>('helix_tickets', []);
    setLocal('helix_tickets', current.map(item => item.id === t.id ? t : item));
  },

  // --- Assets ---
  async getAssets(): Promise<Asset[]> {
    try {
      const res = await fetch(`${API_BASE}/assets`);
      if (res.ok) return await res.json();
    } catch (err) {
      console.warn("Express SQL API offline, falling back to LocalStorage:", err);
    }
    return getLocal<Asset[]>('helix_assets', []);
  },

  async addAsset(a: Asset): Promise<void> {
    try {
      const res = await fetch(`${API_BASE}/assets`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(a)
      });
      if (res.ok) return;
    } catch (err) {
      console.warn("Express SQL API offline, falling back to LocalStorage:", err);
    }
    const current = getLocal<Asset[]>('helix_assets', []);
    setLocal('helix_assets', [a, ...current]);
  },

  // --- Audit Logs ---
  async getAuditLogs(): Promise<AuditLog[]> {
    try {
      const res = await fetch(`${API_BASE}/audit`);
      if (res.ok) return await res.json();
    } catch (err) {
      console.warn("Express SQL API offline, falling back to LocalStorage:", err);
    }
    return getLocal<AuditLog[]>('helix_audit_logs', []);
  },

  async addAuditLog(log: AuditLog): Promise<void> {
    try {
      const res = await fetch(`${API_BASE}/audit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(log)
      });
      if (res.ok) return;
    } catch (err) {
      console.warn("Express SQL API offline, falling back to LocalStorage:", err);
    }
    const current = getLocal<AuditLog[]>('helix_audit_logs', []);
    setLocal('helix_audit_logs', [log, ...current]);
  },

  // --- Recruitment: Jobs ---
  async getJobs(): Promise<Job[]> {
    try {
      const res = await fetch(`${API_BASE}/jobs`);
      if (res.ok) return await res.json();
    } catch (err) {
      console.warn("Express SQL API offline, falling back to LocalStorage:", err);
    }
    return getLocal<Job[]>('helix_jobs', []);
  },

  async addJob(job: Job): Promise<void> {
    try {
      const res = await fetch(`${API_BASE}/jobs`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(job)
      });
      if (res.ok) return;
    } catch (err) {
      console.warn("Express SQL API offline, falling back to LocalStorage:", err);
    }
    const current = getLocal<Job[]>('helix_jobs', []);
    setLocal('helix_jobs', [...current, job]);
  },

  // --- Recruitment: Candidates ---
  async getCandidates(): Promise<Candidate[]> {
    try {
      const res = await fetch(`${API_BASE}/candidates`);
      if (res.ok) return await res.json();
    } catch (err) {
      console.warn("Express SQL API offline, falling back to LocalStorage:", err);
    }
    return getLocal<Candidate[]>('helix_candidates', []);
  },

  async addCandidate(c: Candidate): Promise<void> {
    try {
      const res = await fetch(`${API_BASE}/candidates`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(c)
      });
      if (res.ok) return;
    } catch (err) {
      console.warn("Express SQL API offline, falling back to LocalStorage:", err);
    }
    const current = getLocal<Candidate[]>('helix_candidates', []);
    setLocal('helix_candidates', [...current, c]);
  },

  async updateCandidate(c: Candidate): Promise<void> {
    try {
      const res = await fetch(`${API_BASE}/candidates/${c.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(c)
      });
      if (res.ok) return;
    } catch (err) {
      console.warn("Express SQL API offline, falling back to LocalStorage:", err);
    }
    const current = getLocal<Candidate[]>('helix_candidates', []);
    setLocal('helix_candidates', current.map(item => item.id === c.id ? c : item));
  }
};
