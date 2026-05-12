import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Mic, Shield, Zap, History } from 'lucide-react';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen relative flex flex-col items-center justify-center p-6 text-center overflow-hidden">
      {/* Animated background blobs */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-aura-primary opacity-10 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-aura-secondary opacity-10 rounded-full blur-[120px]" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="z-10 max-w-4xl"
      >
        <h1 className="text-7xl font-bold mb-6 tracking-tight">
          Experience the Future with <span className="text-gradient">Aura</span>
        </h1>
        <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
          The next-generation AI voice assistant. Real-time interaction, futuristic glass design, 
          and seamless command execution.
        </p>

        <div className="flex gap-4 justify-center mb-20">
          <button 
            onClick={() => navigate('/register')}
            className="px-8 py-4 bg-gradient-aura rounded-full font-semibold hover:shadow-[0_0_20px_rgba(0,209,255,0.4)] transition-all duration-300"
          >
            Get Started Free
          </button>
          <button 
            onClick={() => navigate('/login')}
            className="px-8 py-4 glass-morphism font-semibold hover:bg-white/10 transition-all duration-300"
          >
            Sign In
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-left">
          <FeatureCard icon={<Mic />} title="Voice Native" desc="Built for natural voice interaction" />
          <FeatureCard icon={<Zap />} title="Real-time" desc="Instant responses via WebSockets" />
          <FeatureCard icon={<Shield />} title="Secure" desc="JWT based private conversations" />
          <FeatureCard icon={<History />} title="Context" desc="Persistent session memory" />
        </div>
      </motion.div>
    </div>
  );
};

const FeatureCard = ({ icon, title, desc }) => (
  <div className="glass-morphism p-6 hover:translate-y-[-5px] transition-all duration-300">
    <div className="text-aura-primary mb-4">{icon}</div>
    <h3 className="font-bold mb-2">{title}</h3>
    <p className="text-sm text-gray-500">{desc}</p>
  </div>
);

export default LandingPage;
