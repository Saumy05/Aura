import { createContext, useState, useContext, useEffect, useCallback, useRef } from 'react';
import axios from 'axios';
import io from 'socket.io-client';
import { useAuth } from './AuthContext';

const AssistantContext = createContext();

const SOCKET_URL = 'http://localhost:5001';

export const AssistantProvider = ({ children }) => {
  const { user } = useAuth();
  const [sessions, setSessions] = useState([]);
  const [currentSession, setCurrentSession] = useState(null);
  const [messages, setMessages] = useState([]);
  const [socket, setSocket] = useState(null);
  const [isAssistantTyping, setIsAssistantTyping] = useState(false);
  const [currentSentiment, setCurrentSentiment] = useState('neutral');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [currentSpeechText, setCurrentSpeechText] = useState('');
  const [currentVideoUrl, setCurrentVideoUrl] = useState(null);
  
  const audioRef = useRef(null);

  // Initialize Socket
  useEffect(() => {
    if (user) {
      const newSocket = io(SOCKET_URL);
      setSocket(newSocket);

      newSocket.on('receive_message', (msg) => {
        setMessages(prev => [...prev, msg]);
        setIsAssistantTyping(false);
        if (msg.sentiment) setCurrentSentiment(msg.sentiment);
        
        // Clear previous video for new message
        setCurrentVideoUrl(null);

        // Handle commands if any
        if (msg.command) {
          executeClientCommand(msg.command);
        }
        
        // TTS logic: Prefer High-Quality Audio URL if available
        if (msg.audioUrl) {
          playAudio(msg.audioUrl, msg.message);
        } else {
          speak(msg.message);
        }
      });

      newSocket.on('video_ready', ({ videoUrl }) => {
        console.log("High fidelity video received:", videoUrl);
        setCurrentVideoUrl(videoUrl);
      });

      newSocket.on('session_updated', ({ sessionId, newTitle }) => {
        setSessions(prev => prev.map(s => s._id === sessionId ? { ...s, sessionTitle: newTitle } : s));
      });

      return () => newSocket.close();
    }
  }, [user]);


  const executeClientCommand = (command) => {
    switch (command) {
      case 'OPEN_YOUTUBE':
        window.open('https://youtube.com', '_blank');
        break;
      case 'OPEN_GOOGLE':
        window.open('https://google.com', '_blank');
        break;
      case 'GET_TIME':
        speak(`The current time is ${new Date().toLocaleTimeString()}`);
        break;
      default:
        break;
    }
  };

  const stopSpeaking = () => {
    // Stop browser TTS
    window.speechSynthesis.cancel();
    
    // Stop high-quality audio
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    
    setIsSpeaking(false);
    setCurrentSpeechText('');
  };

  const playAudio = (url, text) => {
    stopSpeaking();
    setCurrentSpeechText(text);

    const audio = new Audio(url);
    audioRef.current = audio;

    audio.onplay = () => setIsSpeaking(true);
    audio.onended = () => {
      setIsSpeaking(false);
      setCurrentSpeechText('');
    };
    audio.onerror = (e) => {
      console.error("Audio Playback Error:", e);
      speak(text); // Fallback to browser TTS if audio fails
    };

    audio.play().catch(err => {
      console.log("Audio play blocked by browser. Falling back to TTS.");
      speak(text);
    });
  };

  const speak = (text) => {
    if (!('speechSynthesis' in window)) return;

    const runSpeech = () => {
      window.speechSynthesis.cancel();
      setCurrentSpeechText(text);

      const utterance = new SpeechSynthesisUtterance(text);
      const voices = window.speechSynthesis.getVoices();
      
      const preferredVoice = voices.find(v => 
        (v.name.includes('Google') || v.name.includes('Natural') || v.name.includes('Premium')) && 
        (v.lang.startsWith('hi') || v.lang.includes('Hindi'))
      ) || voices.find(v => v.lang.startsWith('hi')) || voices.find(v => v.lang.startsWith('en'));

      if (preferredVoice) utterance.voice = preferredVoice;
      
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => {
        setIsSpeaking(false);
        setCurrentSpeechText('');
      };
      
      utterance.rate = 0.9;
      utterance.pitch = 1.25;
      window.speechSynthesis.speak(utterance);
    };

    if (window.speechSynthesis.getVoices().length === 0) {
      window.speechSynthesis.onvoiceschanged = runSpeech;
    } else {
      runSpeech();
    }
  };

  const fetchSessions = useCallback(async () => {
    try {
      const { data } = await axios.get('/api/assistant/sessions');
      setSessions(data);
    } catch (err) {
      console.error(err);
    }
  }, []);

  const createNewSession = async (title) => {
    try {
      const { data } = await axios.post('/api/assistant/sessions', { title });
      setSessions(prev => [data, ...prev]);
      setCurrentSession(data);
      setMessages([]);
      if (socket) socket.emit('join_session', data._id);
      return data;
    } catch (err) {
      console.error(err);
    }
  };

  const selectSession = async (session) => {
    setCurrentSession(session);
    try {
      const { data } = await axios.get(`/api/assistant/history/${session._id}`);
      setMessages(data);
      if (socket) socket.emit('join_session', session._id);
    } catch (err) {
      console.error(err);
    }
  };

  const sendMessage = async (text) => {
    if (!socket || !text.trim()) return;

    let targetSession = currentSession;
    if (!targetSession) {
      targetSession = await createNewSession('New Conversation');
    }

    if (targetSession) {
      setIsAssistantTyping(true);
      socket.emit('send_message', {
        sessionId: targetSession._id,
        message: text,
        userId: user._id
      });
      setMessages(prev => [...prev, { role: 'user', message: text, timestamp: new Date() }]);
    }
  };

  const clearHistory = async () => {
    try {
      await axios.delete('/api/assistant/sessions');
      setSessions([]);
      setCurrentSession(null);
      setMessages([]);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <AssistantContext.Provider value={{
      sessions,
      currentSession,
      messages,
      isAssistantTyping,
      fetchSessions,
      createNewSession,
      selectSession,
      sendMessage,
      clearHistory,
      speak,
      playAudio,
      stopSpeaking,
      isSpeaking,
      currentSpeechText,
      currentSentiment,
      currentVideoUrl
    }}>

      {children}
    </AssistantContext.Provider>
  );
};

export const useAssistant = () => useContext(AssistantContext);

