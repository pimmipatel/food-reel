import React from 'react';
import './App.css';
import './styles/theme.css';
import AppRoutes from './routes/AppRoutes';
import { AuthProvider } from './pages/auth/AuthContext';

function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}

export default App;
