import { useCallback, useEffect, useRef, useState } from 'react';
import { GoogleGenAI, Modality, type LiveServerMessage } from '@google/genai';
import { PcmPlayer24k, startMic16k } from '../audio/pcmStream';

export interface CaptionLine {
  id: string;
  kind: 'source' | 'translated';
  text: string;
}

export function useLiveTranslator(apiKey: string) {
  const [connected, setConnected] = useState(false);
  const [targetLang, setTargetLang] = useState('es');
  const [echoTarget, setEchoTarget] = useState(true);
  const [captions, setCaptions] = useState<CaptionLine[]>([]);
  const [error, setError] = useState<string | null>(null);

  const sessionRef = useRef<Awaited<ReturnType<GoogleGenAI['live']['connect']>> | null>(null);
  const micRef = useRef<{ stop: () => void } | null>(null);
  const playerRef = useRef<PcmPlayer24k | null>(null);

  const pushCaption = useCallback((kind: 'source' | 'translated', text: string) => {
    if (!text.trim()) return;
    setCaptions((prev) => [
      ...prev.slice(-40),
      { id: `${Date.now()}-${Math.random()}`, kind, text: text.trim() },
    ]);
  }, []);

  const disconnect = useCallback(() => {
    micRef.current?.stop();
    micRef.current = null;
    playerRef.current?.dispose();
    playerRef.current = null;
    sessionRef.current?.close();
    sessionRef.current = null;
    setConnected(false);
  }, []);

  const connect = useCallback(async () => {
    if (!apiKey) {
      setError('Missing VITE_GEMINI_API_KEY (or ephemeral token).');
      return;
    }

    try {
      setError(null);
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: { apiVersion: 'v1beta' },
      });
      const player = new PcmPlayer24k();
      playerRef.current = player;

      const session = await ai.live.connect({
        model: 'gemini-4-live-translate',
        config: {
          responseModalities: [Modality.AUDIO],
          inputAudioTranscription: {},
          outputAudioTranscription: {},
          translationConfig: {
            targetLanguageCode: targetLang,
            echoTargetLanguage: echoTarget,
          },
        } as Record<string, unknown>,
        callbacks: {
          onopen: () => setConnected(true),
          onmessage: (msg: LiveServerMessage) => {
            const sc = msg.serverContent;
            if (!sc) return;
            if (sc.inputTranscription?.text) pushCaption('source', sc.inputTranscription.text);
            if (sc.outputTranscription?.text) pushCaption('translated', sc.outputTranscription.text);

            for (const part of sc.modelTurn?.parts ?? []) {
              if (part.inlineData?.data && part.inlineData.mimeType?.startsWith('audio/pcm')) {
                player.enqueue(part.inlineData.data);
              }
            }
          },
          onerror: (err: ErrorEvent) => setError(err.message || 'Live translate WebSocket error'),
          onclose: () => setConnected(false),
        },
      });

      sessionRef.current = session;
      micRef.current = await startMic16k((b64) => {
        session.sendRealtimeInput({
          audio: { data: b64, mimeType: 'audio/pcm;rate=16000' },
        });
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to start live translator');
      disconnect();
    }
  }, [apiKey, targetLang, echoTarget, pushCaption, disconnect]);

  useEffect(() => () => disconnect(), [disconnect]);

  return {
    connected,
    targetLang,
    setTargetLang,
    echoTarget,
    setEchoTarget,
    captions,
    error,
    connect,
    disconnect,
  };
}
