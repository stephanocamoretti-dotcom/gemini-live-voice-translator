<p align="right">
  <a href="./README.es.md">🇪🇸 Leer en Español</a>
</p>

<p align="center">
  <img src="./assets/banner.svg" alt="Gemini Live Voice Translator Banner" width="100%" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Gemini_4-Live_Translate-38BDF8?style=for-the-badge&logo=google&logoColor=white" alt="Gemini 4 Live Translate" />
  <img src="https://img.shields.io/badge/Audio-16kHz_to_24kHz_PCM-34D399?style=for-the-badge" alt="PCM Audio" />
  <img src="https://img.shields.io/badge/React_19-TypeScript-3178C6?style=for-the-badge&logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/License-MIT-F59E0B?style=for-the-badge" alt="MIT License" />
</p>

# gemini-live-voice-translator

A **real-time simultaneous speech-to-speech interpreter** built with **React 19**, **TypeScript**, and **`gemini-4-live-translate`** (`@google/genai`). Unlike turn-based assistants that wait for pauses, `gemini-4-live-translate` performs **continuous stream processing**—translating spoken audio mid-stream into natural 24kHz voice with dual live captions.

---

## Why Continuous Stream Translation Matters

<p align="center">
  <img src="./assets/continuous-translation.svg" alt="Turn-Based vs Continuous Stream Translation" width="100%" />
</p>

---

## Streaming Interpreter Architecture

```mermaid
flowchart LR
    Mic["Mic 16kHz PCM AudioWorklet"] -->|"realtimeInput"| Live["gemini-4-live-translate WSS"]
    Live -->|"translationConfig"| Out["24kHz Translated Voice + Captions"]
    Out --> Speaker["PcmPlayer24k"]
    Out --> UI["Dual-Column Transcript Console"]
```

---

## Quick Start

```bash
git clone https://github.com/stephanocamoretti-dotcom/gemini-live-voice-translator.git
cd gemini-live-voice-translator
npm install
cp .env.example .env
# Add VITE_GEMINI_API_KEY (or fetch an Ephemeral Token from gemini-live-ephemeral-broker)
npm run dev
```

---

## Scaling Ideas for Production

1. **Ephemeral Token Auth**: Pair this client with `gemini-live-ephemeral-broker` to lock `translationConfig` or allow client-selected `targetLanguageCode` via `lock_additional_fields: []`.
2. **Domain Glossary via `systemInstruction`**: Inject brand, medical, or SaaS terminology into `systemInstruction` so technical terms translate consistently.
3. **Bilingual SIP / WhatsApp Support Desks**: Route inbound international calls into two parallel `gemini-4-live-translate` sessions for live agent-to-customer interpretation.

---

## References

- [Live Translation with Gemini Live API (`gemini-4-live-translate`) — Google AI Studio](https://aistudio.google.com/docs/live-api/live-translate)
- [Ephemeral Tokens in Live API — Google AI Studio](https://aistudio.google.com/docs/live-api/ephemeral-tokens)
- [Gemini Live API Overview — Google AI for Developers](https://ai.google.dev/gemini-api/docs/live)
