import { useState, useEffect, useCallback, useRef } from 'react';
import { useAssistant } from '../context/AssistantContext';

const useVoiceRecognition = () => {
  const { stopSpeaking, sendMessage } = useAssistant();
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const recognitionRef = useRef(null);
  const finalTranscriptRef = useRef('');

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition && !recognitionRef.current) {
      const recog = new SpeechRecognition();
      recog.continuous = true;
      recog.interimResults = true;
      recog.lang = 'hi-IN';

      recog.onstart = () => {
        setIsListening(true);
        stopSpeaking();
        finalTranscriptRef.current = '';
        setTranscript('');
      };

      recog.onend = () => {
        setIsListening(false);
      };
      
      recog.onresult = (event) => {
        let interimTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            finalTranscriptRef.current += event.results[i][0].transcript;
          } else {
            interimTranscript += event.results[i][0].transcript;
          }
        }
        setTranscript(finalTranscriptRef.current + interimTranscript);
      };

      recognitionRef.current = recog;
    }
  }, [stopSpeaking]);

  const startListening = useCallback(() => {
    if (recognitionRef.current) {
      finalTranscriptRef.current = '';
      setTranscript('');
      try {
        recognitionRef.current.start();
      } catch (e) {
        console.log("Recognition error:", e);
      }
    }
  }, []);

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      
      // Submit what we have
      setTimeout(() => {
        const textToSubmit = finalTranscriptRef.current || transcript;
        if (textToSubmit.trim()) {
          console.log("Directly Sending Voice Message:", textToSubmit);
          sendMessage(textToSubmit.trim());
          finalTranscriptRef.current = '';
          setTranscript('');
        }
      }, 500);
    }
  }, [sendMessage, transcript]);

  return {
    isListening,
    transcript,
    startListening,
    stopListening
  };
};

export default useVoiceRecognition;
