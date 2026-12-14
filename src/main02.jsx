import React from 'react';
import { createRoot } from 'react-dom/client';
import Works from './pages/Works.jsx';
import './styles.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Works />
  </React.StrictMode>
);
