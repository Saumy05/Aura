import { useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, MicOff, Send, MessageSquare, Cpu } from 'lucide-react';
import { useAssistant } from '../context/AssistantContext';
import useVoiceRecognition from '../hooks/useVoiceRecognition';
import Avatar from '../components/Avatar';

const DashboardPage = () => {
  const { 
    messages, 
    sendMessage, 
    currentSession, 
    createNewSession, 
    isAssistantTyping,
    currentSentiment,
    isSpeaking,
    currentSpeechText,
    currentVideoUrl
  } = useAssistant();
  
  const scrollRef = useRef(null);
  
  const { 
    isListening, 
    transcript, 
    startListening, 
    stopListening 
  } = useVoiceRecognition();

  useEffect(() => {
    if (!currentSession) {
      createNewSession('New Conversation');
    }
  }, [currentSession, createNewSession]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleManualSubmit = (e) => {
    e.preventDefault();
    const input = e.target.elements.message.value;
    if (input.trim()) {
      sendMessage(input);
      e.target.reset();
    }
  };

  return (
    <div className="h-screen flex flex-col bg-aura-dark relative overflow-hidden">
      {/* Background Sentiment Glow */}
      <div 
        className="absolute inset-0 opacity-10 blur-[150px] transition-all duration-1000"
        style={{ 
          background: currentSentiment === 'positive' ? '#00FF94' : currentSentiment === 'negative' ? '#FF3D00' : '#00D1FF' 
        }}
      />

      <div className="flex-1 overflow-hidden flex flex-col max-w-5xl mx-auto w-full p-6 z-10">
        
        {/* Living AI Avatar Character */}
        <div className="flex flex-col items-center justify-center mb-8 relative">
          <Avatar 
            sentiment={currentSentiment} 
            isListening={isListening} 
            isSpeaking={isSpeaking} 
            currentVideoUrl={currentVideoUrl}
          />

          
          {/* Live Captions Overlay */}
          <AnimatePresence>
            {isSpeaking && currentSpeechText && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="absolute bottom-[-20px] bg-black/60 backdrop-blur-xl px-6 py-2 rounded-full border border-aura-primary/30 max-w-[80%] text-center"
              >
                <p className="text-sm font-medium text-aura-primary animate-pulse-slow">
                  {currentSpeechText}
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {isAssistantTyping && (
             <motion.p 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               className="text-xs font-mono text-aura-primary tracking-[0.2em] uppercase mt-[-40px]"
             >
               Analyzing Neural Patterns...
             </motion.p>
          )}
        </div>

        {/* Chat History Container */}
        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto space-y-4 pr-4 custom-scrollbar"
        >
          {messages.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-center opacity-50">
              <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-4">
                <MessageSquare className="text-aura-primary" size={40} />
              </div>
              <p className="text-lg text-gray-400">Speak or type to begin your session</p>
              <p className="text-sm text-gray-600">"Hey Aura, what time is it?"</p>
            </div>
          )}

          {messages.map((msg, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[80%] p-4 rounded-2xl ${
                msg.role === 'user' 
                ? 'bg-gradient-aura text-white rounded-tr-none' 
                : 'glass-morphism text-gray-100 rounded-tl-none border-aura-primary/20'
              }`}>
                <p className="text-[10px] uppercase font-bold mb-1 opacity-60 tracking-widest">
                  {msg.role === 'user' ? 'YOU' : 'AURA'}
                </p>
                <p className="leading-relaxed">{msg.message}</p>
                <p className="text-[10px] mt-2 opacity-40">
                  {new Date(msg.timestamp).toLocaleTimeString()}
                </p>
              </div>
            </motion.div>
          ))}

          {isAssistantTyping && (
            <div className="flex justify-start">
              <div className="glass-morphism p-4 rounded-2xl rounded-tl-none">
                <div className="flex gap-1">
                  <span className="w-1.5 h-1.5 bg-aura-primary rounded-full animate-bounce" />
                  <span className="w-1.5 h-1.5 bg-aura-primary rounded-full animate-bounce delay-100" />
                  <span className="w-1.5 h-1.5 bg-aura-primary rounded-full animate-bounce delay-200" />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Voice Feedback Waveform */}
        <AnimatePresence>
          {isListening && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 60 }}
              exit={{ opacity: 0, height: 0 }}
              className="flex items-center justify-center gap-1"
            >
              {[...Array(12)].map((_, i) => (
                <div 
                  key={i}
                  className="w-1.5 bg-aura-primary rounded-full"
                  style={{ 
                    height: Math.random() * 40 + 10 + 'px',
                    animation: `wave 0.5s ease-in-out infinite alternate`,
                    animationDelay: `${i * 0.1}s`
                  }}
                />
              ))}
              <span className="ml-4 text-aura-primary font-mono text-sm animate-pulse">LISTENING...</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Input Controls */}
        <div className="pt-4 border-t border-white/5">
          <div className="flex items-center gap-4">
            <button 
              onClick={isListening ? stopListening : startListening}
              className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-300 relative group ${
                isListening 
                ? 'bg-red-500 shadow-[0_0_20px_rgba(239,68,68,0.4)]' 
                : 'bg-white/5 hover:bg-white/10'
              }`}
            >
              {isListening ? <MicOff className="text-white" /> : <Mic className="text-aura-primary" />}
              {!isListening && <div className="absolute inset-0 border border-aura-primary/0 group-hover:border-aura-primary/50 rounded-2xl transition-all" />}
            </button>

            <form onSubmit={handleManualSubmit} className="flex-1 flex gap-2">
              <input 
                name="message"
                type="text" 
                placeholder={isListening ? "Transcript: " + transcript : "Ask Aura anything..."}
                className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-aura-primary transition-all placeholder:text-gray-600"
                autoComplete="off"
              />
              <button 
                type="submit"
                className="w-14 h-14 bg-gradient-aura rounded-2xl flex items-center justify-center hover:shadow-[0_0_20px_rgba(0,209,255,0.3)] transition-all"
              >
                <Send className="text-white" size={20} />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Ambient background blur */}
      <div className="absolute top-[20%] left-[20%] w-[400px] h-[400px] bg-aura-primary/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[20%] w-[400px] h-[400px] bg-aura-secondary/5 rounded-full blur-[100px] pointer-events-none" />
    </div>
  );
};

export default DashboardPage;
