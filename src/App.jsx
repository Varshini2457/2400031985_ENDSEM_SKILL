// src/App.jsx
import React from 'react';
import LoginForm from './components/LoginForm';
import RegistrationForm from './components/RegistrationForm';

const App = () => {
  return (
    <div style={{ maxWidth: 520, margin: '40px auto', fontFamily: 'system-ui, sans-serif' }}>
      <LoginForm />
      <div style={{ height: 24 }} />
      <RegistrationForm />
    </div>
  );
};

export default App;
