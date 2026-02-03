import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAdmin } from '@/context/AdminContext';
import { LogOut, FileText, Award, LayoutDashboard, BookOpen } from 'lucide-react';
import AdminCVManager from './AdminCVManager';
import AdminCertificateManager from './AdminCertificateManager';
import AdminPublicationManager from './AdminPublicationManager';
import SEO from './SEO';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('cv');
  const { logout } = useAdmin();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <>
      <SEO title="Admin Dashboard | NovaStack" noIndex={true} />
      <div className="min-h-screen bg-neutral-100 pb-12">
        {/* Top Navigation Bar */}
        <header className="bg-white border-b border-neutral-200 sticky top-0 z-30 shadow-sm">
          <div className="container-custom py-4 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="bg-neutral-900 p-2 rounded-lg text-white">
                <LayoutDashboard size={20} />
              </div>
              <h1 className="text-xl font-bold text-neutral-900">Admin Dashboard</h1>
            </div>
            <button 
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors border border-transparent hover:border-red-100"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
          
          {/* Tabs */}
          <div className="container-custom mt-0 bg-white border-b border-neutral-200 px-0">
            <div className="flex gap-8 overflow-x-auto px-4 md:px-0">
              <button
                onClick={() => setActiveTab('cv')}
                className={`py-4 px-2 text-sm font-bold flex items-center gap-2 border-b-2 transition-all whitespace-nowrap ${
                  activeTab === 'cv' 
                    ? 'border-accent text-accent' 
                    : 'border-transparent text-neutral-500 hover:text-neutral-800 hover:border-neutral-300'
                }`}
              >
                <FileText size={18} />
                CV Manager
              </button>
              <button
                onClick={() => setActiveTab('certificates')}
                className={`py-4 px-2 text-sm font-bold flex items-center gap-2 border-b-2 transition-all whitespace-nowrap ${
                  activeTab === 'certificates' 
                    ? 'border-accent text-accent' 
                    : 'border-transparent text-neutral-500 hover:text-neutral-800 hover:border-neutral-300'
                }`}
              >
                <Award size={18} />
                Certificates Manager
              </button>
              <button
                onClick={() => setActiveTab('publications')}
                className={`py-4 px-2 text-sm font-bold flex items-center gap-2 border-b-2 transition-all whitespace-nowrap ${
                  activeTab === 'publications' 
                    ? 'border-accent text-accent' 
                    : 'border-transparent text-neutral-500 hover:text-neutral-800 hover:border-neutral-300'
                }`}
              >
                <BookOpen size={18} />
                Publications Manager
              </button>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="container-custom py-8">
          <div className="bg-white rounded-xl shadow-sm border border-neutral-200 overflow-hidden min-h-[500px]">
            {activeTab === 'cv' && (
              <div className="p-0">
                 <AdminCVManager />
              </div>
            )}
            {activeTab === 'certificates' && (
              <div className="p-0 relative">
                <AdminCertificateManager />
              </div>
            )}
            {activeTab === 'publications' && (
              <div className="p-0 relative">
                <AdminPublicationManager />
              </div>
            )}
          </div>
        </main>
      </div>
    </>
  );
};

export default AdminDashboard;