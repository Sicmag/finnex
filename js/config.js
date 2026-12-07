// config.js
// Configuración central de FINNEX. Luci usa Groq como motor principal y Gemini como respaldo.

const CONFIG = {
  // ============ SUPABASE ============
  SUPABASE_URL: "https://qoyfgxqsswlzpiriidwy.supabase.co",
  // La anon key de Supabase es pública por diseño; protege los datos mediante RLS.
  SUPABASE_ANON_KEY: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFveWZneHFzc3dsenBpcmlpZHd5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTEzMzUzMTIsImV4cCI6MjEwNjkxMTMxMn0.Ml2Qpfd3ct6du_QdV5CfSFvHCAuIil0xo8r84wEPHiw",

  // ============ GROQ: MOTOR PRINCIPAL DE LUCI ============
  // Pega aquí tu clave de https://console.groq.com/keys
  GROQ_API_KEY: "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",
  URL_GROQ: "https://api.groq.com/openai/v1/chat/completions",
  MODELO_GROQ: "llama-3.3-70b-versatile",

  // ============ GEMINI: MOTOR DE RESPALDO DE LUCI ============
  // Pega aquí una clave NUEVA creada en Google AI Studio.
  GEMINI_API_KEY: "AQ.Ab8RN6KvtiC97zEHGHjTeMjD66Jd61egrnJreyGvRC5YBnCkdw",
  URL_GEMINI: "https://generativelanguage.googleapis.com/v1beta/models/",
  MODELO_GEMINI: "gemini-3.5-flash-lite",

  // ============ ELEVENLABS: SOLO VOZ DE SALIDA (OPCIONAL) ============
  // Pega aquí una clave NUEVA de ElevenLabs si deseas conservar la voz.
  ELEVENLABS_API_KEY: "sk_0e9bd3b999b10008cfdcdf487a396ceff8cbec758cb6fd7a",
  ELEVENLABS_VOICE_ID: "EXAVITQu4vr4xnSDxMaL",
  ELEVENLABS_MODEL: "eleven_multilingual_v2",

  // ============ ASISTENTE ============
  ASISTENTE_NOMBRE: "Luci",
  ASISTENTE_ROL: "Asistente virtual de NexusPay",
  ASISTENTE_AVATAR: "💜",
  ASISTENTE_SALUDO: "Hola! Soy Luci, tu asistente de FINNEX. ¿En qué te ayudo hoy?",
};
