import { useState, useEffect } from 'react';
import { Sidebar } from './components/core/Sidebar';
import { Header } from './components/core/Header';
import { Dashboard } from './components/core/Dashboard';
import { EmployeeManagement } from './components/employees/EmployeeManagement';
import { Recruitment } from './components/operations/Recruitment';
import { Attendance } from './components/employees/Attendance';
import { Leave } from './components/employees/Leave';
import { Payroll } from './components/payroll/Payroll';
import { Performance } from './components/operations/Performance';
import { AssetHelpdesk } from './components/operations/AssetHelpdesk';
import { AdminSettings } from './components/operations/AdminSettings';
import { AIChatbot } from './components/core/AIChatbot';
import { Authentication } from './components/core/Authentication';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [role, setRole] = useState('Super Admin'); // Default sandbox role
  const [currentTab, setCurrentTab] = useState('dashboard');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [darkMode, setDarkMode] = useState(false); // Start in Light Mode by default
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  // Manage Tailwind Dark Mode class injection
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleLoginSuccess = (selectedRole: string) => {
    setRole(selectedRole);
    setIsAuthenticated(true);
    setCurrentTab('dashboard');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
  };

  // Render components based on active tab
  const renderTabContent = () => {
    // Strict RBAC route checks
    if (role === 'Employee') {
      const forbiddenTabs = ['employees', 'recruitment', 'settings'];
      if (forbiddenTabs.includes(currentTab)) {
        return (
          <div className="p-8 rounded-2xl border border-rose-200/50 dark:border-rose-955/40 bg-rose-500/5 dark:bg-rose-955/10 text-center space-y-4 animate-in fade-in duration-150">
            <h3 className="font-outfit text-sm font-bold text-rose-600 dark:text-rose-400 uppercase tracking-wider">Access Denied</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
              Your account permissions do not cover this administrative division. Please switch sandbox preview roles in the header or contact HR.
            </p>
          </div>
        );
      }
    }

    const setTabAndCloseMobile = (tab: string) => {
      setCurrentTab(tab);
      setIsMobileSidebarOpen(false);
    };

    switch (currentTab) {
      case 'dashboard':
        return <Dashboard role={role} setCurrentTab={setTabAndCloseMobile} />;
      case 'employees':
        return <EmployeeManagement role={role} />;
      case 'recruitment':
        return <Recruitment />;
      case 'attendance':
        return <Attendance role={role} />;
      case 'leave':
        return <Leave role={role} />;
      case 'payroll':
        return <Payroll role={role} />;
      case 'performance':
        return <Performance defaultSubTab="okrs" />;
      case 'lms':
        return <Performance defaultSubTab="lms" />;
      case 'assets':
        return <AssetHelpdesk role={role} defaultSubTab="assets" />;
      case 'helpdesk':
        return <AssetHelpdesk role={role} defaultSubTab="tickets" />;
      case 'settings':
        return <AdminSettings />;
      default:
        return <Dashboard role={role} setCurrentTab={setTabAndCloseMobile} />;
    }
  };

  if (!isAuthenticated) {
    return <Authentication onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 bg-grid-pattern transition-colors duration-200">
      {/* Background radial overlays */}
      <div className="fixed top-0 left-0 -mt-24 -ml-24 w-96 h-96 rounded-full bg-violet-500/5 dark:bg-violet-500/10 blur-3xl pointer-events-none"></div>
      <div className="fixed bottom-0 right-0 -mb-24 -mr-24 w-96 h-96 rounded-full bg-indigo-500/5 dark:bg-indigo-500/10 blur-3xl pointer-events-none"></div>

      {/* Header top navigation */}
      <Header 
        darkMode={darkMode} 
        setDarkMode={setDarkMode} 
        role={role} 
        setRole={setRole} 
        onLogout={handleLogout}
        onToggleMobileSidebar={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
      />

      {isMobileSidebarOpen && (
        <div 
          onClick={() => setIsMobileSidebarOpen(false)}
          className="fixed inset-0 z-20 bg-slate-950/40 backdrop-blur-sm md:hidden"
        />
      )}

      <div className="flex pt-16">
        {/* Sidebar left navigation */}
        <Sidebar 
          currentTab={currentTab} 
          setCurrentTab={(tab) => {
            setCurrentTab(tab);
            setIsMobileSidebarOpen(false);
          }} 
          role={role} 
          isCollapsed={isSidebarCollapsed} 
          setIsCollapsed={setIsSidebarCollapsed} 
          onLogout={handleLogout}
          isMobileOpen={isMobileSidebarOpen}
        />

        {/* Main Content Workspace viewport */}
        <main 
          className={`flex-1 min-h-[calc(100vh-4rem)] p-4 md:p-6 transition-all duration-300
            ml-0 md:ml-16 ${isSidebarCollapsed ? 'lg:ml-16' : 'lg:ml-64'}`}
        >
          <div className="max-w-7xl mx-auto">
            {renderTabContent()}
          </div>
        </main>
      </div>

      {/* Floating HelixAI Chatbot */}
      <AIChatbot />
    </div>
  );
}

export default App;
