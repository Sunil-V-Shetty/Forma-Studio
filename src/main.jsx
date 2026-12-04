import React from 'react';
import { createRoot } from 'react-dom/client';
import './base.css';
import FormaStudio from './FormaStudio.jsx';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <FormaStudio />
  </React.StrictMode>,
);
