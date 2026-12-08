<p align="right">
  <a href="./README.md">🇺🇸 Read in English</a>
</p>

<p align="center">
  <img src="./assets/banner.svg" alt="Banner de Gemini Live Voice Translator" width="100%" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Gemini_4-Live_Translate-38BDF8?style=for-the-badge&logo=google&logoColor=white" alt="Gemini 4 Live Translate" />
  <img src="https://img.shields.io/badge/Audio-16kHz_a_24kHz_PCM-34D399?style=for-the-badge" alt="Audio PCM" />
  <img src="https://img.shields.io/badge/React_19-TypeScript-3178C6?style=for-the-badge&logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/License-MIT-F59E0B?style=for-the-badge" alt="Licencia MIT" />
</p>

# gemini-live-voice-translator

**Intérprete simultáneo de voz a voz en tiempo real** construido con **React 19**, **TypeScript** y **`gemini-4-live-translate`** (`@google/genai`). A diferencia de los asistentes por turnos que esperan pausas, `gemini-4-live-translate` realiza **procesamiento continuo de flujo**, traduciendo el habla sobre la marcha a voz natural de 24 kHz con subtítulos bilingües en vivo.

---

## Por qué importa la traducción de flujo continuo

<p align="center">
  <img src="./assets/continuous-translation.svg" alt="Traductor por turnos vs Flujo continuo" width="100%" />
</p>

---

## Arquitectura del Intérprete

```mermaid
flowchart LR
    Mic["Micrófono 16kHz AudioWorklet"] -->|"realtimeInput"| Live["gemini-4-live-translate WSS"]
    Live -->|"translationConfig"| Out["Voz Traducida 24kHz + Subtítulos"]
    Out --> Speaker["PcmPlayer24k"]
    Out --> UI["Consola Dual de Transcripción"]
```

---

## Inicio rápido

```bash
git clone https://github.com/stephanocamoretti-dotcom/gemini-live-voice-translator.git
cd gemini-live-voice-translator
npm install
cp .env.example .env
# Agrega VITE_GEMINI_API_KEY (o usa gemini-live-ephemeral-broker en producción)
npm run dev
```

---

## Ideas de escalado para producción

1. **Autenticación con Tokens Efímeros**: Combínalo con `gemini-live-ephemeral-broker` para emitir credenciales temporales desde tu servidor.
2. **Glosario de marca en `systemInstruction`**: Inyecta términos técnicos o de producto para asegurar traducciones consistentes en demos y soporte.
3. **Mesas de ayuda bilingües por SIP / WhatsApp**: Conecta dos sesiones paralelas de `gemini-4-live-translate` para interpretación en tiempo real entre agente y cliente.

---

## Referencias

- [Traducción en vivo con Gemini Live API (`gemini-4-live-translate`) — Google AI Studio](https://aistudio.google.com/docs/live-api/live-translate)
- [Tokens Efímeros en Live API — Google AI Studio](https://aistudio.google.com/docs/live-api/ephemeral-tokens)
- [Resumen oficial de Gemini Live API — Google AI for Developers](https://ai.google.dev/gemini-api/docs/live)
