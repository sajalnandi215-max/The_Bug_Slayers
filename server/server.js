const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Initialize SQLite Database
const dbPath = path.resolve(__dirname, 'helix.db');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Failed to connect to SQLite SQL Database:', err.message);
  } else {
    console.log('Connected to SQLite SQL Database at:', dbPath);
    initializeDatabase();
  }
});

// Create tables and seed data
function initializeDatabase() {
  db.serialize(() => {
    // 1. Employees Table
    db.run(`CREATE TABLE IF NOT EXISTS employees (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      phone TEXT,
      photo TEXT,
      dob TEXT,
      gender TEXT,
      bloodGroup TEXT,
      nationality TEXT,
      maritalStatus TEXT,
      department TEXT,
      designation TEXT,
      reportingManager TEXT,
      joiningDate TEXT,
      employmentType TEXT,
      status TEXT,
      skills TEXT,
      experienceYears INTEGER,
      education TEXT,
      salary_basic REAL,
      salary_hra REAL,
      salary_allowances REAL,
      salary_deductions REAL,
      salary_tax REAL,
      salary_net REAL,
      salary_pf REAL,
      salary_esi REAL,
      salary_insurance REAL,
      emergencyContact_name TEXT,
      emergencyContact_relationship TEXT,
      emergencyContact_phone TEXT,
      bankDetails_accountName TEXT,
      bankDetails_accountNumber TEXT,
      bankDetails_bankName TEXT,
      bankDetails_ifscCode TEXT
    )`);

    // 2. Attendance Table
    db.run(`CREATE TABLE IF NOT EXISTS attendance (
      id TEXT PRIMARY KEY,
      employeeId TEXT NOT NULL,
      employeeName TEXT NOT NULL,
      date TEXT NOT NULL,
      checkIn TEXT NOT NULL,
      checkOut TEXT,
      status TEXT,
      overtimeMinutes INTEGER,
      breakMinutes INTEGER,
      location TEXT,
      device TEXT,
      correctionRequested INTEGER DEFAULT 0,
      proposedCheckIn TEXT,
      proposedCheckOut TEXT,
      correctionReason TEXT
    )`);

    // 3. Leave Requests Table
    db.run(`CREATE TABLE IF NOT EXISTS leave_requests (
      id TEXT PRIMARY KEY,
      employeeId TEXT NOT NULL,
      employeeName TEXT NOT NULL,
      department TEXT,
      leaveType TEXT,
      startDate TEXT,
      endDate TEXT,
      days INTEGER,
      reason TEXT,
      status TEXT,
      appliedDate TEXT
    )`);

    // 4. IT Support Tickets Table
    db.run(`CREATE TABLE IF NOT EXISTS tickets (
      id TEXT PRIMARY KEY,
      employeeName TEXT NOT NULL,
      title TEXT NOT NULL,
      category TEXT,
      priority TEXT,
      status TEXT,
      assignedTo TEXT,
      createdDate TEXT
    )`);

    // 5. Assets Table
    db.run(`CREATE TABLE IF NOT EXISTS assets (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      type TEXT,
      serialNumber TEXT UNIQUE,
      value REAL,
      status TEXT,
      assignedTo TEXT,
      purchaseDate TEXT
    )`);

    // 6. Audit Logs Table
    db.run(`CREATE TABLE IF NOT EXISTS audit_logs (
      id TEXT PRIMARY KEY,
      user TEXT NOT NULL,
      role TEXT NOT NULL,
      action TEXT NOT NULL,
      ipAddress TEXT,
      timestamp TEXT,
      status TEXT
    )`);

    // 7. Jobs Table
    db.run(`CREATE TABLE IF NOT EXISTS jobs (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      department TEXT,
      location TEXT,
      type TEXT,
      status TEXT,
      applicantsCount INTEGER,
      description TEXT,
      salaryRange TEXT
    )`);

    // 8. Candidates Table
    db.run(`CREATE TABLE IF NOT EXISTS candidates (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      phone TEXT,
      jobTitle TEXT,
      status TEXT,
      experienceYears INTEGER,
      resumeUrl TEXT,
      aiScore INTEGER,
      aiScreeningSummary TEXT,
      interviews TEXT
    )`);

    // Seed standard Employee profile so Vikram Mehta is available out-of-the-box
    db.get("SELECT COUNT(*) as count FROM employees", (err, row) => {
      if (!err && row.count === 0) {
        console.log('Seeding database with default Vikram Mehta account...');
        const stmt = db.prepare(`INSERT INTO employees VALUES (
          ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?
        )`);
        stmt.run(
          "EMP-2026-004", "Vikram Mehta", "vikram.m@helixhrms.com", "+91 98765 43210",
          "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150", "1992-08-25", "Male", "AB+",
          "Indian", "Married", "Engineering", "Senior Frontend Engineer", "Sarah Jenkins (Principal Engineer)",
          "2023-09-01", "Full-Time", "Active", JSON.stringify(["React", "Next.js", "Tailwind CSS", "TypeScript"]), 6,
          "B.Tech in Computer Science, IIT Bombay", 5200, 2100, 1000, 600, 800, 6900, 350, 110, 160,
          "Pooja Mehta", "Spouse", "+91 98765 43211", "Vikram Mehta", "**********938291", "HDFC Bank", "HDFC0000104"
        );
        stmt.finalize();
      }
    });

    // Seed default jobs
    db.get("SELECT COUNT(*) as count FROM jobs", (err, row) => {
      if (!err && row.count === 0) {
        console.log('Seeding database with default jobs listings...');
        db.run(`INSERT INTO jobs VALUES (
          "JOB-201", "Senior Backend Developer (Node.js)", "Engineering", "San Francisco, CA (Hybrid)", "Full-Time", "Open", 2,
          "We are seeking a senior backend engineer skilled in Node.js, Express, PostgreSQL, and Redis to lead scale initiatives for Helix database architectures.", "$140k - $170k"
        )`);
        db.run(`INSERT INTO jobs VALUES (
          "JOB-202", "Lead Product Designer", "Product", "London, UK (Remote)", "Full-Time", "Open", 1,
          "Lead product designer to direct layout consolidation, UX strategies, and visual aesthetics frameworks for Helix applications.", "£85k - £110k"
        )`);
      }
    });

    // Seed default candidates
    db.get("SELECT COUNT(*) as count FROM candidates", (err, row) => {
      if (!err && row.count === 0) {
        console.log('Seeding database with default candidates...');
        db.run(`INSERT INTO candidates VALUES (
          "CAN-001", "James Thorne", "james.t@gmail.com", "+1 (555) 018-9382", "Senior Backend Developer (Node.js)", "Interview", 7,
          "james_thorne_backend.pdf", 92, "Strong technical competencies in Node.js, asynchronous flows, and distributed database designs. Minor gaps in AWS serverless.",
          '[{"round":"Technical Round 1","date":"2026-07-01","interviewer":"Sarah Jenkins","feedback":"Excellent grasp of concurrency issues and node event loops. Solid system design answers.","rating":5}]'
        )`);
        db.run(`INSERT INTO candidates VALUES (
          "CAN-002", "Elena Rostova", "elena.r@yahoo.com", "+1 (555) 021-9821", "Senior Backend Developer (Node.js)", "Screened", 6,
          "elena_rostova.pdf", 78, "Solid backend developer, but experience is mostly Django-based rather than Node/Express.",
          '[]'
        )`);
        db.run(`INSERT INTO candidates VALUES (
          "CAN-003", "Michael Chang", "m.chang@uwaterloo.ca", "+1 (555) 019-3948", "Lead Product Designer", "Offered", 9,
          "m_chang_portfolio.pdf", 95, "Stunning portfolio. Extensive experience with mobile app systems and dark mode interface guidelines.",
          '[{"round":"Portfolio Review","date":"2026-06-28","interviewer":"Alex Rivera","feedback":"Outstanding visual systems. Creative thinker. Fits culture perfectly.","rating":5},{"round":"Behavioral Check","date":"2026-07-02","interviewer":"Emily Watson","feedback":"Great communicator. Clear leadership ambitions.","rating":4.5}]'
        )`);
      }
    });
  });
}

