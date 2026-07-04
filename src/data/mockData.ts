export interface Employee {
  id: string;
  name: string;
  email: string;
  phone: string;
  photo: string;
  dob: string;
  gender: string;
  bloodGroup: string;
  nationality: string;
  maritalStatus: string;
  department: 'Engineering' | 'Product' | 'HR' | 'Sales' | 'Finance' | 'Marketing';
  designation: string;
  reportingManager: string;
  joiningDate: string;
  employmentType: 'Full-Time' | 'Part-Time' | 'Contract' | 'Intern';
  status: 'Active' | 'On-Leave' | 'Terminated';
  skills: string[];
  experienceYears: number;
  education: string;
  certifications: string[];
  salary: {
    basic: number;
    hra: number;
    allowances: number;
    deductions: number;
    tax: number;
    net: number;
    pf: number;
    esi: number;
    insurance: number;
  };
  emergencyContact: {
    name: string;
    relationship: string;
    phone: string;
  };
  bankDetails: {
    accountName: string;
    accountNumber: string;
    bankName: string;
    ifscCode: string;
  };
  assets: {
    id: string;
    type: string;
    name: string;
    serialNumber: string;
    assignedDate: string;
  }[];
}

export interface Job {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  status: 'Open' | 'Closed' | 'Draft';
  applicantsCount: number;
  description: string;
  salaryRange: string;
}

export interface Candidate {
  id: string;
  name: string;
  email: string;
  phone: string;
  jobTitle: string;
  status: 'Applied' | 'Screened' | 'Interview' | 'Offered' | 'Rejected';
  experienceYears: number;
  resumeUrl: string;
  aiScore: number; // 0-100
  aiScreeningSummary: string;
  interviews: {
    round: string;
    date: string;
    interviewer: string;
    feedback: string;
    rating: number; // 1-5
  }[];
}

export interface LeaveRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  department: string;
  leaveType: 'Casual' | 'Sick' | 'Earned' | 'Maternity' | 'Paternity' | 'Work From Home' | 'Comp Off' | 'Unpaid';
  startDate: string;
  endDate: string;
  days: number;
  reason: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  appliedDate: string;
}

export interface AttendanceRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  date: string;
  checkIn: string;
  checkOut: string | null;
  status: 'Present' | 'Late' | 'Absent' | 'On-Leave';
  overtimeMinutes: number;
  breakMinutes: number;
  location: string;
  device: string;
  correctionRequested: boolean;
  correctionDetails?: {
    proposedCheckIn: string;
    proposedCheckOut: string;
    reason: string;
  };
}

export interface Goal {
  id: string;
  employeeId: string;
  title: string;
  type: 'OKR' | 'KPI' | 'Personal';
  target: string;
  progress: number; // 0-100
  status: 'Not-Started' | 'In-Progress' | 'Completed' | 'Deferred';
  dueDate: string;
}

export interface Course {
  id: string;
  title: string;
  category: string;
  duration: string;
  modulesCount: number;
  enrolledCount: number;
  rating: number;
  image: string;
}

export interface Ticket {
  id: string;
  employeeName: string;
  title: string;
  category: 'IT support' | 'HR Query' | 'Payroll issues' | 'Facilities';
  priority: 'Low' | 'Medium' | 'High';
  status: 'Open' | 'In-Progress' | 'Resolved' | 'Closed';
  assignedTo: string;
  createdDate: string;
}

export interface Asset {
  id: string;
  name: string;
  type: 'Laptop' | 'Mobile' | 'Monitor' | 'Accessories' | 'License';
  serialNumber: string;
  value: number;
  status: 'Assigned' | 'Available' | 'Under-Maintenance' | 'Scrapped';
  assignedTo?: string;
  purchaseDate: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  author: string;
  date: string;
  category: 'General' | 'Event' | 'Policy' | 'Alert';
}

export interface AuditLog {
  id: string;
  user: string;
  role: string;
  action: string;
  ipAddress: string;
  timestamp: string;
  status: 'Success' | 'Failed';
}

// ---------------- MOCK DATA ARRAYS ----------------

export const mockEmployees: Employee[] = [];
export const mockJobs: Job[] = [];
export const mockCandidates: Candidate[] = [];
export const mockLeaveRequests: LeaveRequest[] = [];
export const mockAttendanceRecords: AttendanceRecord[] = [];
export const mockGoals: Goal[] = [];
export const mockCourses: Course[] = [];
export const mockTickets: Ticket[] = [];
export const mockAssets: Asset[] = [];
export const mockAnnouncements: Announcement[] = [];
export const mockNotifications: { id: string; title: string; message: string; type: string; time: string; read: boolean }[] = [];
export const mockAuditLogs: AuditLog[] = [];
export const mockLeaveBalances = {
  "EMP-2026-004": {
    Casual: 0,
    Sick: 0,
    Earned: 0,
    CompOff: 0,
    Unpaid: 0
  }
};
