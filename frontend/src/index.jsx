import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import { ShopProvider } from './Context/ShopContext.jsx';  // Correct import

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ShopProvider> {/* Use ShopProvider instead of ShopContextProvider */}
      <App />
    </ShopProvider>
  </React.StrictMode>
);