// --- API ROUTES ---

// 1. Employees Routes
app.get('/api/employees', (req, res) => {
  db.all("SELECT * FROM employees", [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    const formatted = rows.map(r => ({
      ...r,
      skills: r.skills ? JSON.parse(r.skills) : [],
      salary: {
        basic: r.salary_basic, hra: r.salary_hra, allowances: r.salary_allowances,
        deductions: r.salary_deductions, tax: r.salary_tax, net: r.salary_net,
        pf: r.salary_pf, esi: r.salary_esi, insurance: r.salary_insurance
      },
      emergencyContact: {
        name: r.emergencyContact_name, relationship: r.emergencyContact_relationship, phone: r.emergencyContact_phone
      },
      bankDetails: {
        accountName: r.bankDetails_accountName, accountNumber: r.bankDetails_accountNumber,
        bankName: r.bankDetails_bankName, ifscCode: r.bankDetails_ifscCode
      },
      assets: []
    }));
    res.json(formatted);
  });
});

app.post('/api/employees', (req, res) => {
  const emp = req.body;
  const query = `INSERT INTO employees (
    id, name, email, phone, photo, dob, gender, bloodGroup, nationality, maritalStatus,
    department, designation, reportingManager, joiningDate, employmentType, status, skills,
    experienceYears, education, salary_basic, salary_hra, salary_allowances, salary_deductions,
    salary_tax, salary_net, salary_pf, salary_esi, salary_insurance, emergencyContact_name,
    emergencyContact_relationship, emergencyContact_phone, bankDetails_accountName,
    bankDetails_accountNumber, bankDetails_bankName, bankDetails_ifscCode
  ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

  const skillsStr = JSON.stringify(emp.skills || []);

  db.run(query, [
    emp.id, emp.name, emp.email, emp.phone, emp.photo, emp.dob, emp.gender, emp.bloodGroup, emp.nationality, emp.maritalStatus,
    emp.department, emp.designation, emp.reportingManager, emp.joiningDate, emp.employmentType, emp.status, skillsStr,
    emp.experienceYears, emp.education, emp.salary.basic, emp.salary.hra, emp.salary.allowances, emp.salary.deductions,
    emp.salary.tax, emp.salary.net, emp.salary.pf, emp.salary.esi, emp.salary.insurance, emp.emergencyContact.name,
    emp.emergencyContact.relationship, emp.emergencyContact.phone, emp.bankDetails.accountName,
    emp.bankDetails.accountNumber, emp.bankDetails.bankName, emp.bankDetails.ifscCode
  ], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ id: emp.id });
  });
});

// 2. Attendance Routes
app.get('/api/attendance', (req, res) => {
  db.all("SELECT * FROM attendance ORDER BY date DESC, checkIn DESC", [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    const formatted = rows.map(r => ({
      id: r.id,
      employeeId: r.employeeId,
      employeeName: r.employeeName,
      date: r.date,
      checkIn: r.checkIn,
      checkOut: r.checkOut,
      status: r.status,
      overtimeMinutes: r.overtimeMinutes,
      breakMinutes: r.breakMinutes,
      location: r.location,
      device: r.device,
      correctionRequested: !!r.correctionRequested,
      ...(r.correctionRequested ? {
        correctionDetails: {
          proposedCheckIn: r.proposedCheckIn,
          proposedCheckOut: r.proposedCheckOut,
          reason: r.correctionReason
        }
      } : {})
    }));
    res.json(formatted);
  });
});

app.post('/api/attendance', (req, res) => {
  const log = req.body;
  const query = `INSERT INTO attendance VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;
  db.run(query, [
    log.id, log.employeeId, log.employeeName, log.date, log.checkIn, log.checkOut, log.status,
    log.overtimeMinutes, log.breakMinutes, log.location, log.device, log.correctionRequested ? 1 : 0,
    log.correctionDetails?.proposedCheckIn || null, log.correctionDetails?.proposedCheckOut || null,
    log.correctionDetails?.reason || null
  ], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ id: log.id });
  });
});

