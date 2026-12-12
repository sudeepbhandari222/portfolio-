import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import '@fontsource/inter-tight/latin-300.css';
import '@fontsource/inter-tight/latin-400.css';
import '@fontsource/inter-tight/latin-500.css';
import '@fontsource/inter-tight/latin-800.css';
import '@fontsource/inter-tight/latin-900.css';
import '@fontsource/instrument-serif/latin-400.css';
import '@fontsource/instrument-serif/latin-400-italic.css';
import '@fontsource/jetbrains-mono/latin-500.css';
import './styles.css';

// Render exact Instrument Serif italic "S." monogram to the browser tab favicon
Promise.all([
  document.fonts.load('italic 400 46px "Instrument Serif"'),
  document.fonts.load('400 46px "Instrument Serif"'),
]).then(() => {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const g = c.getContext('2d');
  if (!g) return;
  g.fillStyle = '#0a0a0b';
  g.beginPath();
  g.roundRect(0, 0, 64, 64, 14);
  g.fill();

  g.textBaseline = 'alphabetic';
  g.font = 'italic 400 46px "Instrument Serif"';
  const sw = g.measureText('S').width;
  g.font = '400 46px "Instrument Serif"';
  const dw = g.measureText('.').width;
  const x = (64 - (sw + dw)) / 2;

  g.font = 'italic 400 46px "Instrument Serif"';
  g.fillStyle = '#f4f4f6';
  g.fillText('S', x, 47);

  g.font = '400 46px "Instrument Serif"';
  g.fillStyle = '#777777';
  g.fillText('.', x + sw, 47);

  const link = document.querySelector("link[rel~='icon']") || document.createElement('link');
  link.rel = 'icon';
  link.type = 'image/png';
  link.href = c.toDataURL('image/png');
  document.head.appendChild(link);
});

createRoot(document.getElementById('root')).render(<App />);
