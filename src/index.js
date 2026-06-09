import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

// Find the root element in public/index.html
const container = document.getElementById('root');
if (!container) {
  throw new Error('Root element not found in index.html');
}

// Use ReactDOM.render (React 17 compatible)
ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  container
);
