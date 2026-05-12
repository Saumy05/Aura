import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, History, Settings, LogOut, Mic2, Plus } from 'lucide-react';
import { useAssistant } from '../context/AssistantContext';
import { useEffect } from 'react';

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();
  const { sessions, fetchSessions, createNewSession, selectSession, currentSession } = useAssistant();

  useEffect(() => {
    fetchSessions();
  }, [fetchSessions]);

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={20} /> },
    { name: 'History', path: '/history', icon: <History size={20} /> },
    { name: 'Settings', path: '/settings', icon: <Settings size={20} /> },
  ];

  return (
    <div className="w-80 h-screen bg-[#0A0A0A] border-r border-white/5 flex flex-col p-4 z-20">
      <div className="flex items-center gap-3 px-4 py-6 mb-4">
        <div className="w-10 h-10 bg-gradient-aura rounded-xl flex items-center justify-center shadow-lg">
          <Mic2 className="text-white" size={24} />
        </div>
        <span className="text-2xl font-bold tracking-tight text-white">Aura <span className="text-xs text-aura-primary font-light">PRO</span></span>
      </div>

      <div className="flex-1 overflow-y-auto space-y-8">
        <div className="space-y-1">
          <p className="px-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Main Menu</p>
          {navItems.map((item) => (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 ${
                location.pathname === item.path 
                ? 'bg-white/10 text-aura-primary' 
                : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              {item.icon}
              <span className="font-medium">{item.name}</span>
            </button>
          ))}
        </div>

        <div className="space-y-1">
          <div className="flex items-center justify-between px-4 mb-2">
            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Recent Chats</p>
            <button 
              onClick={() => { createNewSession(); navigate('/dashboard'); }}
              className="text-aura-primary hover:bg-aura-primary/10 p-1 rounded-lg transition-all"
            >
              <Plus size={16} />
            </button>
          </div>
          <div className="space-y-1 max-h-60 overflow-y-auto pr-2">
            {sessions.map((session) => (
              <button
                key={session._id}
                onClick={() => { selectSession(session); navigate('/dashboard'); }}
                className={`w-full text-left px-4 py-2.5 rounded-xl text-sm transition-all truncate ${
                  currentSession?._id === session._id 
                  ? 'bg-aura-primary/10 text-aura-primary border-l-2 border-aura-primary' 
                  : 'text-gray-500 hover:text-gray-300'
                }`}
              >
                {session.sessionTitle}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-auto pt-6 border-t border-white/5">
        <div className="flex items-center gap-3 px-4 mb-6">
          <div className="w-10 h-10 rounded-full bg-aura-secondary/20 flex items-center justify-center border border-aura-secondary/30">
            <span className="text-aura-secondary font-bold">{user?.name?.charAt(0)}</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-white truncate">{user?.name}</p>
            <p className="text-[10px] text-gray-500 truncate">{user?.email}</p>
          </div>
        </div>
        <button 
          onClick={logout}
          className="w-full flex items-center gap-4 px-4 py-3 rounded-xl text-red-500 hover:bg-red-500/10 transition-all"
        >
          <LogOut size={20} />
          <span className="font-medium">Sign Out</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
