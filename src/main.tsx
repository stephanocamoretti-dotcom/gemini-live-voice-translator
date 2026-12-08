import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { TranslatorConsole } from './components/TranslatorConsole';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <TranslatorConsole />
  </StrictMode>
);
