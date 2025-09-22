import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';
import './styles/index.css';

// Import Amplify and the configuration file
import { Amplify } from 'aws-amplify';
import outputs from '../amplify_outputs.json';

// Import the Amplify UI styles
import '@aws-amplify/ui-react/styles.css';

// Configure Amplify
Amplify.configure(outputs);

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);