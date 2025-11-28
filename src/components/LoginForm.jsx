// src/components/LoginForm.jsx
import React from 'react';
import useForm from '../hooks/useForm';
import InputField from './InputField';

const LoginForm = () => {
  const initialValues = { email: '', password: '' };

  const onSubmit = (data) => {
    console.log('Login Data:', data);
    // Simulate auth call here
  };

  const { values, handleChange, handleSubmit, reset } = useForm(initialValues, onSubmit);

  return (
    <form onSubmit={handleSubmit} style={{ border: '1px solid #ddd', padding: 16, borderRadius: 8 }}>
      <h2 style={{ marginTop: 0 }}>Login</h2>

      <InputField
        label="Email"
        name="email"
        value={values.email}
        onChange={handleChange}
        placeholder="student@example.com"
      />

      <InputField
        label="Password"
        type="password"
        name="password"
        value={values.password}
        onChange={handleChange}
        placeholder="Enter password"
      />

      <div style={{ display: 'flex', gap: 8 }}>
        <button type="submit">Login</button>
        <button type="button" onClick={reset}>Reset</button>
      </div>
    </form>
  );
};

export default LoginForm;
