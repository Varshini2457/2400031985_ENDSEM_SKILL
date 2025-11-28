// src/components/RegistrationForm.jsx
import React from 'react';
import useForm from '../hooks/useForm';
import InputField from './InputField';

const RegistrationForm = () => {
  const initialValues = { name: '', email: '', password: '', rollNo: '' };

  const onSubmit = (data) => {
    console.log('Registration Data:', data);
    // Simulate registration call here
  };

  const { values, handleChange, handleSubmit, reset } = useForm(initialValues, onSubmit);

  return (
    <form onSubmit={handleSubmit} style={{ border: '1px solid #ddd', padding: 16, borderRadius: 8 }}>
      <h2 style={{ marginTop: 0 }}>Register</h2>

      <InputField
        label="Full Name"
        name="name"
        value={values.name}
        onChange={handleChange}
        placeholder="e.g., Sri Varshini"
      />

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
        placeholder="Choose a strong password"
      />

      <InputField
        label="Roll Number"
        name="rollNo"
        value={values.rollNo}
        onChange={handleChange}
        placeholder="e.g., 22CS1234"
      />

      <div style={{ display: 'flex', gap: 8 }}>
        <button type="submit">Register</button>
        <button type="button" onClick={reset}>Reset</button>
      </div>
    </form>
  );
};

export default RegistrationForm;
