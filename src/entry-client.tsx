import { StrictMode } from 'react';
import { hydrateRoot } from 'react-dom/client';
import './index.css';
import { App } from './App';

document.documentElement.classList.add('reveal-ready');

hydrateRoot(
  document.getElementById('root')!,
  <StrictMode>
    <App pathname={window.location.pathname} />
  </StrictMode>
);
