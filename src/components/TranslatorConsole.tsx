import { Languages, Mic, MicOff } from 'lucide-react';
import { useLiveTranslator } from '../live/useLiveTranslator';

const TARGET_LANGUAGES = [
  { code: 'es', label: 'Spanish (es)' },
  { code: 'en', label: 'English (en)' },
  { code: 'pt', label: 'Portuguese (pt)' },
  { code: 'fr', label: 'French (fr)' },
  { code: 'de', label: 'German (de)' },
  { code: 'ja', label: 'Japanese (ja)' },
  { code: 'pl', label: 'Polish (pl)' },
];

export function TranslatorConsole() {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY ?? '';
  const {
    connected,
    targetLang,
    setTargetLang,
    echoTarget,
    setEchoTarget,
    captions,
    error,
    connect,
    disconnect,
  } = useLiveTranslator(apiKey);

  const sourceCaptions = captions.filter((c) => c.kind === 'source');
  const translatedCaptions = captions.filter((c) => c.kind === 'translated');

  return (
    <div style={{ height: '100dvh', display: 'flex', flexDirection: 'column', background: '#050811' }}>
      <header
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '16px 24px',
          borderBottom: '1px solid #1e293b',
          background: '#0b1120',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Languages size={20} color="#38bdf8" />
          <strong>Gemini 4 Live Voice Translator</strong>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 13 }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#cbd5e1' }}>
            <input
              type="checkbox"
              disabled={connected}
              checked={echoTarget}
              onChange={(e) => setEchoTarget(e.target.checked)}
            />
            Echo Target Language
          </label>

          <select
            disabled={connected}
            value={targetLang}
            onChange={(e) => setTargetLang(e.target.value)}
            style={{
              background: '#0f172a',
              color: '#f8fafc',
              border: '1px solid #334155',
              borderRadius: 8,
              padding: '6px 10px',
            }}
          >
            {TARGET_LANGUAGES.map((l) => (
              <option key={l.code} value={l.code}>
                Target: {l.label}
              </option>
            ))}
          </select>
        </div>
      </header>

      <main style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, padding: 20, minHeight: 0 }}>
        <section style={{ background: '#0b1120', border: '1px solid #1e293b', borderRadius: 14, padding: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <strong style={{ fontSize: 13, color: '#38bdf8' }}>INPUT SPEECH TRANSCRIPTION</strong>
          <div style={{ flex: 1, overflowY: 'auto', fontSize: 14, lineHeight: 1.6, color: '#cbd5e1' }}>
            {sourceCaptions.length === 0 ? 'Speak naturally in any language...' : sourceCaptions.map((c) => <p key={c.id} style={{ margin: '0 0 8px' }}>{c.text}</p>)}
          </div>
        </section>

        <section style={{ background: '#0b1120', border: '1px solid #1e293b', borderRadius: 14, padding: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <strong style={{ fontSize: 13, color: '#34d399' }}>SIMULTANEOUS TRANSLATION ({targetLang.toUpperCase()})</strong>
          <div style={{ flex: 1, overflowY: 'auto', fontSize: 14, lineHeight: 1.6, color: '#f8fafc' }}>
            {translatedCaptions.length === 0 ? 'Translated speech captions appear in real time...' : translatedCaptions.map((c) => <p key={c.id} style={{ margin: '0 0 8px' }}>{c.text}</p>)}
          </div>
        </section>
      </main>

      {error && <p style={{ color: '#f87171', textAlign: 'center', margin: '0 0 8px', fontSize: 13 }}>{error}</p>}

      <footer style={{ padding: 16, borderTop: '1px solid #1e293b', display: 'flex', justifyContent: 'center' }}>
        <button
          onClick={connected ? disconnect : () => void connect()}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '12px 28px',
            borderRadius: 999,
            border: 'none',
            cursor: 'pointer',
            fontWeight: 700,
            background: connected ? '#ef4444' : '#34d399',
            color: connected ? '#fff' : '#020617',
          }}
        >
          {connected ? <MicOff size={18} /> : <Mic size={18} />}
          {connected ? 'Stop Interpreter' : 'Start Simultaneous Translation'}
        </button>
      </footer>
    </div>
  );
}
