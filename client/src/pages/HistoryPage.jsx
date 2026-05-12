import { useAssistant } from '../context/AssistantContext';
import { Calendar, ChevronRight, MessageSquare, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const HistoryPage = () => {
  const { sessions, selectSession } = useAssistant();
  const navigate = useNavigate();

  return (
    <div className="p-10 max-w-6xl mx-auto">
      <div className="mb-10">
        <h1 className="text-4xl font-bold mb-2">Conversation <span className="text-gradient">History</span></h1>
        <p className="text-gray-500">View and manage your previous interactions with Aura</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sessions.length === 0 && (
          <div className="col-span-full py-20 text-center opacity-40">
            <MessageSquare size={60} className="mx-auto mb-4" />
            <p>No history found. Start a new conversation!</p>
          </div>
        )}
        {sessions.map((session) => (
          <div 
            key={session._id}
            onClick={() => { selectSession(session); navigate('/dashboard'); }}
            className="glass-morphism p-6 cursor-pointer hover:border-aura-primary/30 transition-all group"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-aura-primary/10 rounded-xl flex items-center justify-center text-aura-primary">
                <MessageSquare size={20} />
              </div>
              <span className="text-[10px] font-mono text-gray-500 uppercase flex items-center gap-1">
                <Calendar size={12} /> {new Date(session.createdAt).toLocaleDateString()}
              </span>
            </div>
            <h3 className="font-bold mb-2 group-hover:text-aura-primary transition-colors">{session.sessionTitle}</h3>
            <p className="text-xs text-gray-600 mb-6">Last updated: {new Date(session.updatedAt).toLocaleTimeString()}</p>
            <div className="flex items-center justify-between text-aura-primary text-xs font-bold uppercase tracking-widest">
              <span>Continue session</span>
              <ChevronRight size={16} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HistoryPage;
