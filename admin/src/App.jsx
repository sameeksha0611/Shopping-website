import './App.css';
import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AdminLogin from './Pages/Adminhome/AdminLogin';
import AdminPassword from './Pages/Adminhome/AdminPassword';
import ClothesManager from './Pages/Adminhome/ClothesManager';

function App() {
  // Retrieve credentials from local storage or use default values
  const [credentials, setCredentials] = useState(() => {
    const storedCredentials = localStorage.getItem('adminCredentials');
    return storedCredentials ? JSON.parse(storedCredentials) : [
      { username: 'Sameeksha', password: '123' },
      { username: 'Sanika', password: '123' },
      { username: 'Kavish', password: '123' },
    ];
  });

  // Update local storage whenever credentials change
  useEffect(() => {
    localStorage.setItem('adminCredentials', JSON.stringify(credentials));
  }, [credentials]);

  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<AdminLogin credentials={credentials} />} />
          <Route path="/adminpassword" element={<AdminPassword credentials={credentials} setCredentials={setCredentials} />} />
          <Route path="/home" element={<ClothesManager />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
