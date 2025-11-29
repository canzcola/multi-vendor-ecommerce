import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App'; // ⬅️ تأكد من أن هذا المسار صحيح

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
