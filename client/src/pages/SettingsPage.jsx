import { useState, useEffect } from 'react';
import { Shield, User as UserIcon, Volume2, Cpu, Heart, Star } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useAssistant } from '../context/AssistantContext';
import axios from 'axios';

const SettingsPage = () => {
  const { user } = useAuth();
  const { clearHistory } = useAssistant();
  const [gender, setGender] = useState(user?.gender || 'male');
  const [persona, setPersona] = useState(user?.persona || 'loving_girl');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user) {
      setGender(user.gender);
      setPersona(user.persona);
    }
  }, [user]);

  const handleSave = async () => {
    setSaving(true);
    try {
      await axios.put('/api/auth/profile', { gender, persona });
      alert('Aura has updated your connection preferences.');
    } catch (err) {
      alert('Failed to update profile.');
    }
    setSaving(false);
  };

  return (
    <div className="p-10 max-w-4xl mx-auto">
      <div className="mb-10 flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-bold mb-2">Deep <span className="text-gradient">Connection</span></h1>
          <p className="text-gray-500">Customize how Aura connects with you personally</p>
        </div>
        <button 
          onClick={handleSave}
          disabled={saving}
          className="px-6 py-2 bg-gradient-aura rounded-xl font-bold hover:shadow-[0_0_20px_rgba(0,209,255,0.3)] transition-all disabled:opacity-50"
        >
          {saving ? 'Saving...' : 'Update Relationship'}
        </button>
      </div>

      <div className="space-y-6">
        {/* Connection Persona */}
        <SettingSection icon={<Heart className="text-pink-500" />} title="Aura's Persona">
          <p className="text-sm text-gray-500 mb-6">Choose how Aura interacts with you. This changes her voice, tone, and emotional responses.</p>
          
          <div className="grid grid-cols-2 gap-4">
            <PersonaCard 
              active={gender === 'male'}
              onClick={() => { setGender('male'); setPersona('loving_girl'); }}
              title="Caring Partner (Female)"
              desc="Young, loving, and supportive. Ideal for a deep emotional bond."
              icon={<Star className="text-aura-primary" />}
            />
            <PersonaCard 
              active={gender === 'female'}
              onClick={() => { setGender('female'); setPersona('mature_boy'); }}
              title="Mature Partner (Male)"
              desc="Protective, wise, and grounding. Ideal for a safe, mature space."
              icon={<Shield className="text-aura-secondary" />}
            />
          </div>
        </SettingSection>

        {/* Profile Info */}
        <SettingSection icon={<UserIcon />} title="Security & Profile">
          <div className="grid grid-cols-2 gap-8">
            <div>
              <p className="text-xs text-gray-500 mb-1">Authenticated via</p>
              <div className="flex items-center gap-2 text-sm font-medium">
                 <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" /> 
                 Firebase Secure Auth
              </div>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Connected Email</p>
              <p className="text-sm font-medium">{user?.email}</p>
            </div>
          </div>
        </SettingSection>

        <SettingSection icon={<Cpu />} title="Privacy Controls">
           <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-red-500">Delete All Conversations</p>
                <p className="text-xs text-gray-500">This will permanently remove all your past sessions with Aura.</p>
              </div>
              <button 
                onClick={() => {
                  if(window.confirm('Are you sure you want to delete all history? This cannot be undone.')) {
                    clearHistory();
                  }
                }}
                className="px-4 py-2 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-all text-xs font-bold rounded-xl border border-red-500/20"
              >
                Clear All History
              </button>
           </div>
        </SettingSection>
      </div>
    </div>
  );
};

const PersonaCard = ({ active, onClick, title, desc, icon }) => (
  <div 
    onClick={onClick}
    className={`p-6 rounded-2xl border-2 cursor-pointer transition-all ${
      active 
      ? 'bg-aura-primary/10 border-aura-primary shadow-[0_0_20px_rgba(0,209,255,0.1)]' 
      : 'bg-white/5 border-transparent hover:border-white/10'
    }`}
  >
    <div className="mb-4">{icon}</div>
    <h3 className="font-bold mb-2">{title}</h3>
    <p className="text-xs text-gray-500 leading-relaxed">{desc}</p>
  </div>
);

const SettingSection = ({ icon, title, children }) => (
  <div className="glass-morphism p-8">
    <div className="flex items-center gap-3 mb-6">
      <div className="text-aura-primary">{icon}</div>
      <h2 className="text-lg font-bold">{title}</h2>
    </div>
    {children}
  </div>
);

export default SettingsPage;
