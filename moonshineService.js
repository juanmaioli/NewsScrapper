import { TextToSpeech } from '@moonshine-ai/moonshine-wasm';

const ttsCache = new Map();

// Mapeo amigable de nombres de voces
const VOICE_MAP = {
  'em_santa': 'kokoro_em_santa',
  'em_alex': 'kokoro_em_alex',
  'ef_dora': 'kokoro_ef_dora',
  'kokoro_em_santa': 'kokoro_em_santa',
  'kokoro_em_alex': 'kokoro_em_alex',
  'kokoro_ef_dora': 'kokoro_ef_dora',
  'piper_es_MX-ald-medium': 'piper_es_MX-ald-medium',
  'piper_es_MX-claude-high': 'piper_es_MX-claude-high'
};

const DEFAULT_VOICE = 'kokoro_em_santa';

export const AVAILABLE_VOICES = [
  { id: 'kokoro_em_santa', value: 'kokoro_em_santa', label: '🎅 Santa (Kokoro)' },
  { id: 'kokoro_em_alex', value: 'kokoro_em_alex', label: '👨 Alex (Kokoro)' },
  { id: 'kokoro_ef_dora', value: 'kokoro_ef_dora', label: '👩 Dora (Kokoro)' },
  { id: 'piper_es_MX-ald-medium', value: 'piper_es_MX-ald-medium', label: '🎙️ Ald (Piper MX)' },
  { id: 'piper_es_MX-claude-high', value: 'piper_es_MX-claude-high', label: '🎙️ Claude (Piper MX)' }
];

function normalizeVoice(voice) {
  if (!voice) return DEFAULT_VOICE;
  return VOICE_MAP[voice] || voice;
}

function floatTo16BitPCM(float32Array) {
  const buffer = Buffer.alloc(float32Array.length * 2);
  for (let i = 0; i < float32Array.length; i++) {
    const s = Math.max(-1, Math.min(1, float32Array[i]));
    buffer.writeInt16LE(s < 0 ? s * 0x8000 : s * 0x7FFF, i * 2);
  }
  return buffer;
}

function createWavHeader(dataLength, sampleRate = 24000, numChannels = 1) {
  const header = Buffer.alloc(44);
  header.write('RIFF', 0);
  header.writeUInt32LE(dataLength + 36, 4);
  header.write('WAVE', 8);
  header.write('fmt ', 12);
  header.writeUInt32LE(16, 16); // Subchunk1Size
  header.writeUInt16LE(1, 20);  // PCM
  header.writeUInt16LE(numChannels, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(sampleRate * numChannels * 2, 28);
  header.writeUInt16LE(numChannels * 2, 32);
  header.writeUInt16LE(16, 34); // 16 bits
  header.write('data', 36);
  header.writeUInt32LE(dataLength, 40);
  return header;
}

export async function getSynthesizer(rawVoice) {
  const voiceId = normalizeVoice(rawVoice);
  if (ttsCache.has(voiceId)) {
    return ttsCache.get(voiceId);
  }

  console.log(`🎙️ [Moonshine Voice] Inicializando y descargando modelo para voz: ${voiceId}...`);
  const tts = new TextToSpeech().language('es').voice(voiceId);
  await tts.load();
  console.log(`✅ [Moonshine Voice] Modelo cargado exitosamente: ${voiceId}`);
  ttsCache.set(voiceId, tts);
  return tts;
}

export async function synthesizeText(text, rawVoice) {
  const tts = await getSynthesizer(rawVoice);
  const result = tts.synthesize(text);
  const pcmBuffer = floatTo16BitPCM(result.audio);
  const header = createWavHeader(pcmBuffer.length, result.sampleRate);
  return {
    wavBuffer: Buffer.concat([header, pcmBuffer]),
    sampleRate: result.sampleRate
  };
}

export async function synthesizeMultipleSentences(sentences, rawVoice) {
  const tts = await getSynthesizer(rawVoice);
  const pcmBuffers = [];
  let sampleRate = 24000;

  for (const sentence of sentences) {
    if (!sentence || sentence.trim().length === 0) continue;
    try {
      const result = tts.synthesize(sentence);
      sampleRate = result.sampleRate || sampleRate;
      pcmBuffers.push(floatTo16BitPCM(result.audio));
    } catch (err) {
      console.error(`⚠️ [Moonshine Voice] Error al sintetizar oración: "${sentence}":`, err.message);
    }
  }

  if (pcmBuffers.length === 0) {
    throw new Error('No se pudo generar ningún fragmento de audio con Moonshine Voice.');
  }

  const fullPcm = Buffer.concat(pcmBuffers);
  const header = createWavHeader(fullPcm.length, sampleRate);
  return {
    wavBuffer: Buffer.concat([header, fullPcm]),
    sampleRate
  };
}
