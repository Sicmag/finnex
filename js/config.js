/ CONFIGURACIÓN CENTRAL DE FINNEX - LUCI
// Cerebro: Google Gemini
// Voz: ElevenLabs (opcional)

const CONFIG = {
  // SUPABASE
  SUPABASE_URL: "https://qoyfgxqsswlzpiriidwy.supabase.co",
  SUPABASE_ANON_KEY: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFveWZneHFzc3dsenBpcmlpZHd5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTEzMzUzMTIsImV4cCI6MjEwNjkxMTMxMn0.Ml2Qpfd3ct6du_QdV5CfSFvHCAuIil0xo8r84wEPHiw",

  // GOOGLE GEMINI
  GEMINI_API_KEY: "PEGA_AQUI_TU_NUEVA_CLAVE_GEMINI",
  MODELO_GEMINI: "gemini-3.5-flash-lite",
  URL_GEMINI: "https://generativelanguage.googleapis.com/v1beta/models/",

  // VOZ DE LUCI (opcional)
  ELEVENLABS_API_KEY: "sk_0e9bd3b999b10008cfdcdf487a396ceff8cbec758cb6fd7a",
  ELEVENLABS_VOICE_ID: "EXAVITQu4vr4xnSDxMaL",
  ELEVENLABS_MODEL: "eleven_multilingual_v2",

  // IDENTIDAD DE LUCI
  ASISTENTE_NOMBRE: "Luci",
  ASISTENTE_ROL: "Asistente virtual de NexusPay",
  ASISTENTE_AVATAR: "💜",
  ASISTENTE_SALUDO:
    "¡Hola! Soy Luci, tu asistente de FINNEX. ¿En qué te ayudo hoy?"
};
