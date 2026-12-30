import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import LandingPage from './LandingPage';

const root = document.getElementById('root');
const page = <React.StrictMode><LandingPage /></React.StrictMode>;
if (root.hasChildNodes()) hydrateRoot(root, page);
else createRoot(root).render(page);
