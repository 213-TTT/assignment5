import React from 'react';
import { createRoot } from 'react-dom/client';
import Resume from './pages/Resume.jsx';
import './styles.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Resume />
  </React.StrictMode>
);
