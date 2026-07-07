export type ElevenLabsVoiceRequest = {
  text: string;
  voiceId?: string;
  modelId?: string;
  outputFormat?: string;
  metadata?: Record<string, string>;
};

export function isElevenLabsConfigured() {
  return Boolean(process.env.ELEVENLABS_API_KEY);
}

export function getElevenLabsEnvSummary() {
  return {
    apiKeySet: Boolean(process.env.ELEVENLABS_API_KEY),
    voiceIdSet: Boolean(process.env.ELEVENLABS_VOICE_ID),
  };
}

export async function generateElevenLabsSpeech(_request: ElevenLabsVoiceRequest) {
  throw new Error(
    "ElevenLabs integration skeleton only. Wire voice selection, synthesis, and streaming audio here."
  );
}