app.put('/api/attendance/:id', (req, res) => {
  const log = req.body;
  const query = `UPDATE attendance SET 
    checkIn = ?, checkOut = ?, status = ?, correctionRequested = ?,
    proposedCheckIn = ?, proposedCheckOut = ?, correctionReason = ?
    WHERE id = ?`;
  db.run(query, [
    log.checkIn, log.checkOut, log.status, log.correctionRequested ? 1 : 0,
    log.correctionDetails?.proposedCheckIn || null, log.correctionDetails?.proposedCheckOut || null,
    log.correctionDetails?.reason || null,
    req.params.id
  ], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ success: true });
  });
});

// 3. Leave Requests Routes
app.get('/api/leaves', (req, res) => {
  db.all("SELECT * FROM leave_requests ORDER BY appliedDate DESC", [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.post('/api/leaves', (req, res) => {
  const leave = req.body;
  const query = `INSERT INTO leave_requests VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;
  db.run(query, [
    leave.id, leave.employeeId, leave.employeeName, leave.department, leave.leaveType,
    leave.startDate, leave.endDate, leave.days, leave.reason, leave.status, leave.appliedDate
  ], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ id: leave.id });
  });
});

app.put('/api/leaves/:id', (req, res) => {
  const leave = req.body;
  db.run("UPDATE leave_requests SET status = ? WHERE id = ?", [leave.status, req.params.id], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ success: true });
  });
});

// 4. IT Tickets Routes
app.get('/api/tickets', (req, res) => {
  db.all("SELECT * FROM tickets ORDER BY createdDate DESC", [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.post('/api/tickets', (req, res) => {
  const t = req.body;
  const query = `INSERT INTO tickets VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;
  db.run(query, [
    t.id, t.employeeName, t.title, t.category, t.priority, t.status, t.assignedTo, t.createdDate
  ], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ id: t.id });
  });
});

app.put('/api/tickets/:id', (req, res) => {
  const t = req.body;
  db.run("UPDATE tickets SET status = ? WHERE id = ?", [t.status, req.params.id], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ success: true });
  });
});

