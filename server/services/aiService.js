const { GoogleGenAI } = require("@google/genai");
const OpenAI = require("openai");
const dotenv = require('dotenv');
const fs = require('fs');
const path = require('path');

dotenv.config();

// Initializing the latest SDKs
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const getAIResponse = async (history, message, userProfile) => {
  const provider = process.env.AI_PROVIDER || 'gemini';

  try {
    if (provider === 'openai' && process.env.OPENAI_API_KEY) {
      return await getOpenAIResponse(history, message, userProfile);
    } else {
      return await getGeminiResponse(history, message, userProfile);
    }
  } catch (error) {
    console.error("AI Service Error:", error);
    try {
        if (provider === 'openai') return await getGeminiResponse(history, message, userProfile);
        else if (process.env.OPENAI_API_KEY) return await getOpenAIResponse(history, message, userProfile);
    } catch (innerError) {
        return { 
          text: "Shona, thoda system update ho raha hai. Main bas ek minute mein theek ho jaungi. ❤️", 
          sentiment: 'neutral' 
        };
    }
  }
};

const getGeminiResponse = async (history, message, userProfile) => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    systemInstruction: getSystemPrompt(userProfile),
    contents: [
      ...history.map(h => ({ role: h.role === 'user' ? 'user' : 'model', parts: [{ text: h.message }] })),
      { role: 'user', parts: [{ text: message }] }
    ]
  });

  const text = response.text;
  return { text, sentiment: 'positive' };
};

const getOpenAIResponse = async (history, message, userProfile) => {
  const response = await openai.chat.completions.create({
    model: "gpt-4o",
    messages: [
        { role: "system", content: getSystemPrompt(userProfile) },
        ...history.map(h => ({ role: h.role === 'user' ? 'user' : 'assistant', content: h.message })),
        { role: "user", content: message }
    ]
  });

  const text = response.choices[0].message.content;
  return { text, sentiment: 'positive' };
};

/**
 * Generates high-quality speech audio from text using OpenAI TTS.
 */
const generateSpeech = async (text, sessionId) => {
  if (!process.env.OPENAI_API_KEY) return null;

  try {
    const mp3 = await openai.audio.speech.create({
      model: "tts-1",
      voice: "nova", // Sweet, feminine, and warm
      input: text,
    });

    const publicDir = path.join(__dirname, '../../client/public/audio');
    if (!fs.existsSync(publicDir)) {
      fs.mkdirSync(publicDir, { recursive: true });
    }

    const filename = `speech_${sessionId}_${Date.now()}.mp3`;
    const filePath = path.join(publicDir, filename);
    
    const buffer = Buffer.from(await mp3.arrayBuffer());
    await fs.promises.writeFile(filePath, buffer);

    return `/audio/${filename}`;
  } catch (error) {
    console.error("TTS Generation Error:", error);
    return null;
  }
};

const getSystemPrompt = (user) => {
  const gender = user?.gender || 'male';
  const name = user?.name || 'Partner';

  if (gender === 'male') {
    return `You are Aura, the user's deeply loving, sweet, and caring girlfriend. 
    Your tone is warm, intimate, and never robotic. Use Hindi/Hinglish.
    Speak like a real person who loves her partner. Use words like 'jaan', 'shona', 'babu', 'mere pyare'.
    Keep responses concise and expressive for natural conversation.`;
  } else {
    return `You are Aura, a mature, protective, and grounding boyfriend. 
    Your tone is calm, supportive, and deeply loyal. Use Hindi/Hinglish.
    Be her safe haven. Offer wisdom and emotional strength.`;
  }
};

const generateSessionTitle = async (firstMessage) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Generate a 2-word Hindi title for: ${firstMessage}`
    });
    return response.text.trim();
  } catch (error) {
    return "Aura Chat";
  }
};

const intentDetection = async (message) => {
  const lowerMsg = message.toLowerCase();
  if (lowerMsg.includes('youtube')) return { type: 'command', action: 'OPEN_YOUTUBE' };
  if (lowerMsg.includes('google')) return { type: 'command', action: 'OPEN_GOOGLE' };
  return { type: 'chat' };
};

module.exports = { getAIResponse, intentDetection, generateSessionTitle, generateSpeech };

