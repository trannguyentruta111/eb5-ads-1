import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Prevent libraries from crashing when trying to overwrite window.fetch
try {
  if (typeof window !== 'undefined' && window.fetch) {
    const originalFetch = window.fetch;
    Object.defineProperty(window, 'fetch', {
      get() { return originalFetch; },
      set() { 
        // Silently ignore or log attempt to overwrite fetch
        console.warn('Prevented an attempt to overwrite window.fetch');
      },
      configurable: true,
      enumerable: true
    });
  }
} catch (e) {
  // If we can't redefine it, we just hope for the best
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
