import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { RouterProvider } from './lib/router.jsx';
import { ServicesProvider } from './lib/services.jsx';
import { SettingsProvider } from './lib/settings.jsx';
import { ASSET } from './lib/env.js';
import './styles.css';
import './launch.css';

// the logo artwork doubles as the mask for the running-gradient overlay
document.documentElement.style.setProperty('--logo', `url("${new URL(ASSET('logo-mark.png'), window.location.href).href}")`);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider>
      <SettingsProvider>
        <ServicesProvider>
          <App />
        </ServicesProvider>
      </SettingsProvider>
    </RouterProvider>
  </StrictMode>
);