// 5. Assets Routes
app.get('/api/assets', (req, res) => {
  db.all("SELECT * FROM assets ORDER BY purchaseDate DESC", [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.post('/api/assets', (req, res) => {
  const a = req.body;
  const query = `INSERT INTO assets VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;
  db.run(query, [
    a.id, a.name, a.type, a.serialNumber, a.value, a.status, a.assignedTo || null, a.purchaseDate
  ], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ id: a.id });
  });
});

// 6. Audit Logs Routes
app.get('/api/audit', (req, res) => {
  db.all("SELECT * FROM audit_logs ORDER BY timestamp DESC", [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.post('/api/audit', (req, res) => {
  const log = req.body;
  const query = `INSERT INTO audit_logs VALUES (?, ?, ?, ?, ?, ?, ?)`;
  db.run(query, [
    log.id, log.user, log.role, log.action, log.ipAddress, log.timestamp, log.status
  ], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ id: log.id });
  });
});

// 7. Recruitment: Jobs & Candidates Routes
app.get('/api/jobs', (req, res) => {
  db.all("SELECT * FROM jobs", [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.post('/api/jobs', (req, res) => {
  const job = req.body;
  const query = `INSERT INTO jobs VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`;
  db.run(query, [
    job.id, job.title, job.department, job.location, job.type, job.status, job.applicantsCount || 0, job.description, job.salaryRange
  ], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ id: job.id });
  });
});

app.get('/api/candidates', (req, res) => {
  db.all("SELECT * FROM candidates", [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    const formatted = rows.map(r => ({
      ...r,
      interviews: r.interviews ? JSON.parse(r.interviews) : []
    }));
    res.json(formatted);
  });
});

app.post('/api/candidates', (req, res) => {
  const c = req.body;
  const query = `INSERT INTO candidates VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;
  db.run(query, [
    c.id, c.name, c.email, c.phone, c.jobTitle, c.status, c.experienceYears, c.resumeUrl, c.aiScore, c.aiScreeningSummary, JSON.stringify(c.interviews || [])
  ], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ id: c.id });
  });
});

app.put('/api/candidates/:id', (req, res) => {
  const c = req.body;
  db.run("UPDATE candidates SET status = ?, interviews = ? WHERE id = ?", [c.status, JSON.stringify(c.interviews || []), req.params.id], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ success: true });
  });
});

app.listen(PORT, () => {
  console.log(`Helix SQL backend running on http://localhost:${PORT}`);
});
